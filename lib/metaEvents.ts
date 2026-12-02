// Browser side of the Meta Conversions API. Each Pixel event is also handed to our own server
// (/api/track) with the same event ID, and the server forwards it to Meta. Meta keeps one copy
// of each ID, so an event counts once even when both arrive, and still arrives when an ad
// blocker stops the Pixel. Events are batched and sent in the background; nothing waits on them.
import { whenAllowed } from "./consent";

export type MetaCustom = { value?: number; currency?: string; content_name?: string; content_type?: string; content_category?: string };
type Queued = { name: string; id: string; url: string; time: number; custom?: MetaCustom };

// standard events the browser hands to /api/track (the server checks the same list). Lead, Purchase
// and SubmitApplication are not here: the form routes send those after the server accepts the form.
export const SERVER_EVENTS = new Set(["PageView", "ViewContent", "Contact", "InitiateCheckout", "Schedule"]);

export function newEventId() {
  try {
    return crypto.randomUUID();
  } catch {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
}

const queue: Queued[] = [];
let timer = 0;
let bound = false;

function flush() {
  window.clearTimeout(timer);
  timer = 0;
  if (!queue.length) return;
  const body = JSON.stringify({ events: queue.splice(0, 20) });
  let sent = false;
  try {
    // sendBeacon survives the page closing; it posts with the page's own cookies (_fbp, _fbc)
    sent = navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" })) ?? false;
  } catch {
    sent = false;
  }
  if (!sent) {
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {
      /* analytics must never break the site */
    });
  }
  if (queue.length) flush();
}

// Queue an event for the server. Only for the standard events listed above.
export function toServer(name: string, id: string, custom?: MetaCustom) {
  if (typeof window === "undefined" || !SERVER_EVENTS.has(name)) return;
  whenAllowed(() => {
    queue.push({ name, id, url: window.location.href.slice(0, 500), time: Math.floor(Date.now() / 1000), custom });
    if (!bound) {
      bound = true;
      window.addEventListener("pagehide", flush);
      document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
    }
    // conversions go straight away; page views wait a moment so they travel together
    if (name === "PageView" || name === "ViewContent") {
      if (!timer) timer = window.setTimeout(flush, 1500);
    } else flush();
  });
}
