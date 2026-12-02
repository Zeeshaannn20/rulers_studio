"use client";
import { useEffect, useState } from "react";
import TLink from "./TLink";
import { getConsent, setConsent } from "@/lib/consent";

// Small card at the bottom of the screen until the visitor chooses. It does not block the page.
// Tracking runs unless they tap Decline (lib/consent.ts).
export default function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (getConsent() !== null) return;
    // let the opening animation breathe before asking
    const t = window.setTimeout(() => setShow(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;
  const choose = (v: "granted" | "denied") => {
    setConsent(v);
    setShow(false);
  };

  return (
    <div className="cookie" role="region" aria-label="Cookie choice">
      <p>
        We use cookies to see which pages and ads bring people to us. Nothing you type is recorded. Decline turns this off.{" "}
        <TLink href="/privacy">Privacy policy</TLink>
      </p>
      <div className="cookie-btns">
        <button type="button" className="cookie-no" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="cookie-yes" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
