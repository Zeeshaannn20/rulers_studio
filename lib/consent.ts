// Visitor consent for tracking (Meta Pixel and Conversions API, Google Analytics, Clarity).
// Nothing that tracks a visitor runs until they tap Accept. Anything the site wants to record
// before they decide waits in a short queue: it is sent if they accept and thrown away if they decline.
export type Consent = "granted" | "denied" | null;

const KEY = "rs_consent";
const EVENT = "rs:consent";
const waiting: (() => void)[] = [];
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

export function setConsent(v: "granted" | "denied") {
  memo = v;
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* private mode: the choice lasts for this visit */
  }
  const queued = waiting.splice(0);
  if (v === "granted") {
    for (const fn of queued) {
      try {
        fn();
      } catch {
        /* tracking must never break the site */
      }
    }
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: v }));
}

// Forget the choice so the notice asks again (the page reloads so nothing already loaded keeps running).
export function resetConsent() {
  memo = null;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  window.location.reload();
}

// Runs fn now if the visitor accepted, later if they accept, never if they declined.
export function whenAllowed(fn: () => void) {
  const c = getConsent();
  if (c === "granted") {
    try {
      fn();
    } catch {
      /* ignore */
    }
  } else if (c === null && waiting.length < 150) waiting.push(fn);
}

export function onConsent(cb: (v: Consent) => void) {
  const h = (e: Event) => cb((e as CustomEvent).detail as Consent);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
