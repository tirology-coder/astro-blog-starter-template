// @ts-check
import { defineConfig } from "astro/config";
import { rmSync } from "node:fs";
import { resolve } from "node:path";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import { siteConfig } from "./src/config/site.ts";

const optionalBlogOutput = {
  name: "optional-blog-output",
  hooks: {
    "astro:build:done": () => {
      if (siteConfig.blog.enabled) return;
      for (const root of [
        resolve("dist"),
        resolve(".cloudflare/output/v1/workers/default/assets"),
      ]) {
        rmSync(resolve(root, "blog"), { recursive: true, force: true });
        rmSync(resolve(root, "rss.xml"), { force: true });
      }
    },
  },
};

export default defineConfig({
  site: siteConfig.site.url,
  output: "static",
  trailingSlash: "always",
  session: false,
  build: { inlineStylesheets: "never" },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.endsWith("/offline.html") && !page.endsWith("/rss.xml") && (siteConfig.blog.enabled || !page.includes("/blog/")) }),
    cloudflare({ imageService: "compile" }),
    optionalBlogOutput,
  ],
});
