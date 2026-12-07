"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Words from "./Words";
import Reveal from "./Reveal";
import { FAQS } from "@/data/seo";

// FAQ: the questions brands ask (and search for) before hiring an AI video studio.
// The home page uses the general list; service pages pass their own questions.
export default function Faq({ items = FAQS, title = "Questions brands ask us", lede = "Everything you need to know about AI ad films and AI video production." }: { items?: { q: string; a: string }[]; title?: string; lede?: string }) {
  const [open, setOpen] = useState(0);
  // With a mouse: the answer opens while the cursor is on a question and closes when it leaves.
  // Phones and tablets keep tap to open. A short delay stops rows flickering as the cursor passes over them.
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOpen(-1);
    return () => clearTimeout(timer.current);
  }, []);
  const hover = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(i), i === -1 ? 150 : 90);
  };
  return (
    <section className="sec faq" aria-label="Frequently asked questions">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <span className="eyebrow">FAQ</span>
          <Words className="h-l" text={title} />
          <p className="lede">{lede}</p>
        </div>
        <Reveal className="acc">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={"acc-row" + (isOpen ? " open" : "")} key={f.q} data-reveal="" onPointerEnter={hover(i)} onPointerLeave={hover(-1)}>
                <h3 className="faq-q">
                  <button type="button" className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="acc-no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="acc-title">{f.q}</span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="acc-body">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
