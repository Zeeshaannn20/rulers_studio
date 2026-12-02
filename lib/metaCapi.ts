import { createHash } from "crypto";

// Meta Conversions API (server side). Sends website events to Meta from our server, with the same
// event_id the browser Pixel used, so Meta keeps one copy. It never throws and never holds up a
// visitor: every call has a short time limit, retries twice on network errors or Meta outages,
// and reports what happened instead of failing.
//
// Environment (Vercel, server only):
//   META_CAPI_ACCESS_TOKEN   required to send; without it nothing is sent (the Pixel still works)
//   META_PIXEL_ID            optional; defaults to the site's Pixel
//   META_TEST_EVENT_CODE     optional; only while testing in Events Manager > Test events
//   META_GRAPH_VERSION       optional; defaults to v26.0
//   META_GRAPH_BASE          optional; only for automated tests (points at a local mock)

const PIXEL_ID = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID || "1614687364030894";
const VERSION = process.env.META_GRAPH_VERSION || "v26.0";
const BASE = (process.env.META_GRAPH_BASE || "https://graph.facebook.com").replace(/\/$/, "");

export type CapiEvent = {
  event_name: string;
  event_id: string;
  event_time: number;
  event_source_url: string;
  action_source: "website";
  user_data: Record<string, string | string[]>;
  custom_data?: Record<string, string | number>;
};

export type CapiResult = { sent: boolean; reason?: string; received?: number; attempts?: number };

export const capiConfigured = () => Boolean(process.env.META_CAPI_ACCESS_TOKEN);

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

// Meta's normalising rules: email trimmed and lower case; phone digits only with country code.
export function hashEmail(email?: string | null) {
  const e = String(email || "").trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? sha(e) : undefined;
}
export function hashPhone(phone?: string | null) {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10) d = "91" + d; // Indian mobile without the country code
  return d.length >= 11 && d.length <= 15 ? sha(d) : undefined;
}

function cookie(req: Request, name: string) {
  const m = (req.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

// Who the visitor is, in the form Meta matches on. No raw name, email or phone ever leaves.
export function userData(req: Request, extra: { email?: string | null; phone?: string | null } = {}) {
  const u: Record<string, string | string[]> = {};
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "";
  if (ip && ip !== "::1" && ip !== "127.0.0.1") u.client_ip_address = ip;
  const ua = req.headers.get("user-agent");
  if (ua) u.client_user_agent = ua.slice(0, 500);
  const fbp = cookie(req, "_fbp");
  if (fbp) u.fbp = fbp;
  const fbc = cookie(req, "_fbc");
  if (fbc) u.fbc = fbc;
  const em = hashEmail(extra.email);
  if (em) u.em = [em];
  const ph = hashPhone(extra.phone);
  if (ph) u.ph = [ph];
  return u;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function sendToMeta(events: CapiEvent[], opts: { timeoutMs?: number; retries?: number } = {}): Promise<CapiResult> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return { sent: false, reason: "not_configured" };
  if (!events.length) return { sent: false, reason: "empty" };
  const timeoutMs = opts.timeoutMs ?? 3000;
  const retries = opts.retries ?? 2;
  const body: Record<string, unknown> = { data: events };
  if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;
  const url = `${BASE}/${VERSION}/${encodeURIComponent(PIXEL_ID)}/events?access_token=${encodeURIComponent(token)}`;

  let last = "";
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctrl.signal });
      const json = (await res.json().catch(() => ({}))) as { events_received?: number; error?: { message?: string; code?: number } };
      if (res.ok) return { sent: true, received: json.events_received, attempts: attempt };
      last = `${res.status} ${json.error?.message || ""}`.trim();
      // a bad request will fail the same way again; only outages and rate limits are worth a retry
      if (res.status < 500 && res.status !== 429) break;
    } catch (e) {
      last = (e as Error).name === "AbortError" ? "timeout" : String(e);
    } finally {
      clearTimeout(t);
    }
    if (attempt <= retries) await wait(300 * attempt * attempt);
  }
  // never log the token or the request URL
  console.error("[meta-capi] not delivered:", last, events.map((e) => `${e.event_name}:${e.event_id}`).join(","));
  return { sent: false, reason: last || "failed", attempts: retries + 1 };
}

// One conversion from one of our own form routes (Lead, Purchase, SubmitApplication).
export async function sendConversion(
  req: Request,
  ev: { name: string; id?: unknown; consent?: unknown; sourceUrl?: string; email?: string | null; phone?: string | null; custom?: Record<string, string | number> }
): Promise<CapiResult> {
  if (ev.consent !== "1") return { sent: false, reason: "no_consent" };
  const id = typeof ev.id === "string" && /^[\w-]{8,64}$/.test(ev.id) ? ev.id : "";
  if (!id) return { sent: false, reason: "no_event_id" };
  const src = ev.sourceUrl || req.headers.get("referer") || process.env.NEXT_PUBLIC_SITE_URL || "https://www.rulersstudio.com";
  return sendToMeta(
    [
      {
        event_name: ev.name,
        event_id: id,
        event_time: Math.floor(Date.now() / 1000),
        event_source_url: src.slice(0, 500),
        action_source: "website",
        user_data: userData(req, { email: ev.email, phone: ev.phone }),
        custom_data: ev.custom,
      },
    ],
    // a form is waiting on this route, so keep it quick
    { timeoutMs: 1500, retries: 1 }
  );
}
