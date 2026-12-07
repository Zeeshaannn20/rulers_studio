import type { Metadata } from "next";
import Words from "@/components/Words";
import TLink from "@/components/TLink";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Arrow } from "@/components/Icons";
import ShootVsStudio from "@/components/ShootVsStudio";
import { PROCESS_STEPS } from "@/data/services";
import { OG_IMAGE, abs, breadcrumbs } from "@/data/seo";

// Pillar guide: the long answer to what brands search before hiring an AI video studio.
// Service pages and film pages link here, and this page links back to them.
const TITLE = "AI Ad Film Making: A Complete Guide for Brands";
const DESC = "What an AI ad film is, how it is made, what affects cost and timeline, what to put in a brief, and when a real shoot is still the better choice.";
const PUBLISHED = "2026-12-02";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/guides/ai-ad-films" },
  openGraph: { type: "article", url: "/guides/ai-ad-films", title: `${TITLE} | Rulers Studio`, description: DESC, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: `${TITLE} | Rulers Studio`, description: DESC },
};

const TOC = [
  ["what", "What is an AI ad film?"],
  ["how", "How an AI ad film is made"],
  ["vs", "AI ad film or a traditional shoot?"],
  ["cost", "What affects the cost"],
  ["time", "How long it takes"],
  ["brief", "What to send in your brief"],
  ["mistakes", "Mistakes that make AI ads look cheap"],
  ["next", "Working with Rulers Studio"],
];

export default function GuidePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITLE,
            description: DESC,
            datePublished: PUBLISHED,
            dateModified: PUBLISHED,
            mainEntityOfPage: abs("/guides/ai-ad-films"),
            image: abs(OG_IMAGE.url),
            author: { "@id": abs("/#organization") },
            publisher: { "@id": abs("/#organization") },
            inLanguage: "en-IN",
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "AI ad films", path: "/guides/ai-ad-films" },
          ]),
        ]}
      />
      <section className="wrap page-head">
        <span className="eyebrow">Guide</span>
        <Words as="h1" className="h-l" text="AI ad film making: a complete guide for brands" immediate />
        <p className="lede svc-page-lede">{DESC}</p>
        <p className="guide-meta">By the Rulers Studio team. Published 2 December 2026.</p>
      </section>

      <article className="wrap legal about guide">
        <nav aria-label="On this page" className="guide-toc">
          <b>On this page</b>
          <ol>
            {TOC.map(([id, t]) => (
              <li key={id}>
                <a href={`#${id}`}>{t}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="what">What is an AI ad film?</h2>
        <p>
          An AI ad film is a brand commercial made with generative AI instead of cameras, sets, actors and crew. The parts that make an ad work are still human: the idea, the script, the
          direction, the edit, the music and the sound. What changes is how the pictures are made. Instead of shooting them, a team generates each shot from detailed direction, checks it, and
          redoes it until it looks right.
        </p>
        <p>
          Done badly, AI video looks plastic, faces change between shots and products melt. Done well, it plays like a normal commercial. The difference is almost never the tool. It is whether
          someone directed every shot and refused to accept the ones that look like AI.
        </p>

        <h2 id="how">How an AI ad film is made</h2>
        <p>A serious AI production follows the same order as a film shoot. At Rulers Studio it looks like this:</p>
        <ol>
          {PROCESS_STEPS.map((p) => (
            <li key={p.title}>
              <b>{p.title}.</b> {p.body}
            </li>
          ))}
        </ol>
        <p>
          The step most teams skip is the virtual set. Without reference sheets for each character, location and product, the same person looks different in every shot. With them, a film can
          cut between many angles and still feel like one world.
        </p>

        <h2 id="vs">AI ad film or a traditional shoot?</h2>
        <p>AI is not the answer to every brief. It is strongest when:</p>
        <ul>
          <li>the story needs many locations, a large cast, period settings or things that cannot be filmed easily;</li>
          <li>you need many versions of an ad to test on Meta and Instagram;</li>
          <li>the timeline is days, not weeks;</li>
          <li>the budget cannot cover a crew, locations and equipment.</li>
        </ul>
        <p>A traditional shoot is still the better choice when:</p>
        <ul>
          <li>a specific real person, such as a celebrity or your founder, must appear exactly as they are;</li>
          <li>the ad must show a live, unedited product demonstration as proof;</li>
          <li>the product has fine mechanical or text details that must be shown perfectly in every frame and cannot be fixed in post production.</li>
        </ul>
        <p>Many brands now mix the two: real footage for the hero moments and AI for the scenes, versions and cut downs around them.</p>
        <ShootVsStudio inline title="Side by side: a traditional shoot and an AI production" />

        <h2 id="cost">What affects the cost</h2>
        <p>Prices vary a lot between studios, so it helps to know what actually drives the effort:</p>
        <ul>
          <li>
            <b>Length and number of shots.</b> A 15 second product film with six shots is much less work than a 60 second story with forty.
          </li>
          <li>
            <b>Characters.</b> Each recurring character needs reference sheets and consistency checks in every shot. Dialogue and lip sync add more.
          </li>
          <li>
            <b>Product accuracy.</b> Labels, logos and packaging must match your real product, which takes extra checking.
          </li>
          <li>
            <b>Versions.</b> Different lengths, aspect ratios and languages each need their own edit.
          </li>
          <li>
            <b>Sound.</b> Original music, voice over and full sound design cost more than a stock track, and make a large difference to quality.
          </li>
        </ul>
        <p>
          At Rulers Studio two rounds of revisions are included in every quote. For a price on your project, <TLink href="/contact">send us your brief</TLink>.
        </p>

        <h2 id="time">How long it takes</h2>
        <p>
          Most AI ad films are delivered in days rather than weeks, because there is no location to book, no crew to schedule and no reshoot. The biggest variable is usually approvals: a script
          and shot plan signed off quickly means a faster film.
        </p>

        <h2 id="brief">What to send in your brief</h2>
        <ul>
          <li>What you are selling and who it is for</li>
          <li>Where the ad will run (Instagram, YouTube, TV, website) and the lengths you need</li>
          <li>The one thing a viewer should remember</li>
          <li>Product photos from several angles, your logo and brand guidelines</li>
          <li>Two or three ads you like, and what you like about them</li>
          <li>Your deadline and any must have lines, offers or disclaimers</li>
        </ul>

        <h2 id="mistakes">Mistakes that make AI ads look cheap</h2>
        <ul>
          <li>Faces and outfits that change from shot to shot</li>
          <li>Skin that looks waxy and perfect, with no texture</li>
          <li>One static camera angle for the whole film</li>
          <li>Products whose labels or shapes drift</li>
          <li>No sound design, or a generic stock track</li>
          <li>Every scene lit the same way, so nothing feels real</li>
        </ul>

        <h2 id="next">Working with Rulers Studio</h2>
        <p>
          We make <TLink href="/services/ai-ad-films">AI ad films</TLink>, <TLink href="/services/ai-product-videos">AI product videos</TLink>,{" "}
          <TLink href="/services/ai-brand-stories">AI brand stories</TLink> and <TLink href="/services/ugc-ads">AI UGC ads</TLink> for brands worldwide. You can see our work on the{" "}
          <TLink href="/projects">projects page</TLink>, including the <TLink href="/projects/neel-kamal">Nilkamal film</TLink> and the{" "}
          <TLink href="/projects/swish">Swish film</TLink>.
        </p>
        <div className="hero-ctas">
          <TLink className="btn solid" href="/contact">
            Start a project <Arrow />
          </TLink>
        </div>
      </article>
      <Footer />
    </>
  );
}
