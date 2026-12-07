import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Words from "@/components/Words";
import TLink from "@/components/TLink";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import ProjectGrid from "@/components/ProjectGrid";
import ShootVsStudio from "@/components/ShootVsStudio";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Icons";
import { PROCESS_STEPS, SERVICE_PAGES, getServicePage } from "@/data/services";
import { getProject, type Project } from "@/data/projects";
import { OG_IMAGE, breadcrumbs, faqSchema, serviceSchema } from "@/data/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getServicePage(params.slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: url },
    openGraph: { url, title: `${s.title} | Rulers Studio`, description: s.description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${s.title} | Rulers Studio`, description: s.description },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getServicePage(params.slug);
  if (!s) notFound();
  const films = s.films.map(getProject).filter((p): p is Project => !!p);
  const others = SERVICE_PAGES.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />
      <section className="wrap page-head">
        <span className="eyebrow">Services</span>
        <Words as="h1" className="h-l" text={s.h1.charAt(0).toUpperCase() + s.h1.slice(1)} immediate />
        {s.intro.map((t, i) => (
          <p className="lede svc-page-lede" key={i}>
            {t}
          </p>
        ))}
        {s.timeline && <p className="svc-time">{s.timeline}</p>}
        <div className="hero-ctas">
          <TLink className="btn solid" href="/contact">
            Start a project <Arrow />
          </TLink>
        </div>
      </section>

      <section className="wrap svc-page">
        <div>
          <h2>What you get</h2>
          <ul>
            {s.includes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Good for</h2>
          <ul>
            {s.goodFor.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {s.timeline && <ShootVsStudio />}

      <section className="wrap svc-page svc-steps">
        <h2>How we make it</h2>
        <ol>
          {PROCESS_STEPS.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              <span>{p.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap svc-page">
        <div>
          <h2>What we need from you</h2>
          <ul>
            {s.needs.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>What happens next</h2>
          <ul>
            <li>Send your brief through the contact form.</li>
            <li>We reply with a clear quote and a timeline.</li>
            <li>Two rounds of revisions are included in every quote.</li>
          </ul>
          <TLink className="btn solid svc-brief-btn" href="/contact">
            Send your brief <Arrow />
          </TLink>
        </div>
      </section>

      {films.length > 0 && (
        <section className="wrap cinema-next">
          <h2 className="eyebrow">Related films</h2>
          <ProjectGrid projects={films} />
        </section>
      )}

      <section className="wrap svc-page svc-more">
        <p className="lede">
          New to AI video? Read our <TLink href="/guides/ai-ad-films">complete guide to AI ad films</TLink>: how they are made, what affects the cost, and when a real shoot is still better. Tried AI video tools yourself? See{" "}
          <TLink href="/guides/ai-video-generator-or-studio">when a generator is enough and when you need a studio</TLink>.
        </p>
      </section>

      <Faq items={s.faqs} title={`${s.name}: questions`} lede="Short answers to what brands ask us most." />

      <section className="wrap svc-page svc-more">
        <h2>Other services</h2>
        <ul className="svc-links">
          {others.map((o) => (
            <li key={o.slug}>
              <TLink href={`/services/${o.slug}`}>
                {o.name} <Arrow />
              </TLink>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </>
  );
}
