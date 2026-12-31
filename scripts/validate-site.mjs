import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { resolve, relative, join } from "node:path";
import { siteConfig } from "../src/config/site.ts";
import { schemaOrgTypes } from "../src/config/schema-types.ts";

const assetsDir = resolve(".cloudflare/output/v1/workers/default/assets");
const configPath = resolve("src/config/site.ts");
const fail = (message) => { console.error("[site-check] FAIL: " + message); process.exitCode = 1; };
if (!existsSync(assetsDir)) { fail("Cloudflare assets directory is missing; run astro build first"); process.exit(); }
if (!existsSync(configPath)) { fail("central site config is missing"); process.exit(); }

const imageDimensions = (data) => {
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (data.length >= 24 && data.subarray(0, 8).equals(pngSignature) && data.toString("ascii", 12, 16) === "IHDR") {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }

  if (data.length >= 12 && data.toString("ascii", 0, 2) === "BM") {
    return null;
  }

  if (data.length >= 12 && data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP") {
    let offset = 12;
    while (offset + 8 <= data.length) {
      const type = data.toString("ascii", offset, offset + 4);
      const size = data.readUInt32LE(offset + 4);
      const start = offset + 8;
      if (start + size > data.length) return null;
      if (type === "VP8X" && size >= 10) {
        return {
          width: 1 + data[start + 4] + (data[start + 5] << 8) + (data[start + 6] << 16),
          height: 1 + data[start + 7] + (data[start + 8] << 8) + (data[start + 9] << 16),
        };
      }
      if (type === "VP8L" && size >= 5 && data[start] === 0x2f) {
        const bits = data.readUInt32LE(start + 1);
        return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
      }
      if (type === "VP8 " && size >= 10 && data[start + 3] === 0x9d && data[start + 4] === 0x01 && data[start + 5] === 0x2a) {
        return {
          width: data.readUInt16LE(start + 6) & 0x3fff,
          height: data.readUInt16LE(start + 8) & 0x3fff,
        };
      }
      offset = start + size + (size % 2);
    }
    return null;
  }

  if (data.length >= 4 && data[0] === 0xff && data[1] === 0xd8) {
    const sof = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
    let offset = 2;
    while (offset + 4 <= data.length) {
      if (data[offset] !== 0xff) { offset++; continue; }
      while (data[offset] === 0xff) offset++;
      const marker = data[offset++];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01) continue;
      if (offset + 2 > data.length) return null;
      const length = data.readUInt16BE(offset);
      if (length < 2 || offset + length > data.length) return null;
      if (sof.has(marker) && length >= 7) {
        return { height: data.readUInt16BE(offset + 3), width: data.readUInt16BE(offset + 5) };
      }
      offset += length;
    }
  }
  return null;
};

