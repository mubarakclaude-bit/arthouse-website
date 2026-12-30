// Checks a finished build: titles, descriptions, headings, links, anchors, images, structured data, sitemap.
// Use: SITE_URL=https://example.com npm run build && npm run check
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const root = process.argv[2] ?? "dist", bad = [], pages = {};
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(root).filter((f) => f.endsWith(".html"))) pages[f.slice(root.length).replace(/index\.html$/, "")] = readFileSync(f, "utf8");
const un = (s = "") => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const seenT = {}, seenD = {}, inbound = {}, sm = existsSync(join(root, "sitemap.xml")) ? readFileSync(join(root, "sitemap.xml"), "utf8") : "";
for (const [p, h] of Object.entries(pages)) {
  const say = (m) => bad.push(`${p}: ${m}`), t = un(h.match(/<title>(.*?)<\/title>/)?.[1]), d = un(h.match(/name="description" content="(.*?)"/)?.[1]);
  if (!t || t.length > 62) say(`title length ${t?.length}`);
  if (p !== "/404.html" && (!d || d.length < 110 || d.length > 160)) say(`description length ${d?.length}`);
  if (seenT[t]) say(`same title as ${seenT[t]}`); seenT[t] = p; if (seenD[d]) say(`same description as ${seenD[d]}`); seenD[d] = p;
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1) say("needs exactly one h1");
  let last = 0; for (const m of h.matchAll(/<h([1-6])[ >]/g)) { if (+m[1] > last + 1) say(`heading jumps h${last} to h${m[1]}`); last = +m[1]; }
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/ alt(=|\s|>)/.test(m[0]) || !/width=/.test(m[0]) || !/height=/.test(m[0])) say(`image missing alt or size ${m[0].slice(0, 80)}`);
  for (const m of h.matchAll(/ld\+json"[^>]*>(.*?)<\/script>/gs)) try { JSON.parse(m[1]); } catch { say("structured data is not valid JSON"); }
  for (const m of h.matchAll(/ (?:href|src)="(\/[^"]*)"/g)) {
    const [path, hash] = m[1].split("#");
    if (pages[path] !== undefined) { if (path !== p) (inbound[path] ??= new Set()).add(p); if (hash && !pages[path].includes(`id="${hash}"`)) say(`missing anchor ${m[1]}`); }
    else if (!existsSync(join(root, path)) || path.endsWith("/") ) say(`broken link ${m[1]}`);
  }
  if (sm.includes("<loc>") && p !== "/404.html") { if (!sm.includes(`${p}</loc>`)) say("not in sitemap"); if (!/rel="canonical"/.test(h) || /content="noindex"/.test(h)) say("not indexable"); }
}
for (const p of Object.keys(pages)) if (p !== "/404.html" && p !== "/" && (inbound[p]?.size ?? 0) < 2) bad.push(`${p}: fewer than 2 pages link here`);
for (const m of sm.matchAll(/<loc>https?:\/\/[^/]+(.*?)<\/loc>/g)) if (pages[m[1]] === undefined) bad.push(`sitemap lists missing page ${m[1]}`);
console.log(`${Object.keys(pages).length} pages, ${(sm.match(/<loc>/g) ?? []).length} in sitemap, ${bad.length} problems`); bad.forEach((b) => console.log("- " + b)); process.exit(bad.length ? 1 : 0);
