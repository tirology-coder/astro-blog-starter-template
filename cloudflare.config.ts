import { defineConfig } from "cf/config";
import { siteConfig } from "./src/config/site.ts";

// Use the canonical hostname as the default Worker identity. Brand names may be
// non-Latin and collapse to the same fallback, while hostnames are deployment-specific.
// This branch deploys to an isolated Worker so preview never overwrites the live site.
const workerName = "mini-draygo-preview";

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
