import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const configPath = resolve("src/config/site.ts");
const original = readFileSync(configPath, "utf8");

function replaceRequired(source, pattern, replacement, label) {
  if (!pattern.test(source)) throw new Error("Production fixture could not find " + label);
  return source.replace(pattern, replacement);
}

let fixture = original;
fixture = replaceRequired(
  fixture,
  /status:\s*"demo"\s+as\s+"demo"\s*\|\s*"production"/,
  'status: "production" as "demo" | "production"',
  "demo site status"
);
fixture = replaceRequired(fixture, /url:\s*"https:\/\/example\.com"/, 'url: "https://fixture.test"', "example canonical URL");
fixture = replaceRequired(fixture, /image:\s*"\/og-image\.svg"/, 'image: "/apple-touch-icon.png"', "social image path");
fixture = replaceRequired(fixture, /imageAlt:\s*"[^"]*"/, 'imageAlt: "Fixture Studio social preview"', "social image alt text");
fixture = replaceRequired(fixture, /email:\s*""/, 'email: "ci@example.test"', "empty contact email");

for (const [from, to] of [["services", "offerings"], ["about", "company"], ["contact", "reach-us"]]) {
  fixture = replaceRequired(fixture, new RegExp('slug:\\s*"' + from + '"'), 'slug: "' + to + '"', from + " page slug");
  fixture = fixture.replaceAll('href: "/' + from + '/"', 'href: "/' + to + '/"');
}
fixture = fixture.replaceAll("Продукт 01", "Fixture product 01");
fixture = replaceRequired(
  fixture,
  /blog:\s*\{\s*enabled:\s*true/,
  (match) => match.replace("enabled: true", "enabled: false"),
  "enabled blog configuration"
);
if (fixture === original) throw new Error("Fixture config was not changed");

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: "inherit", env: process.env });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " " + args.join(" ") + " failed with exit code " + result.status);
};

try {
  writeFileSync(configPath, fixture);
  console.log("[fixture] Building production site with non-default page slugs and blog disabled.");
  run("npm", ["run", "build"]);
  run(process.execPath, ["scripts/validate-site.mjs"]);

  const assets = resolve(".cloudflare/output/v1/workers/default/assets");
  const sitemapIndex = resolve(assets, "sitemap-index.xml");
  const robots = resolve(assets, "robots.txt");
  for (const route of ["offerings/index.html", "company/index.html", "reach-us/index.html"]) {
    if (!existsSync(resolve(assets, route))) throw new Error("Custom configured route was not generated: " + route);
  }
  if (!existsSync(sitemapIndex)) throw new Error("Production sitemap-index.xml was not generated");
  const sitemapText = readFileSync(sitemapIndex, "utf8");
  if (!/<sitemapindex\b/i.test(sitemapText) || !/sitemap-0\.xml/i.test(sitemapText)) {
    throw new Error("Production sitemap index is empty or malformed");
  }
  if (!existsSync(resolve(assets, "sitemap-0.xml"))) throw new Error("Production sitemap child file is missing");
  const robotsText = readFileSync(robots, "utf8");
  if (!robotsText.includes("Sitemap: https://fixture.test/sitemap-index.xml")) {
    throw new Error("Production robots.txt does not advertise the configured sitemap URL");
  }
  if (existsSync(resolve(assets, "blog/index.html")) || existsSync(resolve(assets, "rss.xml"))) {
    throw new Error("Disabled blog unexpectedly generated routes or RSS output");
  }
  console.log("[fixture] PASS: production SEO, populated sitemap, robots discovery, custom routes and optional blog.");
} finally {
  writeFileSync(configPath, original);
}
