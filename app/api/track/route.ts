import { rateLimited } from "@/lib/rateLimit";
import { sendToMeta, userData, capiConfigured, type CapiEvent } from "@/lib/metaCapi";

// Receives standard Meta events from the browser (lib/metaEvents.ts) and forwards them to the
// Conversions API with the visitor's IP, browser and Meta cookies. Answers at once with 204 and
// never an error page: analytics must never slow down or break the site.
//
// Lead, Purchase and SubmitApplication are NOT accepted here. They are sent by the form routes
// themselves, only after the server has accepted the form, so nobody can fake a conversion.

const ALLOWED = new Set(["PageView", "ViewContent", "Contact", "InitiateCheckout", "Schedule"]);
const ID = /^[\w-]{8,64}$/;
const SAFE_TEXT = /^[\w .,:/@&()'+-]{0,100}$/;

// event IDs seen recently on this server instance, so a page that sends twice counts once
const seen = new Map<string, number>();
function firstTime(id: string) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, t] of seen) if (now - t > 10 * 60_000 || seen.size > 4000) seen.delete(k);
  if (seen.has(id)) return false;
  seen.set(id, now);
  return true;
}

function ownHost(host: string) {
  const h = host.replace(/^www\./, "").split(":")[0];
  return h === "rulersstudio.com" || h === "localhost" || h === "127.0.0.1" || h.endsWith(".vercel.app");
}

function cleanCustom(c: unknown): Record<string, string | number> | undefined {
  if (!c || typeof c !== "object") return undefined;
  const o = c as Record<string, unknown>;
  const out: Record<string, string | number> = {};
  if (typeof o.value === "number" && Number.isFinite(o.value) && o.value >= 0 && o.value < 1e7) out.value = o.value;
  if (typeof o.currency === "string" && /^[A-Z]{3}$/.test(o.currency)) out.currency = o.currency;
  for (const k of ["content_name", "content_type", "content_category"] as const) {
    const v = o[k];
    if (typeof v === "string" && SAFE_TEXT.test(v)) out[k] = v;
  }
  return Object.keys(out).length ? out : undefined;
}

const done = () => new Response(null, { status: 204 });

export async function POST(req: Request) {
  // only our own pages may post here
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (!ownHost(new URL(origin).hostname)) return done();
    } catch {
      return done();
    }
  }
  if (!capiConfigured()) return done();

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited("track:" + ip, 120, 60_000)) return done();

  const raw = await req.text().catch(() => "");
  if (!raw || raw.length > 20_000) return done();
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return done();
  }
  const list = (body as { events?: unknown })?.events;
  if (!Array.isArray(list)) return done();

  const user = userData(req);
  const now = Math.floor(Date.now() / 1000);
  const events: CapiEvent[] = [];
  for (const item of list.slice(0, 20)) {
    const e = item as { name?: unknown; id?: unknown; url?: unknown; time?: unknown; custom?: unknown };
    if (typeof e.name !== "string" || !ALLOWED.has(e.name)) continue;
    if (typeof e.id !== "string" || !ID.test(e.id)) continue;
    if (typeof e.url !== "string") continue;
    let url: URL;
    try {
      url = new URL(e.url);
    } catch {
      continue;
    }
    if (!ownHost(url.hostname) || (url.protocol !== "https:" && url.protocol !== "http:")) continue;
    if (!firstTime(e.id)) continue;
    // Meta rejects events older than 7 days or in the future; keep the browser time only if it is sane
    const t = typeof e.time === "number" && e.time > now - 3600 && e.time <= now + 60 ? Math.floor(e.time) : now;
    // drop query strings: UTM tags are fine, but a URL can carry anything a visitor pasted
    const src = url.origin + url.pathname;
    events.push({ event_name: e.name, event_id: e.id, event_time: t, event_source_url: src, action_source: "website", user_data: user, custom_data: cleanCustom(e.custom) });
  }
  if (!events.length) return done();

  // the visitor already has their 204 in spirit; Meta's answer only matters for our logs
  await sendToMeta(events);
  return done();
}
