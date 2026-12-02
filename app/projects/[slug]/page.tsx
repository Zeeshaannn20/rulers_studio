import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TLink from "@/components/TLink";
import Player from "@/components/Player";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";
import { PAGE_PROJECTS, getProject, nextProjects } from "@/data/projects";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, projectDescription, projectLabel, videoSchema } from "@/data/seo";
import { LENGTH, PROCESS_TEXT, WRITEUPS } from "@/data/writeups";
import { Arrow } from "@/components/Icons";

// Only these projects get pages; any other slug is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGE_PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = projectLabel(p);
  const description = projectDescription(p);
  const url = `/projects/${p.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "video.other",
      url,
      title: `${title} | Rulers Studio`,
      description,
      images: p.coverImage ? [{ url: p.coverImage, alt: title }] : undefined,
      videos: p.videoUrl ? [{ url: p.videoUrl, type: "video/mp4" }] : undefined,
    },
    twitter: { card: "summary_large_image", title: `${title} | Rulers Studio`, description, images: p.coverImage ? [p.coverImage] : undefined },
  };
}

// which service page a film belongs to (internal links help Google understand the site)
const PRODUCT = new Set(["monster", "rolex"]);
const FASHION = new Set(["snitch", "overlays", "bonkers-corner"]);
const serviceFor = (p: { slug: string }) => (PRODUCT.has(p.slug) ? "/services/ai-product-videos" : FASHION.has(p.slug) ? "/services/ugc-ads" : "/services/ai-ad-films");
const serviceLabel = (p: { slug: string }) => (PRODUCT.has(p.slug) ? "AI product videos" : FASHION.has(p.slug) ? "AI fashion and UGC ads" : "AI ad films");

// Film page: a dark screening room — the film fills the screen, nothing competes with it.
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const next = nextProjects(p.slug);
  const w = WRITEUPS[p.slug];

  return (
    <>
      <JsonLd
        data={[
          videoSchema(p),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: p.name, path: `/projects/${p.slug}` },
          ]),
        ]}
      />
      <section className="cinema">
        <div className="cinema-top">
          <TLink className="cinema-back" href="/projects">
            <span aria-hidden="true">←</span> All projects
          </TLink>
          <span className="cinema-tag">{p.typeTag}</span>
        </div>
        <div className={"cinema-screen" + (p.aspectRatio === "9:16" ? " vertical" : "")}>
          <Player p={p} />
        </div>
        <div className="cinema-cap">
          <h1>
            {p.name}
            <span className="sr-only">, {p.isConcept ? "concept " : ""}{p.typeTag}</span>
          </h1>
          <p>
            {p.typeTag}
            {p.industry ? ` · ${p.industry}` : ""}
            {p.isConcept === true ? " · Concept film" : ""}
          </p>
        </div>
      </section>

      {w && (
        <section className="wrap case">
          <div className="case-main">
            <h2>The idea</h2>
            {w.idea.map((t, i) => (
              <p key={"i" + i}>{t}</p>
            ))}
            <h2>What you see</h2>
            {w.onScreen.map((t, i) => (
              <p key={"s" + i}>{t}</p>
            ))}
            <h2>How it was made</h2>
            {PROCESS_TEXT.map((t, i) => (
              <p key={"p" + i}>{t}</p>
            ))}
            {p.isConcept === true && <p className="case-note">This is a concept film made by Rulers Studio. It was not commissioned by {p.name}, and the brand name belongs to its owner.</p>}
          </div>
          <aside className="case-facts" aria-label="Film details">
            <dl>
              <dt>Brand</dt>
              <dd>{p.name}</dd>
              <dt>Type</dt>
              <dd>{p.typeTag}{p.isConcept === true ? " (concept)" : ""}</dd>
              {p.industry && (
                <>
                  <dt>Industry</dt>
                  <dd>{p.industry}</dd>
                </>
              )}
              {LENGTH[p.slug] && (
                <>
                  <dt>Length</dt>
                  <dd>{LENGTH[p.slug]} seconds</dd>
                </>
              )}
              <dt>Format</dt>
              <dd>{p.aspectRatio === "9:16" ? "Vertical 9:16" : p.ratio > 2 ? "Widescreen cinema" : "Horizontal 16:9"}</dd>
            </dl>
            <TLink className="btn solid" href={serviceFor(p)}>
              {serviceLabel(p)} <Arrow />
            </TLink>
          </aside>
        </section>
      )}

      {next.length > 0 && (
        <section className="wrap cinema-next">
          <span className="eyebrow">More films</span>
          <ProjectGrid projects={next} />
        </section>
      )}

      <Footer />
    </>
  );
}
