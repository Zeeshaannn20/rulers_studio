import { INDEXNOW_KEY } from "@/data/indexnow";

// Served as /indexnow.txt (see scripts/indexnow.mjs).
export const dynamic = "force-static";

export function GET() {
  return new Response(INDEXNOW_KEY, { headers: { "Content-Type": "text/plain" } });
}
