// End to end checks for consent, Pixel, Conversions API, GA4/Clarity events and failure handling.
const { chromium, devices } = require("playwright");
const crypto = require("crypto");
const SITE = "http://127.0.0.1:3100";
const MOCK = "http://127.0.0.1:4599";
const results = [];
const ok = (name, pass, detail = "") => { results.push({ name, pass: !!pass, detail }); console.log((pass ? "PASS " : "FAIL ") + name + (detail ? "  :: " + detail : "")); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const mlog = async () => (await fetch(MOCK + "/log")).json();
const mreset = () => fetch(MOCK + "/reset");
const mmode = (m) => fetch(MOCK + "/mode?m=" + m);
const metaEvents = async () => (await mlog()).log.flatMap((e) => (e.body.data || []).map((d) => ({ ...d, _tok: e.tokenPresent, _ver: e.version, _pix: e.pixel, _test: e.body.test_event_code })));

const FAKE_FBEVENTS = `(function(){var f=window.fbq;window.__fb=window.__fb||[];f.callMethod=function(){window.__fb.push([].slice.call(arguments))};(f.queue||[]).forEach(function(a){window.__fb.push([].slice.call(a))});f.queue=[];})();`;

async function newPage(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 860 }, ...opts });
  const ext = [];
  const track = [];
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => {
    const u = route.request().url();
    ext.push(u);
    if (u.includes("connect.facebook.net")) return route.fulfill({ contentType: "text/javascript", body: FAKE_FBEVENTS });
    if (u.includes("googletagmanager.com") || u.includes("clarity.ms")) return route.fulfill({ contentType: "text/javascript", body: "/* stub */" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  // /media files are kept on the studio's Mac, not in this cloud copy, so their 404s here are expected
  page.on("response", (r) => r.status() >= 400 && r.url().startsWith("http://127.0.0.1:3100") && !r.url().includes("/media/") && !r.url().includes("/_vercel/") && errors.push(r.status() + " " + r.url()));
  page.on("request", (r) => r.url().includes("/api/track") && track.push(r.postData() || ""));
  return { ctx, page, ext, track, errors };
}
const dl = (page) => page.evaluate(() => (window.dataLayer || []).map((a) => Array.from(a)).filter((a) => a[0] === "event").map((a) => ({ name: a[1], p: a[2] })));
const fb = (page) => page.evaluate(() => window.__fb || []);

(async () => {
  const browser = await chromium.launch();

  // ── 1. Decline: tracking stops at once and stays off ──────────────────────
  await mreset();
  {
    const { ctx, page, ext, track, errors } = await newPage(browser);
    await page.goto(SITE + "/?utm_source=meta&utm_campaign=x", { waitUntil: "networkidle" });
    await page.waitForSelector(".cookie", { timeout: 6000 });
    ok("banner appears for a new visitor", true);
    ok("before any choice: Pixel already running", (await fb(page)).some((c) => c[1] === "PageView"));
    await page.click(".cookie-no");
    await sleep(1800); // let anything sent before the click finish
    const fbBefore = (await fb(page)).length;
    const dlBefore = await page.evaluate(() => (window.dataLayer || []).length);
    const trackBefore = track.length;
    const hitsBefore = (await mlog()).hits;
    await page.mouse.wheel(0, 2500); await sleep(800);
    await page.click("a[href='/projects']").catch(() => {});
    await sleep(2500);
    const fbAfter = await fb(page);
    const newFb = fbAfter.slice(fbBefore).filter((c) => c[0] !== "consent");
    ok("decline: Pixel told to stop (consent revoke)", fbAfter.some((c) => c[0] === "consent" && c[1] === "revoke"));
    ok("decline: no Pixel events after Decline", newFb.length === 0, JSON.stringify(newFb).slice(0, 150));
    const dlNew = await page.evaluate((n) => (window.dataLayer || []).slice(n).map((a) => Array.from(a)), dlBefore);
    ok("decline: no GA4 events after Decline (only the consent update)", dlNew.every((a) => a[0] === "consent"), JSON.stringify(dlNew).slice(0, 150));
    ok("decline: no /api/track requests after Decline", track.length === trackBefore, `${track.length - trackBefore}`);
    ok("decline: nothing more reached Meta server side", (await mlog()).hits === hitsBefore);
    ok("decline: choice remembered", await page.evaluate(() => localStorage.getItem("rs_consent")) === "denied");
    ok("decline: first-touch forgotten", await page.evaluate(() => localStorage.getItem("rs_first")) === null);
    await mreset();
    const extBefore = ext.length;
    await page.reload({ waitUntil: "networkidle" }); await sleep(3000);
    ok("decline: banner does not ask again", (await page.$(".cookie")) === null);
    ok("decline, next visit: Pixel, GA4 and Clarity never load", (await page.evaluate(() => typeof window.fbq)) === "undefined" && !ext.slice(extBefore).some((u) => /facebook|googletagmanager|clarity/.test(u)) && (await page.evaluate(() => (window.dataLayer || []).length)) === 0);
    ok("decline, next visit: nothing reached Meta", (await mlog()).hits === 0);
    ok("decline: no page errors", errors.length === 0, errors.join(" | ").slice(0, 200));
    await ctx.close();
  }

  // ── 2. Accept: PageView, dedup IDs, queued events, attribution ───────────
  await mreset();
  let ctxA;
  {
    const { ctx, page, ext, track, errors } = await newPage(browser);
    ctxA = { ctx, page, ext, track, errors };
    await page.goto(SITE + "/?utm_source=meta&utm_medium=paid&utm_campaign=launch1&fbclid=TESTCLICK", { waitUntil: "networkidle" });
    await page.mouse.wheel(0, 1800); await sleep(1200);
    await page.waitForSelector(".cookie", { timeout: 6000 });
    const before = await page.evaluate(() => (window.dataLayer || []).length);
    await sleep(1500);
    await page.click(".cookie-yes");
    await sleep(1200);
    const calls = await fb(page);
    const init = calls.find((c) => c[0] === "init");
    const pv = calls.filter((c) => c[0] === "track" && c[1] === "PageView");
    ok("accept: Pixel loads and inits with the site Pixel ID", init && init[1] === "1614687364030894", JSON.stringify(init));
    ok("accept: still exactly one browser PageView on landing (no repeat on Accept)", pv.length === 1, `${pv.length}`);
    const pvId = pv[0]?.[3]?.eventID;
    const server = await metaEvents();
    const spv = server.filter((e) => e.event_name === "PageView");
    ok("accept: CAPI PageView sent with the same event_id", spv.length === 1 && spv[0].event_id === pvId, `${pvId} vs ${spv.map((e) => e.event_id)}`);
    const s0 = spv[0] || {};
    ok("CAPI payload: action_source website, UA present, no IP from localhost", s0.action_source === "website" && !!s0.user_data?.client_user_agent && !s0.user_data?.client_ip_address);
    ok("CAPI payload: source URL has no query string", s0.event_source_url === SITE + "/", s0.event_source_url);
    ok("CAPI payload: no email/phone on a page view", !s0.user_data?.em && !s0.user_data?.ph);
    ok("CAPI request: token sent, Graph version v26.0, Pixel in path", s0._tok && s0._ver === "v26.0" && s0._pix === "1614687364030894", `${s0._ver} ${s0._pix}`);
    const layer = await dl(page);
    ok("no choice yet: GA4 events already flowing (tracked unless declined)", before > 0 && layer.some((e) => e.name === "section_view"), `before=${before}, after=${layer.length}`);
    ok("GA4 + Clarity scripts load after accept", ext.some((u) => u.includes("googletagmanager")) && ext.some((u) => u.includes("clarity.ms")));
    const first = JSON.parse(await page.evaluate(() => localStorage.getItem("rs_first") || sessionStorage.getItem("rs_first_visit") || "null"));
    ok("attribution: UTM source/campaign captured", first && first.source === "meta" && first.campaign === "launch1", JSON.stringify(first));

    // ── 3. Route changes ──
    await mreset();
    await page.evaluate(() => { window.__fb.length = 0; });
    await page.click("a[href='/projects']"); await page.waitForURL("**/projects"); await sleep(400);
    const proj = await page.$("a[href^='/projects/']");
    const projHref = await proj.getAttribute("href");
    await proj.click(); await page.waitForURL("**" + projHref); await sleep(2600);
    const c2 = await fb(page);
    const pv2 = c2.filter((c) => c[0] === "track" && c[1] === "PageView");
    const vc = c2.filter((c) => c[0] === "track" && c[1] === "ViewContent");
    const sv = await metaEvents();
    ok("route change: one PageView per page", pv2.length === 2, `${pv2.length}`);
    const ids = new Set(sv.map((e) => e.event_id));
    ok("route change: every browser event ID reaches CAPI", [...pv2, ...vc].every((c) => ids.has(c[3].eventID)) && sv.length === pv2.length + vc.length, `browser ${pv2.length + vc.length}, server ${sv.length}`);
    ok("project page: ViewContent with project name", vc.length === 1 && vc[0][2].content_name === projHref.split("/").pop());
    ok("no duplicate event IDs sent to Meta", sv.length === ids.size);

    // ── 4. Clicks, Contact, modal, toggle ──
    await mreset();
    await page.goto(SITE + "/", { waitUntil: "networkidle" }); await sleep(800);
    await page.evaluate(() => { window.__fb.length = 0; });
    const mail = await page.$("footer a[href*='instagram.com']");
    if (mail) {
      await page.evaluate(() => document.querySelector("footer a[href*='instagram.com']").addEventListener("click", (e) => e.preventDefault(), { once: true }));
      await page.evaluate(() => document.querySelector("footer a[href*='instagram.com']").click()); await sleep(900);
      const c = (await fb(page)).find((x) => x[1] === "Contact");
      const s = (await metaEvents()).find((e) => e.event_name === "Contact");
      ok("Instagram link: Contact on Pixel and CAPI with one ID", c && s && c[3].eventID === s.event_id && c[2].content_name === "instagram.com");
    } else ok("Instagram link present in footer", false);
    await page.setViewportSize({ width: 390, height: 844 }); await sleep(500);
    await page.click(".menu-btn"); await sleep(700);
    await page.keyboard.press("Escape"); await sleep(400);
    const closeBtn = await page.$(".menu [aria-label*='lose'], .menu-close");
    if (await page.evaluate(() => document.getElementById("menu")?.getAttribute("aria-hidden") !== "true") && closeBtn) { await closeBtn.click(); await sleep(400); }
    await sleep(300);
    let L = await dl(page);
    ok("menu: modal_open and modal_close", L.some((e) => e.name === "modal_open" && e.p.modal === "Menu") && L.some((e) => e.name === "modal_close" && e.p.modal === "Menu"), L.filter((e) => /modal/.test(e.name)).map((e) => e.name + ":" + e.p.modal).join(","));
    await page.setViewportSize({ width: 1366, height: 860 }); await sleep(400);
    const acc = await page.$(".faq .acc-head, .acc-head");
    if (acc) { await acc.scrollIntoViewIfNeeded(); await acc.click(); await sleep(300); }
    L = await dl(page);
    ok("accordion: toggle_open recorded with its label (menu button not double counted)", L.some((e) => /^toggle_(open|close)$/.test(e.name) && /AI ad film/.test(e.p.label)) && !L.some((e) => e.name === "toggle_open" && e.p.label === "Menu"), L.filter((e) => /toggle/.test(e.name)).map((e) => e.p.label).join("|").slice(0, 120));
    ok("clicks: ui_click recorded", L.some((e) => e.name === "ui_click"));
    ok("scroll depth recorded", (await dl(page)).some((e) => e.name === "scroll_depth"));

    // ── 5. Contact form: field metadata, submit, Lead dedup, no PII leaks ──
    await mreset();
    await page.goto(SITE + "/contact", { waitUntil: "networkidle" }); await sleep(800);
    await page.evaluate(() => { window.__fb.length = 0; window.dataLayer.length = 0; });
    const EMAIL = "Test.Person+e2e@Example.com";
    const NAME = "Zebulon Testcase";
    await page.fill("form [name=name]", NAME);
    const tel = await page.$("form input[type=tel], form [name=mobile]:not([type=hidden])");
    await tel.fill("9876543210");
    await page.fill("form [name=email]", EMAIL);
    await page.click("form .chip >> nth=0");
    await page.click("form .sel-btn[id$='budget']");
    await sleep(300);
    const opt = await page.$("[role=option]");
    if (opt) await opt.click();
    await sleep(300);
    const t0 = Date.now();
    await page.click("form button[type=submit]");
    await page.waitForSelector(".sent", { timeout: 15000 });
    const formMs = Date.now() - t0;
    await sleep(800);
    L = await dl(page);
    const names = L.map((e) => e.name);
    ok("form: form_start, field_focus, field_change, form_submit, form_success, generate_lead", ["form_start", "field_focus", "field_change", "form_submit", "form_success", "generate_lead"].every((n) => names.includes(n)), [...new Set(names)].join(","));
    ok("form: chip tick recorded by its label", L.some((e) => e.name === "field_change" && e.p.field_type === "checkbox" && e.p.checked === true));
    ok("form: budget option recorded", L.some((e) => e.name === "field_change" && e.p.field === "budget"));
    const lead = (await fb(page)).find((c) => c[1] === "Lead");
    const sLead = (await metaEvents()).filter((e) => e.event_name === "Lead");
    ok("Lead: browser and server share one event_id", lead && sLead.length === 1 && sLead[0].event_id === lead[3].eventID, `${lead?.[3]?.eventID} vs ${sLead.map((e) => e.event_id)}`);
    const emHash = crypto.createHash("sha256").update(EMAIL.trim().toLowerCase()).digest("hex");
    const phHash = crypto.createHash("sha256").update("919876543210").digest("hex");
    ok("Lead: email and phone hashed exactly to Meta's rules", sLead[0]?.user_data?.em?.[0] === emHash && sLead[0]?.user_data?.ph?.[0] === phHash, JSON.stringify(sLead[0]?.user_data).slice(0, 160));
    const raw = JSON.stringify(await mlog()) + JSON.stringify(L) + JSON.stringify(await fb(page)) + ctxA.track.join("");
    ok("privacy: typed name, email and phone never appear in any event", !raw.includes(NAME) && !raw.toLowerCase().includes("example.com") && !raw.includes("9876543210"));
    ok("form submit time with Meta up", formMs < 4000, formMs + " ms");

    // ── 6. Abandon ──
    await page.goto(SITE + "/contact", { waitUntil: "networkidle" }); await sleep(600);
    await page.evaluate(() => { window.dataLayer.length = 0; });
    await page.fill("form [name=name]", "Someone");
    await page.click("form [name=email]");
    await page.click("header a[href='/'], a[href='/']");
    await sleep(800);
    L = await dl(page);
    const ab = L.find((e) => e.name === "form_abandon");
    ok("abandon: leaving a started form records form_abandon with last field", ab && ab.p.last_field === "email" && ab.p.fields_touched === 2, JSON.stringify(ab?.p));
    ok("accept flow: no page errors", errors.filter((e) => !/Failed to load resource|ERR_FAILED|net::/.test(e)).length === 0, errors.join(" | ").slice(0, 300));
    await ctx.close();
  }

  // ── 7. Server endpoint hardening ─────────────────────────────────────────
  await mreset();
  const post = (body, headers = {}) => fetch(SITE + "/api/track", { method: "POST", headers: { "Content-Type": "application/json", Origin: SITE, ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
  const id = crypto.randomUUID();
  const r1 = await post({ events: [{ name: "PageView", id, url: SITE + "/x", time: Math.floor(Date.now() / 1000) }] });
  await post({ events: [{ name: "PageView", id, url: SITE + "/x", time: Math.floor(Date.now() / 1000) }] });
  let sv = await metaEvents();
  ok("/api/track answers 204", r1.status === 204);
  ok("/api/track: same event ID twice reaches Meta once", sv.filter((e) => e.event_id === id).length === 1);
  await mreset();
  await post({ events: [{ name: "Lead", id: crypto.randomUUID(), url: SITE + "/" }, { name: "Purchase", id: crypto.randomUUID(), url: SITE + "/", custom: { value: 99999 } }] });
  await post({ events: [{ name: "PageView", id: crypto.randomUUID(), url: "https://evil.example/" }] });
  await post({ events: [{ name: "PageView", id: crypto.randomUUID(), url: SITE + "/" }] }, { Origin: "https://evil.example" });
  await post({ events: [{ name: "PageView", id: "<script>", url: SITE + "/" }] });
  await post("{not json");
  await post({ events: [{ name: "Contact", id: crypto.randomUUID(), url: SITE + "/", custom: { content_name: "<img src=x onerror=alert(1)>", value: "1;drop", currency: "inr" } }] });
  sv = await metaEvents();
  ok("/api/track rejects Lead/Purchase, foreign URLs, foreign origins, bad IDs, bad JSON", sv.every((e) => e.event_name === "Contact") && sv.length === 1, sv.map((e) => e.event_name).join(","));
  ok("/api/track strips unsafe custom_data", sv[0] && !sv[0].custom_data, JSON.stringify(sv[0]?.custom_data));
  const big = await post({ events: Array.from({ length: 50 }, () => ({ name: "PageView", id: crypto.randomUUID(), url: SITE + "/" })) });
  await sleep(300);
  ok("/api/track caps a batch at 20 events", (await metaEvents()).filter((e) => e.event_name === "PageView").length === 20 && big.status === 204);

  // ── 8. Meta down / slow / rejecting: site keeps working ─────────────────
  // each call from its own test address, so the form's own rate limit (8 per 10 minutes) does not interfere
  const enquiry = (consent = "1") => fetch(SITE + "/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": "203.0.113." + Math.floor(Math.random() * 250) }, body: JSON.stringify({ name: "Load Test", mobile: "9876543210", mobileCc: "IN", email: "a@b.co", services: "Ads", metaEventId: crypto.randomUUID(), metaConsent: consent }) });
  for (const m of ["500", "slow", "400"]) {
    await mreset(); await mmode(m);
    const t = Date.now();
    const r = await enquiry();
    const j = await r.json();
    const ms = Date.now() - t;
    const hits = (await mlog()).hits;
    ok(`Meta ${m === "slow" ? "timing out" : "returning " + m}: form still succeeds`, r.status === 200 && j.ok, `${ms} ms, ${hits} attempt(s) to Meta`);
  }
  await mmode("500"); await mreset();
  const tt = Date.now();
  const tr = await post({ events: [{ name: "PageView", id: crypto.randomUUID(), url: SITE + "/" }] });
  ok("Meta returning 500: /api/track still 204 after retries", tr.status === 204, `${Date.now() - tt} ms, ${(await mlog()).hits} attempts`);
  await mmode("ok"); await mreset();
  await enquiry("0");
  ok("no consent flag on a form: nothing sent to Meta", (await mlog()).hits === 0);

  // ── 9. Purchase (Razorpay verify with a locally signed test payment) ─────
  await mreset();
  const orderId = "order_TEST" + Date.now(), paymentId = "pay_TEST" + Date.now();
  const sig = crypto.createHmac("sha256", "localsecret").update(`${orderId}|${paymentId}`).digest("hex");
  const pid = crypto.randomUUID();
  const vr = await fetch(SITE + "/api/meet/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId, paymentId, signature: sig, name: "T", metaEventId: pid, metaConsent: "1" }) });
  const vj = await vr.json();
  sv = await metaEvents();
  ok("verified payment: Purchase to CAPI with value 199 INR and the browser's ID", vj.ok && sv.length === 1 && sv[0].event_name === "Purchase" && sv[0].event_id === pid && sv[0].custom_data?.value === 199 && sv[0].custom_data?.currency === "INR", JSON.stringify(sv[0]?.custom_data));
  await mreset();
  const bad = await fetch(SITE + "/api/meet/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId, paymentId, signature: "0".repeat(64), metaEventId: crypto.randomUUID(), metaConsent: "1" }) });
  ok("forged payment: rejected and no Purchase sent", bad.status === 400 && (await mlog()).hits === 0);

  // ── 10. Join the Crew application ──
  await mreset();
  const pdf = Buffer.from("%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF").toString("base64");
  const roleSlug = "ai-director";
  const aid = crypto.randomUUID();
  const ar = await fetch(SITE + "/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role: roleSlug, name: "Crew Test", phone: "9876543210", phoneCc: "IN", email: "crew@test.co", experience: "0-1 years", currentCtc: "0", expectedCtc: "5 LPA", portfolio: "https://example.com/reel", cv: pdf, cvName: "cv.pdf", cvType: "application/pdf", metaEventId: aid, metaConsent: "1" }) });
  const aj = await ar.json();
  sv = await metaEvents();
  ok("application: SubmitApplication to CAPI with the browser's ID", sv.length === 1 && sv[0].event_name === "SubmitApplication" && sv[0].event_id === aid, `${ar.status} ${JSON.stringify(aj).slice(0, 120)}`);

  // ── 11. Phone layout of the banner ──
  {
    const ctx = await browser.newContext({ ...devices["iPhone 13"] });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    const page = await ctx.newPage();
    await page.goto(SITE + "/", { waitUntil: "networkidle" });
    await page.waitForSelector(".cookie", { timeout: 8000 });
    await sleep(700);
    const box = await page.$eval(".cookie", (el) => { const r = el.getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth, b: r.bottom, h: innerHeight }; });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    ok("phone: banner fits the screen, no sideways scroll", box.l >= 0 && box.r <= box.w && box.b <= box.h && !overflow, JSON.stringify(box));
    await page.screenshot({ path: __dirname + "/consent-phone.png" });
    await ctx.close();
  }

  await browser.close();
  const fails = results.filter((r) => !r.pass);
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
  require("fs").writeFileSync(__dirname + "/results.json", JSON.stringify(results, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
