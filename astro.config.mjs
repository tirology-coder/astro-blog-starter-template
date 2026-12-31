// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import { siteConfig } from "./src/config/site.ts";

export default defineConfig({
  site: siteConfig.site.url,
  output: "static",
  trailingSlash: "always",
  session: false,
  build: { inlineStylesheets: "never" },
  vite: {
    optimizeDeps: {
      // Astro frontmatter is not plain JavaScript; avoid Vite's generic
      // dependency scanner parsing .astro files as JavaScript entry points.
      noDiscovery: true,
    },
  },
  integrations: [mdx(), sitemap({ filter: (page) => !page.endsWith("/offline.html") && !page.endsWith("/rss.xml") })],
  adapter: cloudflare({ imageService: "compile" })
});