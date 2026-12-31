import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const configPath = resolve("src/config/site.ts");
const original = readFileSync(configPath, "utf8");
const replacements = [
  ['status: "demo" as "demo" | "production"', 'status: "production" as "demo" | "production"'],
  ['url: "https://example.com"', 'url: "https://fixture.test"'],
  ['image: "/og-image.svg"', 'image: "/apple-touch-icon.png"'],
  ['imageAlt: "Предварительный социальный preview Northline Studio. Замените изображение перед публикацией."', 'imageAlt: "Fixture Studio social preview"'],
  ['email: ""', 'email: "ci@example.test"'],
  ['slug: "services"', 'slug: "offerings"'],
  ['slug: "about"', 'slug: "company"'],
  ['slug: "contact"', 'slug: "reach-us"'],
  ['href: "/services/"', 'href: "/offerings/"'],
  ['href: "/contact/"', 'href: "/reach-us/"'],
  ['Northline Studio', 'Fixture Studio'],
  ['Northline', 'Fixture'],
  ['Опишите', 'Describe'],
  ['Продукт 01', 'Fixture product 01'],
  ['Проект / продукт 01', 'Fixture project 01'],
  ['Добавьте email', 'Add contact details'],
  ['КРАТКОЕ ОПИСАНИЕ ПРОЕКТА', 'FIXTURE PROJECT SUMMARY'],
  ['Коротко объясните', 'Explain briefly'],
  ['Перечислите основные услуги', 'List the services'],
  ['Покажите реальные проекты', 'Show real projects'],
  ['Расскажите, кто стоит', 'Describe the team'],
];
let fixture = original;
for (const [from, to] of replacements) {
  if (!fixture.includes(from)) throw new Error("Production fixture could not find expected config text: " + from);
  fixture = fixture.replaceAll(from, to);
}
fixture = fixture.replace(/blog:\s*\{\s*enabled:\s*true/, (match) => match.replace("enabled: true", "enabled: false"));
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
