// Tells Bing (and other IndexNow engines) about every page in the sitemap. Run after a deploy:
//   node scripts/indexnow.mjs
// Google does not use IndexNow; for Google, submit the sitemap in Search Console.
const SITE = process.env.SITE_URL || "https://www.rulersstudio.com";
const src = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...src.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const key = (await (await fetch(`${SITE}/indexnow.txt`)).text()).trim();
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/indexnow.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URLs`);
