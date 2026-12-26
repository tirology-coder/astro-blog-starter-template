import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const output = resolve("dist/index.html");

function fail(message) {
  console.error(`[site-check] FAIL: ${message}`);
  process.exitCode = 1;
}

if (!existsSync(output)) {
  fail("dist/index.html is missing; run astro build first");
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
if (!/name=["']description["']/i.test(html)) fail("meta description is missing");
if (!/name=["']viewport["']/i.test(html)) fail("viewport meta is missing");
if (!/href=["']\/favicon\.svg["']/i.test(html)) fail("SVG favicon link is missing");

const localTargets = [...html.matchAll(/href=["']#([^"']+)["']/g)].map((match) => match[1]);
for (const target of localTargets) {
  if (!ids.includes(target)) fail(`anchor target #${target} does not exist`);
}

const imagesWithoutAlt = [...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)].map((match) => match[0]);
if (imagesWithoutAlt.length) fail(`${imagesWithoutAlt.length} image(s) missing alt text`);

const jsonLdMatch = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
if (!jsonLdMatch) {
  fail("JSON-LD structured data is missing");
} else {
  try {
    const schema = JSON.parse(jsonLdMatch[1]);
    if (schema["@type"] !== "Service") fail("JSON-LD type must be Service");
    if (!schema.name || !schema.description || !schema.areaServed) fail("JSON-LD Service is missing required descriptive fields");
  } catch (error) {
    fail(`JSON-LD is invalid: ${error.message}`);
  }
}

if (process.exitCode) {
  console.error("[site-check] Site integrity checks failed.");
} else {
  console.log("[site-check] Passed: document metadata, landmarks, IDs, internal anchors, image alt text and JSON-LD.");
}
