import { defineConfig } from "astro/config";
import { DOMAIN } from "./src/data/site.ts";
const site = process.env.SITE_URL || DOMAIN || undefined;
export default defineConfig({ site, trailingSlash: "always", build: { inlineStylesheets: "auto" }, devToolbar: { enabled: false } });
