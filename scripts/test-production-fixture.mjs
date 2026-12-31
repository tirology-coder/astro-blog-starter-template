import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { deflateSync } from "node:zlib";

const configPath = resolve("src/config/site.ts");
const original = readFileSync(configPath, "utf8");
const fixtureImagePath = resolve("public/fixture-social.png");

function replaceRequired(source, pattern, replacement, label) {
  if (!pattern.test(source)) throw new Error("Production fixture could not find " + label);
  return source.replace(pattern, replacement);
}

function createFixturePng(width, height) {
  const crcTable = Array.from({ length: 256 }, (_, value) => {
    let crc = value;
    for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    return crc >>> 0;
  });
  const crc32 = (buffer) => {
    let crc = 0xffffffff;
    for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, payload = Buffer.alloc(0)) => {
    const body = Buffer.concat([Buffer.from(type), payload]);
    const length = Buffer.alloc(4);
    length.writeUInt32BE(payload.length);
    const checksum = Buffer.alloc(4);
    checksum.writeUInt32BE(crc32(body));
    return Buffer.concat([length, body, checksum]);
  };
  const pixels = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const row = y * (width * 4 + 1);
    pixels[row] = 0;
    for (let x = 0; x < width; x++) {
      const offset = row + 1 + x * 4;
      pixels[offset] = 24;
      pixels[offset + 1] = 24;
      pixels[offset + 2] = 24;
      pixels[offset + 3] = 255;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(pixels)),
    chunk("IEND"),
  ]);
}

let fixture = original;
fixture = replaceRequired(
  fixture,
  /status:\s*"demo"\s+as\s+"demo"\s*\|\s*"production"/,
  'status: "production" as "demo" | "production"',
  "demo site status"
);
fixture = replaceRequired(fixture, /url:\s*"https:\/\/example\.com"/, 'url: "https://fixture.test"', "example canonical URL");
fixture = replaceRequired(fixture, /name:\s*"Перед покупкой — автоподбор и диагностика"/, 'name: "Northstar Field Services"', "default site name");
fixture = replaceRequired(fixture, /title:\s*"Перед покупкой — независимая проверка автомобиля и диагностика перед покупкой"/, 'title: "Northstar Field Services — Independent Field Support"', "default site title");
fixture = replaceRequired(fixture, /shortName:\s*"Перед покупкой"/, 'shortName: "Northstar"', "default short site name");
fixture = replaceRequired(fixture, /mark:\s*"N"/, 'mark: "F"', "default brand mark");
fixture = replaceRequired(fixture, /name:\s*"АВТОЭКСПЕРТ"/, 'name: "NORTHSTAR"', "default brand name");
fixture = replaceRequired(fixture, /tagline:\s*"АВТОПОДБОР \/ ДИАГНОСТИКА"/, 'tagline: "FIELD SERVICES"', "default brand tagline");
fixture = replaceRequired(fixture, /language:\s*"ru"/, 'language: "en"', "default site language");
const interfaceLabels = {
  skipToContent: "Skip to content",
  home: "Home",
  primaryNavigation: "Primary navigation",
  footerNavigation: "Footer navigation",
  mobileMenu: "MENU",
  additional: "More",
  contact: "Contact",
  email: "Email",
  phone: "Phone",
  website: "Website",
  share: "Share",
  shareArticle: "Share article",
  contactEmpty: "Add contact details in the site configuration.",
  notFoundTitle: "Page not found",
  notFoundHeading: "This page does not exist.",
  notFoundDescription: "The address may have changed or the page may have been removed.",
  backHome: "back home",
  blog: "Blog",
  article: "ARTICLE",
  updated: "Updated:",
  allArticles: "← All articles",
  publications: "Publications",
  readArticle: "Read article",
  readMore: "Read more",
  openProject: "Open project",
  breadcrumbs: "Breadcrumbs",
};
for (const [key, value] of Object.entries(interfaceLabels)) {
  const pattern = new RegExp("(" + key + ":\\s*)\"[^\"]*\"");
  fixture = replaceRequired(fixture, pattern, '$1"' + value + '"', "interface label " + key);
}
fixture = replaceRequired(fixture, /image:\s*"\/og-image\.svg"/, 'image: "/fixture-social.png"', "social image path");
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
  writeFileSync(fixtureImagePath, createFixturePng(1200, 630));
  console.log("[fixture] Building production site with non-default page slugs and blog disabled.");
  run("npm", ["run", "build"]);
  run(process.execPath, ["scripts/validate-site.mjs"]);

  const assets = resolve(".cloudflare/output/v1/workers/default/assets");
  const homepage = readFileSync(resolve(assets, "index.html"), "utf8");
  if (!homepage.includes("Northstar Field Services") || !homepage.includes("NORTHSTAR")) {
    throw new Error("Independent fixture site identity was not rendered");
  }
  if (!homepage.includes("https://fixture.test/")) {
    throw new Error("Independent fixture canonical origin was not rendered");
  }
  if (!homepage.includes('<html lang="en">') || !homepage.includes("Skip to content") || !homepage.includes("Primary navigation")) {
    throw new Error("English interface labels or configured document language were not rendered");
  }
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
  if (existsSync(fixtureImagePath)) await import("node:fs").then(({ unlinkSync }) => unlinkSync(fixtureImagePath));
}
