import { defineConfig } from "cf/config";
import { siteConfig } from "./src/config/site.ts";

// Use the canonical hostname as the default Worker identity. Brand names may be
// non-Latin and collapse to the same fallback, while hostnames are deployment-specific.
const workerName = new URL(siteConfig.site.url).hostname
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
