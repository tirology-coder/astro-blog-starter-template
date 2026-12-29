import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "astro-blog-starter-template",
    compatibilityDate: "2026-09-23",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
    },
  },
});
