// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// Temporary production URL. Replace with the custom domain when it is connected.
export default defineConfig({
  site: "https://astro-blog-starter-template.tirology.workers.dev",
  integrations: [mdx(), sitemap()],
  adapter: cloudflare({
    imageService: "compile",
    platformProxy: {
      enabled: true,
    },
  }),
});