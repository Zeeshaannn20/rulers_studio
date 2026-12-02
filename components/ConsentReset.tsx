"use client";
import { resetConsent } from "@/lib/consent";

export default function ConsentReset() {
  return (
    <button type="button" className="linkish" onClick={resetConsent}>
      change cookie choice
    </button>
  );
}
