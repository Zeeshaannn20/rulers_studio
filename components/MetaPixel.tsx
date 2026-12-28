"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PIXEL_ID } from "@/lib/fbq";
import { onConsent, trackingAllowed } from "@/lib/consent";
import { newEventId, toServer } from "@/lib/metaEvents";

// Meta Pixel, loaded from the first visit unless the visitor declined (then it never loads, and a
// decline during the visit tells the Pixel to stop at once). Every page view (the first one and each
// page change inside the site) goes to the Pixel and to our server with the same event ID, so the
// Conversions API copy and the browser copy count as one.
type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[][]; push: unknown; loaded: boolean; version: string };

// Meta's base code, run from here instead of an inline script so it can wait for consent.
function loadPixel() {
  if (window.fbq || !PIXEL_ID) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  (window as unknown as { _fbq?: Fbq })._fbq = n;
  const t = document.createElement("script");
  t.async = true;
  t.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(t);
  // Stop the Pixel's automatic page scanning (button text, page metadata). It can pick up text that is
  // not the visitor's, such as the studio's own email in a mailto link. Must run before init.
  n("set", "autoConfig", false, PIXEL_ID);
  n("init", PIXEL_ID);
}

function pageView() {
  const id = newEventId();
  try {
    window.fbq?.("track", "PageView", {}, { eventID: id });
  } catch {
    /* tracking must never break the site */
  }
  toServer("PageView", id);
}

export default function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [on, setOn] = useState(false);
  const last = useRef("");

  useEffect(() => {
    setOn(trackingAllowed());
    return onConsent((v) => {
      setOn(v !== "denied");
      if (v === "denied") {
        try {
          window.fbq?.("consent", "revoke");
        } catch {
          /* ignore */
        }
      }
    });
  }, []);

  useEffect(() => {
    if (!on) return;
    const key = pathname + "?" + (searchParams?.toString() || "");
    if (key === last.current) return;
    last.current = key;
    loadPixel();
    pageView();
  }, [on, pathname, searchParams]);

  return null;
}
