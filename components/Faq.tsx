"use client";
import { useState } from "react";
import Words from "./Words";
import Reveal from "./Reveal";
import { FAQS } from "@/data/seo";

// FAQ: the questions brands ask (and search for) before hiring an AI video studio.
// The home page uses the general list; service pages pass their own questions.
export default function Faq({ items = FAQS, title = "Questions brands ask us", lede = "Everything you need to know about AI ad films and AI video production." }: { items?: { q: string; a: string }[]; title?: string; lede?: string }) {
  const [open, setOpen] = useState(0);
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
              <div className={"acc-row" + (isOpen ? " open" : "")} key={f.q} data-reveal="">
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
