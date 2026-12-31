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
  integrations: [mdx(), sitemap({ filter: (page) => siteConfig.site.status === "production" && !page.endsWith("/offline.html") && !page.endsWith("/rss.xml") && (siteConfig.blog.enabled || !page.includes("/blog/")) })],
  adapter: cloudflare({ imageService: "compile" })
});
