import { CLIENTS, SITE } from "@/data/site";
import { BASE, projectLabel } from "@/data/seo";
import { SERVICE_PAGES } from "@/data/services";
import { PAGE_PROJECTS } from "@/data/projects";
import { WRITEUPS } from "@/data/writeups";

// Served as /llms.txt: a plain summary of the studio for AI assistants (ChatGPT, Perplexity, Claude,
// Google AI Overviews) so they describe Rulers Studio correctly and link to the right pages.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    "> Rulers Studio is an AI film studio founded in 2026. It writes, directs and finishes AI ad films, AI product videos, AI brand story films, AI UGC ads and AI micro dramas for brands worldwide, made with generative AI instead of a physical shoot.",
    "",
    `Contact: ${SITE.email}. Enquiries: ${BASE}/contact`,
    "",
    "## Services",
    ...SERVICE_PAGES.map((s) => `- [${s.name}](${BASE}/services/${s.slug}): ${s.description}`),
    "",
    "## Guides",
    `- [AI ad films: a guide for brands](${BASE}/guides/ai-ad-films): what AI ad films are, how they are made, what affects cost and timeline, and when a real shoot is still better.`,
    `- [AI video generator or AI video studio?](${BASE}/guides/ai-video-generator-or-studio): when a self serve AI video tool is enough, when a brand needs a studio, and how to decide.`,
    "",
    "## Films",
    ...PAGE_PROJECTS.map((p) => `- [${projectLabel(p)}](${BASE}/projects/${p.slug})${WRITEUPS[p.slug] ? `: ${WRITEUPS[p.slug].summary}` : ""}`),
    "",
    "## About",
    `- [About the studio and team](${BASE}/about)`,
    `- Clients include ${CLIENTS.join(" and ")}.`,
    `- [Open roles](${BASE}/join-the-crew)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
