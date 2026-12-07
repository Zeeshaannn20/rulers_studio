import type { Metadata } from "next";
import Words from "@/components/Words";
import TLink from "@/components/TLink";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Icons";
import { TEAM } from "@/data/team";
import { PROCESS_STEPS, SERVICE_PAGES } from "@/data/services";
import { OG_IMAGE, breadcrumbs } from "@/data/seo";

const DESC = "Rulers Studio is an AI film studio founded in 2026. We write, direct and finish AI ad films, product videos and brand stories for brands worldwide.";

export const metadata: Metadata = {
  title: { absolute: "About Rulers Studio, an AI Film Studio" },
  description: DESC,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About Rulers Studio, the AI film studio", description: DESC, images: [OG_IMAGE] },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="wrap page-head">
        <span className="eyebrow">About</span>
        <Words as="h1" className="h-l" text="About Rulers Studio" immediate />
        <p className="lede svc-page-lede">An AI film studio that makes ads, product films and brand stories the way a production house does, without the physical shoot.</p>
      </section>

      <section className="wrap legal about">
        <h2>Why we started</h2>
        <p>
          Real shoots cost brands and startups a lot of money and time: locations, crew, cast, equipment and reshoots. Six of us started Rulers Studio in April 2026 to prove that the same
          cinematic quality can be made with generative AI, as long as it is written, directed and finished by people who care about film.
        </p>
        <p>We spent our first months building a portfolio, and began working with clients in September 2026. Today we make films for brands all over the world, and everything from the brief to the final film is handled online.</p>
        <p>Our clients include Emergent and Shiprocket.</p>

        <h2>What we make</h2>
        <ul>
          {SERVICE_PAGES.map((s) => (
            <li key={s.slug}>
              <TLink href={`/services/${s.slug}`}>{s.name}</TLink>: {s.description}
            </li>
          ))}
        </ul>
        <p>We also make AI short films and micro dramas.</p>

        <h2>How we work</h2>
        <ol>
          {PROCESS_STEPS.map((p) => (
            <li key={p.title}>
              <b>{p.title}.</b> {p.body}
            </li>
          ))}
        </ol>
        <p>
          Our tools include Higgsfield (with video models such as Seedance and Kling, and image models such as Nano Banana), ElevenLabs for voice, Suno for music, Claude for writing and
          prompting, and Premiere Pro for the edit. The tools change fast; the process of writing, directing and reviewing every shot does not.
        </p>
      </section>

      <section className="wrap about-team" aria-labelledby="team-h">
        <h2 id="team-h" className="eyebrow">
          The founding team
        </h2>
        <ul>
          {TEAM.map((m) => (
            <li key={m.name}>
              <b>{m.name}</b>
              <span className="about-role">{m.role}</span>
              <span>{m.focus}</span>
            </li>
          ))}
        </ul>
        <div className="hero-ctas">
          <TLink className="btn solid" href="/contact">
            Work with us <Arrow />
          </TLink>
          <TLink className="btn" href="/join-the-crew">
            Join the crew <Arrow />
          </TLink>
        </div>
      </section>
      <Footer />
    </>
  );
}
