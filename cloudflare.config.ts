import { defineConfig } from "cf/config";
import { siteConfig } from "./src/config/site.ts";

const workerName = siteConfig.site.shortName
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, "-")
  .replace(/-+/g, "-")
  .replace(/^-|-$/g, "")
  .slice(0, 63)
  .replace(/-$/g, "") || "astro-site";

export default defineConfig({
  worker: {
    name: workerName,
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