const configSource = readFileSync(configPath, "utf8");
const allowedSchemaTypes = new Set(schemaOrgTypes);
const configuredEntityType = siteConfig.site.schema["@type"];
if (!allowedSchemaTypes.has(configuredEntityType)) fail("site.schema @type must use a supported Schema.org type from src/config/schema-types.ts");
const siteStatus = siteConfig.site.status;
const blogEnabled = siteConfig.blog.enabled;
const configuredPageSlugs = siteConfig.pages.map((page) => page.slug);
if (siteStatus === "production") {
  const placeholders = ["Northline Studio", "astro-blog-starter-template", "Опишите", "Продукт 01", "Проект / продукт 01", "Добавьте email", "Предварительный социальный preview", "КРАТКОЕ ОПИСАНИЕ ПРОЕКТА", "Коротко объясните", "Перечислите основные услуги", "Покажите реальные проекты", "Расскажите, кто стоит", ...(blogEnabled ? ["Публикации готовятся"] : [])];
  for (const placeholder of placeholders) {
    if (configSource.includes(placeholder)) fail("production config still contains demo placeholder: " + placeholder);
  }
  const origin = siteConfig.site.url;
  if (!origin || /workers\.dev|example\./i.test(origin)) fail("production requires the real canonical HTTPS origin");
  const socialImage = siteConfig.site.social.image;
  if (typeof socialImage !== "string" || !/^\/(?!\/)[^?#]+\.(?:png|jpe?g|webp)$/i.test(socialImage)) {
    fail("production social preview must be a local PNG, JPEG or WebP asset without query parameters");
  } else {
    const publicRoot = resolve("public");
    const sourceImage = resolve(publicRoot, socialImage.slice(1));
    const builtImage = resolve(assetsDir, socialImage.slice(1));
    if (!sourceImage.startsWith(publicRoot + "/") || !existsSync(sourceImage) || !existsSync(builtImage)) {
      fail("configured production social preview image must exist in public and build output");
    } else {
      const dimensions = imageDimensions(readFileSync(sourceImage));
      if (!dimensions || dimensions.width !== 1200 || dimensions.height !== 630) {
        fail("production social preview image must be a valid 1200x630 PNG, JPEG or WebP; found " +
          (dimensions ? dimensions.width + "x" + dimensions.height : "an unreadable or unsupported image"));
      }
    }
  }
  if (![siteConfig.contact.email, siteConfig.contact.phone, siteConfig.contact.telegram, siteConfig.contact.website].some((value) => typeof value === "string" && value.trim().length > 0)) fail("production requires at least one configured contact channel");
}

const walk = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = join(directory, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const contentDir = resolve("src/content/blog");
if (existsSync(contentDir)) {
  for (const path of walk(contentDir).filter((entry) => /\.(?:md|mdx)$/i.test(entry))) {
    const source = readFileSync(path, "utf8");
    const imagePath = source.match(/^image:\s*["']?(\/[^"'\r\n]+)["']?\s*$/m)?.[1];
    if (imagePath) {
      const publicRoot = resolve("public");
      const imageFile = resolve(publicRoot, imagePath.slice(1));
      if (!imageFile.startsWith(publicRoot + "/")) fail(relative(contentDir, path) + ": article image path escapes the public directory: " + imagePath);
      else if (!existsSync(imageFile)) fail(relative(contentDir, path) + ": article image asset does not exist in public: " + imagePath);
    }
  }
}

const htmlFiles = walk(assetsDir).filter((path) =>
  path.endsWith(".html") && !["404.html", "offline.html"].includes(relative(assetsDir, path))
);
const canonicalPages = new Map();
const pageTitles = new Set();
const pageDescriptions = new Set();
const file = (name) => resolve(assetsDir, name);
if (new Set(configuredPageSlugs).size !== configuredPageSlugs.length) fail("configured information page slugs must be unique");
for (const slug of configuredPageSlugs) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === "blog") fail("invalid or reserved configured page slug: " + slug);
  if (!existsSync(file(slug + "/index.html"))) fail("configured information page was not generated: /" + slug + "/");
}

if (!htmlFiles.some((path) => relative(assetsDir, path) === "index.html")) fail("homepage index.html is missing");
if (!htmlFiles.length) fail("no generated HTML pages found");
const blogHtmlFiles = htmlFiles.filter((path) => relative(assetsDir, path).startsWith("blog/"));
if (blogEnabled && !blogHtmlFiles.some((path) => relative(assetsDir, path) === "blog/index.html")) fail("blog is enabled but its index page is missing");
if (!blogEnabled && blogHtmlFiles.length) fail("blog is disabled but blog routes were generated");

