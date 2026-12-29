// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// Temporary production URL. Replace with the custom domain when it is connected.
export default defineConfig({
  site: "https://astro-blog-starter-template.tirology.workers.dev",
  output: "static",
  session: false,
  build: {
    // The strict CSP disallows inline styles; keep even small page styles external.
    inlineStylesheets: "never",
  },
  integrations: [mdx(), sitemap()],
  adapter: cloudflare({
    imageService: "compile",
  }),
});
