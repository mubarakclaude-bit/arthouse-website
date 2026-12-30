import type { APIRoute } from "astro";
// Without a web address the pages carry "noindex"; crawling stays allowed so that tag can be read.
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n${site ? `\nSitemap: ${new URL("/sitemap.xml", site).href}\n` : ""}`);
