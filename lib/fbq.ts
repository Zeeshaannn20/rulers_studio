import { ev } from "./analytics";
import { whenAllowed, getConsent } from "./consent";
import { newEventId, toServer, type MetaCustom } from "./metaEvents";

// Meta Pixel helpers. Never put a name, email or phone number in the params.
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// The Pixel ID is public (it's visible in every page's code), so a fallback here is safe.
// Set NEXT_PUBLIC_META_PIXEL_ID in Vercel to change it without touching code.
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1614687364030894";

export { newEventId };

// "1" when the visitor accepted tracking. Sent with a form so the server knows it may tell Meta.
export const consentFlag = () => (getConsent() === "granted" ? "1" : "0");

// The same conversion in Google Analytics' own names, so GA4 reports leads and bookings by traffic source.
const GA_NAME: Record<string, string> = {
  Lead: "generate_lead",
  InitiateCheckout: "begin_checkout",
  Purchase: "purchase",
  SubmitApplication: "crew_application",
  Contact: "contact",
  Schedule: "schedule",
};

// One Meta event: the browser Pixel, and (for standard events) the same event ID to our server for
// the Conversions API, so Meta counts it once. Pass eventId when the server already sent this event
// (form routes do that for Lead, Purchase and SubmitApplication). Waits for consent; dropped if declined.
export function track(event: string, params: MetaCustom & Record<string, unknown> = {}, custom = false, eventId?: string) {
  const eventID = eventId || newEventId();
  whenAllowed(() => {
    try {
      window.fbq?.(custom ? "trackCustom" : "track", event, params, { eventID });
    } catch {
      // tracking must never break the site
    }
    if (!custom && !eventId) toServer(event, eventID, params);
    // conversions only: section and content views already have their own GA4 events
    const ga = GA_NAME[event];
    if (!ga) return;
    const p = params as MetaCustom;
    ev(ga, {
      value: p.value,
      currency: p.currency,
      item_name: p.content_name,
      transaction_id: event === "Purchase" ? eventID : undefined,
      page: window.location.pathname,
    });
    // keep the full recording of every converting visit in Clarity
    try {
      window.clarity?.("upgrade", event);
    } catch {
      /* ignore */
    }
  });
  return eventID;
}