for (const path of htmlFiles) {
  const name = relative(assetsDir, path);
  const html = readFileSync(path, "utf8");
  if (siteStatus === "production" && name === "blog/index.html" && /class=["\x27]blog-empty["\x27]/i.test(html)) fail("production blog must contain at least one published article");
  const count = (pattern) => [...html.matchAll(pattern)].length;
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

  if (siteStatus === "demo" && !/name=["']robots["'][^>]*noindex, nofollow/i.test(html)) fail(name + ": demo pages must be noindex, nofollow");
  if (siteStatus === "production" && !/name=["\x27]robots["\x27][^>]*index, follow/i.test(html)) fail(name + ": production pages must be indexable");
  if (duplicates.length) fail(name + ": duplicate IDs: " + [...new Set(duplicates)].join(", "));
  if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) fail(name + ": HTML language is missing");
  if (count(/<title(?:\s|>)/gi) !== 1) fail(name + ": expected exactly one title");
  if (count(/<h1(?:\s|>)/gi) !== 1) fail(name + ": expected exactly one H1");
  if (count(/<main\b/gi) !== 1 || !/id=["']main-content["']/.test(html)) fail(name + ": main landmark or skip target is missing");
  for (const pair of [["canonical", /rel=["']canonical["']/gi], ["Open Graph URL", /property=["']og:url["']/gi]]) {
    if (count(pair[1]) !== 1) fail(name + ": expected exactly one " + pair[0]);
  }
  const description = html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)?.[1] ?? "";
  if (description.length < 30) fail(name + ": meta description is missing or too short");
  if (pageDescriptions.has(description)) fail(name + ": duplicate meta description");
  else pageDescriptions.add(description);
  const titleText = html.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
  if (pageTitles.has(titleText)) fail(name + ": duplicate title");
  else pageTitles.add(titleText);
  if (!/name=["']viewport["']/i.test(html) || !/href=["']\/favicon\.svg["']/i.test(html)) fail(name + ": viewport or favicon is missing");
  if (!/rel=["']manifest["'][^>]*href=["']\/manifest\.webmanifest["']/i.test(html)) fail(name + ": PWA manifest link is missing");
  if (siteStatus === "production" && !/rel=["\x27]sitemap["\x27][^>]*href=["\x27]\/sitemap-index\.xml["\x27]/i.test(html)) fail(name + ": sitemap discovery link is missing");
  if (siteStatus === "demo" && /rel=["\x27]sitemap["\x27]/i.test(html)) fail(name + ": demo pages must not advertise a sitemap");
  if (blogEnabled && !/type=["\x27]application\/rss\+xml["\x27][^>]*href=["\x27]\/rss\.xml["\x27]/i.test(html)) fail(name + ": RSS discovery link is missing");
  if (!blogEnabled && /type=["\x27]application\/rss\+xml["\x27]/i.test(html)) fail(name + ": RSS discovery link must be absent when blog is disabled");
  if (!/property=["']og:title["']/i.test(html) || !/property=["']og:description["']/i.test(html) || !/property=["']og:image["']/i.test(html) || !/name=["']twitter:card["']/i.test(html)) fail(name + ": social metadata is incomplete");

  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
  const ogUrl = html.match(/<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i)?.[1];
  if (!canonical || !/^https:\/\//.test(canonical) || canonical !== ogUrl) fail(name + ": canonical and Open Graph URLs must be matching absolute HTTPS URLs");
  if (canonicalPages.has(canonical)) fail(name + ": duplicate canonical URL also used by " + canonicalPages.get(canonical));
  else if (canonical) canonicalPages.set(canonical, name);

  const ogImage = html.match(/<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i)?.[1];
  if (!ogImage || !/^https:\/\//.test(ogImage)) fail(name + ": social image must be an absolute HTTPS URL");
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
  for (const image of images) {
    if (!/\balt=["\x27][^"\x27]*["\x27]/i.test(image)) fail(name + ": image missing alt text (use empty alt for decorative images)");
    if (!/\bwidth=["\x27]\d+["\x27]/i.test(image) || !/\bheight=["\x27]\d+["\x27]/i.test(image)) fail(name + ": image must declare intrinsic width and height to reserve layout space");
  }

  const anchors = [...html.matchAll(/href=["']#([^"']+)["']/g)].map((match) => match[1]);
  for (const target of anchors) if (!ids.includes(target)) fail(name + ": anchor target #" + target + " does not exist");
  const localReferences = [...html.matchAll(/(?:href|src)=["'](\/(?!\/)[^"']*)["']/g)].map((match) => match[1]);
  for (const reference of localReferences) {
    const pathname = reference.split(/[?#]/, 1)[0];
    const target = pathname === "/" ? "index.html" : /\.[a-z0-9]+$/i.test(pathname) ? pathname.slice(1) : pathname.replace(/^\//, "").replace(/\/$/, "") + "/index.html";
    if (!existsSync(file(target))) fail(name + ": local asset or route does not exist: " + reference);
  }

  const jsonLd = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLd.length !== 1) fail(name + ": expected exactly one JSON-LD block");
  else {
    try {
      const data = JSON.parse(jsonLd[0][1]);
      const pageNode = data["@graph"]?.find((node) => node["@id"] === canonical + "#webpage");
      if (!Array.isArray(data["@graph"]) || !pageNode?.["@type"] || !pageNode.name || !pageNode.description) {
        fail(name + ": JSON-LD graph is missing a valid page entity");
      }
      const entityNode = data["@graph"]?.[0];
      if (entityNode?.["@type"] && !allowedSchemaTypes.has(entityNode["@type"])) fail(name + ": JSON-LD entity uses an unsupported Schema.org type: " + entityNode["@type"]);
      if (pageNode?.["@type"] && !allowedSchemaTypes.has(pageNode["@type"])) fail(name + ": page uses an unsupported Schema.org type: " + pageNode["@type"]);
      if (pageNode?.["@type"] === "BlogPosting" && !/property=["\x27]og:type["\x27][^>]*content=["\x27]article["\x27]/i.test(html)) fail(name + ": BlogPosting must use article Open Graph type");
      if (pageNode?.["@type"] === "BlogPosting" && (!pageNode.datePublished || !pageNode.author || !pageNode.publisher)) {
        fail(name + ": BlogPosting structured data is incomplete");
      }
    } catch (error) {
      fail(name + ": JSON-LD invalid: " + error.message);
    }
  }

  if (/<style\b/i.test(html)) fail(name + ": inline CSS is disallowed by CSP");
  if (!/href=["']\/site\.css["']/i.test(html) || !/<script\b[^>]*src=["']\/app\.js["']/i.test(html)) fail(name + ": external CSS or app.js is not linked");
  if (/<script\b(?![^>]*\bsrc=)(?![^>]*type=["']application\/ld\+json["'])[^>]*>/i.test(html)) fail(name + ": executable inline script is disallowed by CSP");
}

if (!existsSync(file("robots.txt"))) fail("robots.txt missing");
else {
  const robots = readFileSync(file("robots.txt"), "utf8");
  if (!/^User-agent:\s*\*/im.test(robots) || !/^Allow:\s*\//im.test(robots)) fail("robots.txt must allow crawlers to inspect page-level robots directives");
  const sitemapDirective = /^Sitemap:\s*https:\/\/[^\s]+\/sitemap-index\.xml\s*$/im.test(robots);
  if (siteStatus === "production" && !sitemapDirective) fail("production robots.txt must declare the absolute sitemap URL");
  if (siteStatus === "demo" && sitemapDirective) fail("demo robots.txt must not advertise a sitemap");
}
if (siteStatus === "production" && !existsSync(file("sitemap-index.xml"))) fail("production sitemap index missing");
if (existsSync(file("sitemap-index.xml"))) {
  const sitemapIndex = readFileSync(file("sitemap-index.xml"), "utf8");
  const extractLocs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)]
    .map((match) => match[1].replace(/&amp;/g, "&").trim());
  const sitemapFiles = [];
  if (/<sitemapindex\b/i.test(sitemapIndex)) {
    const indexLocs = extractLocs(sitemapIndex);
    if (!indexLocs.length && siteStatus === "production") fail("production sitemap index must reference at least one sitemap file");
    for (const location of indexLocs) {
      let pathname;
      try {
        const url = new URL(location);
        if (url.protocol !== "https:") fail("sitemap file URL must use HTTPS: " + location);
        pathname = decodeURIComponent(url.pathname);
      } catch {
        fail("sitemap index contains an invalid sitemap URL: " + location);
        continue;
      }
      const target = resolve(assetsDir, pathname.replace(/^\//, ""));
      if (!target.startsWith(assetsDir + "/") || !existsSync(target)) {
        fail("sitemap index references a missing or unsafe sitemap file: " + location);
        continue;
      }
      sitemapFiles.push({ location, content: readFileSync(target, "utf8") });
    }
  } else if (/<urlset\b/i.test(sitemapIndex)) {
    sitemapFiles.push({ location: "sitemap-index.xml", content: sitemapIndex });
  } else {
    fail("sitemap index must contain sitemapindex or urlset XML");
  }

  const sitemapUrls = new Set();
  for (const sitemapFile of sitemapFiles) {
    if (!/<urlset\b/i.test(sitemapFile.content)) {
      fail("referenced sitemap is not a valid urlset: " + sitemapFile.location);
      continue;
    }
    for (const location of extractLocs(sitemapFile.content)) {
      let url;
      try {
        url = new URL(location);
      } catch {
        fail("sitemap contains an invalid page URL: " + location);
        continue;
      }
      if (url.protocol !== "https:") fail("sitemap page URL must use HTTPS: " + location);
      if (url.pathname === "/rss.xml" || url.pathname === "/offline.html" || /example-article/.test(url.pathname)) {
        fail("sitemap contains a utility, offline or draft URL: " + location);
      }
      if (sitemapUrls.has(location)) fail("duplicate URL in sitemap: " + location);
      sitemapUrls.add(location);
      if (!canonicalPages.has(location)) fail("sitemap URL has no matching generated canonical page: " + location);
    }
  }

  if (siteStatus === "production") {
    for (const canonical of canonicalPages.keys()) {
      if (!sitemapUrls.has(canonical)) fail("generated canonical page is missing from sitemap: " + canonical);
    }
  } else if (sitemapUrls.size) fail("demo sitemap must not contain indexable page URLs");
}
if (blogEnabled && !existsSync(file("rss.xml"))) fail("RSS feed missing while blog is enabled");
if (!blogEnabled && existsSync(file("rss.xml"))) fail("RSS feed must not be generated when blog is disabled");
if (blogEnabled && existsSync(file("rss.xml"))) {
  const rss = readFileSync(file("rss.xml"), "utf8");
  if (!/<rss\b[^>]*version=["']2\.0["']/i.test(rss) || !/<channel>[\s\S]*<\/channel>/i.test(rss)) fail("RSS feed structure is invalid");
  if (/example-article/.test(rss)) fail("draft articles must not appear in RSS");
}
if (!existsSync(file("404.html"))) fail("Cloudflare 404 page missing");
else {
  const notFound = readFileSync(file("404.html"), "utf8");
  if (!/name=["']robots["'][^>]*noindex/i.test(notFound) || !/<h1\b/i.test(notFound) || !/href=["']\/site\.css["']/i.test(notFound) || /<style\b/i.test(notFound)) fail("404 page must be noindex, have H1 and use external CSS");
}
if (!existsSync(file("site.css")) || !existsSync(file("manifest.webmanifest")) || !existsSync(file("sw.js")) || !existsSync(file("offline.html")) || !existsSync(file("favicon.svg")) || !existsSync(file("pwa-192.svg")) || !existsSync(file("pwa-512.svg")) || !existsSync(file("pwa-192.png")) || !existsSync(file("pwa-512.png")) || !existsSync(file("apple-touch-icon.png")) || !existsSync(file("og-image.svg"))) {
  fail("one or more CSS, PNG/SVG icon, social preview or PWA assets are missing");
}
const pngDimensions = (path) => {
  const data = readFileSync(path);
  return data.length >= 24 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    ? [data.readUInt32BE(16), data.readUInt32BE(20)]
    : null;
};
for (const [name, expected] of [["pwa-192.png", 192], ["pwa-512.png", 512], ["apple-touch-icon.png", 180]]) {
  const dimensions = pngDimensions(file(name));
  if (!dimensions || dimensions[0] !== expected || dimensions[1] !== expected) fail(name + ": expected a valid " + expected + "x" + expected + " PNG");
}
if (existsSync(file("manifest.webmanifest"))) {
  try {
    const manifest = JSON.parse(readFileSync(file("manifest.webmanifest"), "utf8"));
    for (const [src, size] of [["/pwa-192.png", "192x192"], ["/pwa-512.png", "512x512"]]) {
      if (!manifest.icons?.some((icon) => icon.src === src && icon.sizes === size && icon.type === "image/png")) fail("manifest is missing PNG icon declaration: " + src);
    }
  } catch (error) {
    fail("manifest.webmanifest is invalid JSON: " + error.message);
  }
}
if (!existsSync(file("index.html")) || !/rel=["']apple-touch-icon["'][^>]*href=["']\/apple-touch-icon\.png["']/i.test(readFileSync(file("index.html"), "utf8"))) fail("homepage must link the Apple touch icon");
if (existsSync(file("offline.html")) && /<style/i.test(readFileSync(file("offline.html"), "utf8"))) fail("offline page contains inline CSS blocked by CSP");
const headersPath = file("_headers");
if (!existsSync(headersPath)) fail("Cloudflare _headers missing");
else {
  const headers = readFileSync(headersPath, "utf8");
  for (const name of ["X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy", "Content-Security-Policy"]) {
    if (!headers.includes(name + ":")) fail("security header missing: " + name);
  }
  const csp = headers.match(/Content-Security-Policy:\s*([^\n]+)/i)?.[1] ?? "";
  if (!csp.includes("default-src 'self'") || !csp.includes("object-src 'none'") || !csp.includes("frame-ancestors 'none'") || /unsafe-inline|unsafe-eval/.test(csp)) fail("strict CSP directives are invalid");
}
if (!existsSync(file("app.js"))) fail("app.js missing");

// Conservative raw-transfer guardrails; these are not Core Web Vitals measurements.
const cssBytes = walk(assetsDir).filter((path) => /\.css$/i.test(path)).reduce((total, path) => total + statSync(path).size, 0);
const jsBytes = walk(assetsDir).filter((path) => /\.js$/i.test(path)).reduce((total, path) => total + statSync(path).size, 0);
if (cssBytes > 100_000) fail("combined CSS exceeds the 100 KB raw budget: " + cssBytes + " bytes");
if (jsBytes > 30_000) fail("combined JavaScript exceeds the 30 KB raw budget: " + jsBytes + " bytes");

if (process.exitCode) console.error("[site-check] Site integrity checks failed.");
else console.log("[site-check] Passed: " + htmlFiles.length + " generated HTML pages; blog " + (blogEnabled ? "enabled" : "disabled") + "; metadata/canonicals, typed Schema.org, social previews, sitemap, robots, image alt/dimensions, PNG icon sizes, 404, PWA assets, CSP, resource budgets and internal anchors.");
