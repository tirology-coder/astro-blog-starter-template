import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
const assetsDir = resolve(".cloudflare/output/v1/workers/default/assets");
const output = resolve(assetsDir, "index.html");
const fail = (message) => { console.error(`[site-check] FAIL: ${message}`); process.exitCode = 1; };
if (!existsSync(output)) { fail("Cloudflare assets/index.html is missing; run astro build first"); process.exit(); }
const html = readFileSync(output, "utf8");
const count = (pattern) => [...html.matchAll(pattern)].length;
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail(`duplicate IDs: ${[...new Set(duplicates)].join(", ")}`);
if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) fail("HTML language is missing");
if (count(/<title(?:\s|>)/gi) !== 1) fail("expected exactly one title");
if (count(/<h1(?:\s|>)/gi) !== 1) fail("expected exactly one H1");
if (count(/<main\b/gi) !== 1 || !/id=["']main-content["']/.test(html)) fail("main landmark or skip target is missing");
for (const [label, pattern] of [["canonical",/rel=["']canonical["']/gi],["Open Graph URL",/property=["']og:url["']/gi]]) if (count(pattern)!==1) fail(`expected exactly one ${label}`);
if (!/name=["']description["'][^>]*content=["'][^"']{30,}["']/i.test(html)) fail("meta description is missing or too short");
if (!/name=["']viewport["']/i.test(html) || !/href=["']\/favicon\.svg["']/i.test(html)) fail("viewport or favicon is missing");
if (!/rel=["']manifest["'][^>]*href=["']\/manifest\.webmanifest["']/i.test(html)) fail("PWA manifest link is missing");
if (!/rel=["']sitemap["'][^>]*href=["']\/sitemap-index\.xml["']/i.test(html)) fail("sitemap discovery link is missing");
if (!/property=["']og:title["']/i.test(html) || !/property=["']og:description["']/i.test(html) || !/name=["']twitter:card["']/i.test(html)) fail("social metadata is incomplete");
const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
const ogUrl = html.match(/<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i)?.[1];
if (!canonical || !/^https:\/\//.test(canonical) || canonical!==ogUrl) fail("canonical and Open Graph URLs must be matching absolute HTTPS URLs");
const anchors = [...html.matchAll(/href=["']#([^"']+)["']/g)].map((match)=>match[1]);
for (const target of anchors) if (!ids.includes(target)) fail(`anchor target #${target} does not exist`);
if ([...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/gi)].length) fail("image missing alt text");
const jsonLd = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
if (jsonLd.length!==1) fail("expected exactly one JSON-LD block");
else { try { const data=JSON.parse(jsonLd[0][1]); if(!data["@type"]||!data.name||!data.description||data.url!==canonical) fail("generic JSON-LD fields or URL are invalid"); } catch(error) { fail(`JSON-LD invalid: ${error.message}`); } }
const file=(name)=>resolve(assetsDir,name);
if (!existsSync(file("robots.txt"))) fail("robots.txt missing");
else { const robots=readFileSync(file("robots.txt"),"utf8"); if(!/^User-agent:\s*\*/im.test(robots)||!/^Allow:\s*\//im.test(robots)||!/^Sitemap:\s*https:\/\/[^\s]+\/sitemap-index\.xml\s*$/im.test(robots)) fail("robots.txt must allow crawling and declare absolute sitemap"); }
if (!existsSync(file("sitemap-index.xml"))) fail("sitemap index missing");
if (!existsSync(file("404.html"))) fail("Cloudflare 404 page missing");
else { const notFound=readFileSync(file("404.html"),"utf8"); if(!/name=["']robots["'][^>]*noindex/i.test(notFound)||!/<h1\b/i.test(notFound)||!/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']\/site\.css["']/i.test(notFound)||/<style\b/i.test(notFound)) fail("404 page must be noindex, have H1 and use external CSS"); }
if (/<style\b/i.test(html)) fail("inline CSS is disallowed by CSP");
if (!existsSync(file("site.css"))||!existsSync(file("manifest.webmanifest"))||!existsSync(file("sw.js"))||!existsSync(file("offline.html"))||!existsSync(file("favicon.svg"))||!existsSync(file("pwa-192.svg"))||!existsSync(file("pwa-512.svg"))) fail("one or more CSS, icon or PWA assets are missing");
if (existsSync(file("offline.html")) && /<style/i.test(readFileSync(file("offline.html"),"utf8"))) fail("offline page contains inline CSS blocked by CSP");
if (!/href=["']\/site\.css["']/i.test(html)||!/<script\b[^>]*src=["']\/app\.js["']/i.test(html)) fail("external CSS or app.js is not linked");
if (/<script\b(?![^>]*\bsrc=)(?![^>]*type=["']application\/ld\+json["'])[^>]*>/i.test(html)) fail("executable inline script is disallowed by CSP");
const headersPath=file("_headers");
if (!existsSync(headersPath)) fail("Cloudflare _headers missing");
else { const headers=readFileSync(headersPath,"utf8"); for(const name of ["X-Content-Type-Options","Referrer-Policy","X-Frame-Options","Permissions-Policy","Content-Security-Policy"]) if(!headers.includes(name+":")) fail(`security header missing: ${name}`); const csp=headers.match(/Content-Security-Policy:\s*([^\n]+)/i)?.[1]??""; if(!csp.includes("default-src 'self'")||!csp.includes("object-src 'none'")||!csp.includes("frame-ancestors 'none'")||/unsafe-inline|unsafe-eval/.test(csp)) fail("strict CSP directives are invalid"); }
if (!existsSync(file("app.js"))) fail("app.js missing");
if (process.exitCode) console.error("[site-check] Site integrity checks failed.");
else console.log("[site-check] Passed: generic metadata, canonical, JSON-LD, landmarks, links, sitemap, robots, 404, manifest, offline fallback, CSP and external assets.");