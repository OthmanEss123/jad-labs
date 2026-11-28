// Crawls the running site (default http://localhost:3000) and verifies every internal link and asset returns 2xx.
// Usage: BASE_URL=http://localhost:3100 node scripts/check-links.mjs
const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const seen = new Map();
const queue = ["/"];
const assets = new Set();
const bad = [];

const extract = (html) => {
  const out = [];
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) out.push(m[1].replace(/&amp;/g, "&"));
  return out;
};

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: "manual" });
  seen.set(path, res.status);
  if (res.status >= 400) {
    bad.push(`${res.status} ${path}`);
    continue;
  }
  if (!(res.headers.get("content-type") || "").includes("text/html")) continue;
  const html = await res.text();
  for (const raw of extract(html)) {
    if (/^(mailto:|tel:|https?:|#|data:|javascript:)/.test(raw)) continue;
    const url = new URL(raw, BASE + path);
    if (url.origin !== new URL(BASE).origin) continue;
    const p = url.pathname + url.search;
    if (/^\/_next\/|\.(svg|png|jpe?g|webp|avif|css|js|woff2?|ico|mp4|vtt|txt|xml)(\?|$)/.test(url.pathname)) assets.add(p);
    else if (!seen.has(url.pathname) && !queue.includes(url.pathname)) queue.push(url.pathname);
  }
}
for (const a of assets) {
  const res = await fetch(BASE + a);
  if (res.status >= 400) bad.push(`${res.status} asset ${a}`);
}
for (const extra of ["/robots.txt", "/sitemap.xml", "/opengraph-image", "/icon.png"]) {
  const res = await fetch(BASE + extra);
  if (res.status >= 400) bad.push(`${res.status} ${extra}`);
}
console.log(`Pages: ${seen.size} · Assets: ${assets.size}`);
for (const [p, s] of seen) console.log(`  ${s} ${p}`);
if (bad.length) {
  console.error("BROKEN:\n" + bad.join("\n"));
  process.exit(1);
}
console.log("No broken internal link.");
