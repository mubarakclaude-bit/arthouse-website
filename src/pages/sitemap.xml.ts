import type { APIRoute } from "astro";
import { NAMES } from "../data/services";
export const GET: APIRoute = ({ site }) => {
  const body = site ? ["/", ...Object.keys(NAMES)].map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join("") : "";
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
