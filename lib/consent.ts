// Visitor choice for tracking (Meta Pixel and Conversions API, Google Analytics, Clarity).
// Tracking runs from the first visit and a notice tells the visitor about it. If they tap Decline,
// everything stops at once: no more events, the Pixel, GA4 and Clarity are told to stop, and their
// choice is remembered so nothing loads on later visits.
export type Consent = "granted" | "denied" | null;

const KEY = "rs_consent";
const EVENT = "rs:consent";
let memo: Consent | undefined;

export function getConsent(): Consent {
  if (typeof window === "undefined") return null;
  if (memo !== undefined) return memo;
  try {
    const v = window.localStorage.getItem(KEY);
    memo = v === "granted" || v === "denied" ? v : null;
  } catch {
    memo = null;
  }
  return memo;
}

// true unless the visitor declined
export const trackingAllowed = () => typeof window !== "undefined" && getConsent() !== "denied";

export function setConsent(v: "granted" | "denied") {
  memo = v;
  try {
    window.localStorage.setItem(KEY, v);
    // a decline also forgets where they first came from
    if (v === "denied") window.localStorage.removeItem("rs_first");
  } catch {
    /* private mode: the choice lasts for this visit */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: v }));
}

// Forget the choice so the notice asks again (the page reloads so nothing keeps running half way).
export function resetConsent() {
  memo = null;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.location.reload();
}

// Runs fn unless the visitor declined.
export function whenAllowed(fn: () => void) {
  if (!trackingAllowed()) return;
  try {
    fn();
  } catch {
    /* tracking must never break the site */
  }
}

export function onConsent(cb: (v: Consent) => void) {
  const h = (e: Event) => cb((e as CustomEvent).detail as Consent);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
