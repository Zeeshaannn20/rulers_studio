import type { Metadata } from "next";
import Words from "@/components/Words";
import TLink from "@/components/TLink";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Icons";
import { SERVICE_PAGES } from "@/data/services";
import { OG_IMAGE, breadcrumbs } from "@/data/seo";

const DESC = "AI video production services from Rulers Studio: AI ad films, AI product videos, AI brand story films and AI UGC ads for brands worldwide.";

export const metadata: Metadata = {
  title: "AI Video Production Services",
  description: DESC,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "AI Video Production Services | Rulers Studio", description: DESC, images: [OG_IMAGE] },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="wrap page-head">
        <span className="eyebrow">Services</span>
        <Words as="h1" className="h-l" text="AI video production services" immediate />
        <p className="lede svc-page-lede">Every film is written, directed and finished by people, and made with generative AI instead of a physical shoot. Pick what you need.</p>
      </section>
      <section className="wrap svc-index">
        {SERVICE_PAGES.map((s, i) => (
          <TLink className="svc-card" href={`/services/${s.slug}`} key={s.slug}>
            <span className="acc-no">({String(i + 1).padStart(2, "0")})</span>
            <h2>{s.name}</h2>
            <p>{s.description}</p>
            <span className="svc-card-go">
              Learn more <Arrow />
            </span>
          </TLink>
        ))}
      </section>
      <Footer />
    </>
  );
}
