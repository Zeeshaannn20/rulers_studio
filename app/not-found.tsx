import type { Metadata } from "next";
import TLink from "@/components/TLink";
import Footer from "@/components/Footer";
import { Arrow } from "@/components/Icons";

// A missing page must not be indexed or claim to be the home page.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <section className="wrap not-found">
        <span className="eyebrow">404</span>
        <h1 className="h-xl">
          Cut
        </h1>
        <p className="lede">This page didn&apos;t make the final edit.</p>
        <TLink className="btn" href="/" style={{ alignSelf: "flex-start" }}>
          Back to home <Arrow />
        </TLink>
      </section>
      <Footer />
    </>
  );
}
