import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const assetsDir = resolve(".cloudflare/output/v1/workers/default/assets");
const output = resolve(assetsDir, "index.html");
const robotsPath = resolve(assetsDir, "robots.txt");
const sitemapPath = resolve(assetsDir, "sitemap-index.xml");

function fail(message) {
  console.error(`[site-check] FAIL: ${message}`);
  process.exitCode = 1;
}

if (!existsSync(output)) {
  fail(".cloudflare/output/v1/workers/default/assets/index.html is missing; run astro build first");
  process.exit();
}

const html = readFileSync(output, "utf8");

function count(pattern) {
  return [...html.matchAll(pattern)].length;
}

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

if (duplicateIds.length) fail(`duplicate IDs: ${[...new Set(duplicateIds)].join(", ")}`);
if (!/<html\b[^>]*\blang=["']ru["']/i.test(html)) fail("HTML language must be ru");
if (count(/<title(?:\s|>)/gi) !== 1) fail("expected exactly one title");
if (count(/<h1(?:\s|>)/gi) !== 1) fail("expected exactly one H1");
if (count(/<main\b/gi) !== 1) fail("expected exactly one main landmark");
if (!/id=["']main-content["']/.test(html)) fail("main-content target is missing");
if (count(/rel=["']canonical["']/gi) !== 1) fail("expected exactly one canonical URL");
if (count(/property=["']og:url["']/gi) !== 1) fail("expected exactly one Open Graph URL");
if (!/name=["']description["'][^>]*content=["'][^"']{50,}["']/i.test(html)) fail("meta description is missing or too short");
if (!/name=["']viewport["']/i.test(html)) fail("viewport meta is missing");
if (!/href=["']\/favicon\.svg["']/i.test(html)) fail("SVG favicon link is missing");
if (!/rel=["']sitemap["'][^>]*href=["']\/sitemap-index\.xml["']/i.test(html)) fail("sitemap discovery link is missing");
if (!/property=["']og:title["']/i.test(html) || !/property=["']og:description["']/i.test(html)) fail("Open Graph title or description is missing");
if (!/name=["']twitter:card["']/i.test(html)) fail("Twitter card metadata is missing");

const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
const ogUrl = html.match(/<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i)?.[1];
if (!canonical || !/^https:\/\//.test(canonical)) fail("canonical URL must be an absolute HTTPS URL");
if (canonical && ogUrl && canonical !== ogUrl) fail("canonical URL and Open Graph URL must match");

const localTargets = [...html.matchAll(/href=["']#([^"']+)["']/g)].map((match) => match[1]);
for (const target of localTargets) {
  if (!ids.includes(target)) fail(`anchor target #${target} does not exist`);
}

const imagesWithoutAlt = [...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)].map((match) => match[0]);
if (imagesWithoutAlt.length) fail(`${imagesWithoutAlt.length} image(s) missing alt text`);

const jsonLdMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
if (jsonLdMatches.length !== 1) {
  fail("expected exactly one JSON-LD structured data block");
} else {
  try {
    const schema = JSON.parse(jsonLdMatches[0][1]);
    if (schema["@type"] !== "Service") fail("JSON-LD type must be Service");
    if (!schema.name || !schema.description || !schema.areaServed || !schema.url) {
      fail("JSON-LD Service is missing required descriptive fields");
    }
    if (canonical && schema.url !== canonical) fail("JSON-LD URL must match canonical URL");
  } catch (error) {
    fail(`JSON-LD is invalid: ${error.message}`);
  }
}

if (!existsSync(robotsPath)) {
  fail("dist/robots.txt is missing");
} else {
  const robots = readFileSync(robotsPath, "utf8");
  if (!/^User-agent:\s*\*/im.test(robots) || !/^Allow:\s*\//im.test(robots)) {
    fail("robots.txt must explicitly allow public crawling");
  }
  if (!/^Sitemap:\s*https:\/\/[^\s]+\/sitemap-index\.xml\s*$/im.test(robots)) {
    fail("robots.txt must declare an absolute HTTPS sitemap-index URL");
  }
}

if (!existsSync(sitemapPath)) {
  fail("generated sitemap-index.xml is missing");
}

const notFoundPath = resolve(assetsDir, "404.html");
const headersPath = resolve(assetsDir, "_headers");
const appScriptPath = resolve(assetsDir, "app.js");

if (!existsSync(notFoundPath)) {
  fail("Cloudflare assets/404.html is missing");
} else {
  const notFound = readFileSync(notFoundPath, "utf8");
  if (!/<html\b[^>]*\blang=["']ru["']/i.test(notFound)) fail("404 page must declare lang=ru");
  if (!/<h1(?:\s|>)/i.test(notFound)) fail("404 page must contain a main heading");
  if (!/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(notFound)) fail("404 page must be noindex");
  if (!/href=["']\//.test(notFound)) fail("404 page must link back to the home page");
  if (/<style\b/i.test(notFound)) fail("404 page contains inline CSS blocked by the strict Content-Security-Policy");
}

if (/<style\b/i.test(html)) {
  fail("main page contains inline CSS blocked by the strict Content-Security-Policy");
}

if (!existsSync(headersPath)) {
  fail("Cloudflare assets/_headers is missing");
} else {
  const headers = readFileSync(headersPath, "utf8");
  for (const header of ["X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy", "Content-Security-Policy"]) {
    if (!headers.includes(header + ":")) fail("security header is missing: " + header);
  }
  const csp = headers.match(/Content-Security-Policy:\s*([^\n]+)/i)?.[1] ?? "";
  if (!csp.includes("default-src 'self'") || !csp.includes("object-src 'none'") || !csp.includes("frame-ancestors 'none'")) {
    fail("CSP is missing required restrictive directives");
  }
  if (/unsafe-inline|unsafe-eval/.test(csp)) fail("CSP must not allow unsafe-inline or unsafe-eval");
}

if (!existsSync(appScriptPath)) {
  fail("Cloudflare assets/app.js is missing");
} else if (!/src=["']\/app\.js["']/i.test(html)) {
  fail("the main page must load the external same-origin app.js");
}

if (/<script\b(?![^>]*\bsrc=)(?![^>]*type=["']application\/ld\+json["'])[^>]*>/i.test(html)) {
  fail("the main page contains an executable inline script incompatible with strict CSP");
}

if (process.exitCode) {
  console.error("[site-check] Site integrity checks failed.");
} else {
  console.log("[site-check] Passed: metadata, canonical consistency, landmarks, IDs, anchors, image alt text, JSON-LD, robots.txt, sitemap, 404, external stylesheets, security headers and external application script.");
}
