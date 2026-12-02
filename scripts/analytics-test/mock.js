// Mock of graph.facebook.com /{v}/{pixel}/events. Mode via GET /mode?m=ok|500|slow|400
const http = require("http");
let mode = "ok"; const log = []; let hits = 0;
http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/mode") { mode = u.searchParams.get("m"); res.end(mode); return; }
  if (u.pathname === "/log") { res.setHeader("content-type","application/json"); res.end(JSON.stringify({ hits, log })); return; }
  if (u.pathname === "/reset") { log.length = 0; hits = 0; res.end("ok"); return; }
  let b = ""; req.on("data", c => b += c); req.on("end", () => {
    hits++;
    const m = u.pathname.match(/^\/(v[\d.]+)\/(\d+)\/events$/);
    const entry = { at: Date.now(), path: u.pathname, version: m?.[1], pixel: m?.[2], tokenPresent: !!u.searchParams.get("access_token"), mode, body: (() => { try { return JSON.parse(b); } catch { return b; } })() };
    if (mode === "slow") { setTimeout(() => { res.end("{}"); }, 10000); log.push(entry); return; }
    if (mode === "500") { log.push(entry); res.statusCode = 500; res.end(JSON.stringify({ error: { message: "mock outage" } })); return; }
    if (mode === "400") { log.push(entry); res.statusCode = 400; res.end(JSON.stringify({ error: { message: "mock bad request" } })); return; }
    log.push(entry);
    res.setHeader("content-type","application/json");
    res.end(JSON.stringify({ events_received: (entry.body.data || []).length, fbtrace_id: "mock" }));
  });
}).listen(4599, () => console.log("mock meta on 4599"));
