import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const port = 8787;
const origin = "http://127.0.0.1:" + port;
const assetsDir = resolve(".cloudflare/output/v1/workers/default/assets");
const configSource = readFileSync("src/config/site.ts", "utf8");
const blogEnabled = /\\bblog:\\s*\\{[\\s\\S]*?\\benabled:\\s*true/.test(configSource);
const walk = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const path = resolve(directory, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const child = spawn("npx", ["astro", "preview", "--host", "127.0.0.1", "--port", String(port)], {
  stdio: ["ignore", "pipe", "pipe"],
  detached: process.platform !== "win32",
});

let output = "";
child.stdout.on("data", (chunk) => { output += chunk.toString(); });
child.stderr.on("data", (chunk) => { output += chunk.toString(); });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const request = (path) => fetch(origin + path, { signal: AbortSignal.timeout(5000) });

async function waitForServer() {
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error("astro preview exited early (code " + child.exitCode + "):\n" + output);
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(3000) });
      if (response.status === 200) return;
    } catch {
      // The local Cloudflare Worker is still starting.
    }
    await delay(500);
  }
  throw new Error("astro preview did not become ready in 60 seconds:\n" + output);
}

try {
  await waitForServer();

  const home = await request("/");
  assert.equal(home.status, 200, "home page must return HTTP 200");
  const homeHtml = await home.text();
  assert.match(homeHtml, /<h1\b/, "home page must render a main heading");
  assert.match(homeHtml, /property="og:image"/, "home page must expose social preview metadata");
  assert.match(homeHtml, /name="twitter:card"/, "home page must expose Twitter card metadata");
  assert.match(homeHtml, /noindex, nofollow/, "demo homepage must not be indexed");
  assert.match(homeHtml, /data-share-button/, "home page must expose a working share control");

  for (const path of ["/services/", "/about/", "/contact/", "/blog/"]) {
    const page = await request(path);
    assert.equal(page.status, 200, path + " must return HTTP 200");
    assert.match(await page.text(), /<h1\b/, path + " must render a main heading");
  }

  const app = await request("/app.js");
  assert.equal(app.status, 200, "external app.js must be served");
  const appJs = await app.text();
  assert.match(appJs, /serviceWorker\.register/, "app.js must register the service worker");
  assert.match(appJs, /navigator\.share/, "app.js must support native sharing");
  assert.match(appJs, /clipboard\.writeText/, "app.js must support copying a link");

  const manifest = await request("/manifest.webmanifest");
  assert.equal(manifest.status, 200, "generated PWA manifest must return HTTP 200");
  const manifestData = await manifest.json();
  assert.ok(manifestData.name && manifestData.short_name, "manifest must use configured site identity");

  const offline = await request("/offline.html");
  assert.equal(offline.status, 200, "generated offline fallback must return HTTP 200");
  assert.match(await offline.text(), /OFFLINE MODE/, "offline fallback must be generated");

  for (const iconPath of ["/favicon.svg", "/pwa-192.svg", "/pwa-512.svg", "/og-image.svg"]) {
    const icon = await request(iconPath);
    assert.equal(icon.status, 200, iconPath + " must be served");
    assert.match(await icon.text(), /<svg/, iconPath + " must return SVG");
  }

  const rss = await request("/rss.xml");
  assert.equal(rss.status, 200, "RSS feed must return HTTP 200");
  assert.match(rss.headers.get("content-type") || "", /application\/rss\+xml/, "RSS feed must use its XML content type");
  assert.match(await rss.text(), /<rss\b/, "RSS feed must return RSS XML");

  const sitemap = await request("/sitemap-index.xml");
  assert.equal(sitemap.status, 200, "sitemap index must return HTTP 200");

  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200, "generated robots.txt must return HTTP 200");
  assert.match(await robots.text(), /Sitemap:/, "robots.txt must declare sitemap");

  const draft = await request("/blog/example-article/");
  assert.equal(draft.status, 404, "draft articles must not receive public routes");

  const missing = await request("/route-that-does-not-exist");
  assert.equal(missing.status, 404, "unknown routes must return HTTP 404");
  assert.match(await missing.text(), /<h1\b/, "404 response must contain a main heading");

  console.log("[worker-smoke] Passed: " + generatedPages.length + " generated pages, blog " + (blogEnabled ? "enabled" : "disabled") + ", sitemap, robots, social preview, native share, PWA assets, draft exclusion and custom 404.");
} catch (error) {
  console.error("[worker-smoke] Failed:", error);
  process.exitCode = 1;
} finally {
  if (child.pid && process.platform !== "win32") {
    try { process.kill(-child.pid, "SIGTERM"); } catch { /* process group may already be gone */ }
  } else {
    child.kill("SIGTERM");
  }
  await Promise.race([
    new Promise((resolve) => child.once("exit", resolve)),
    delay(5000),
  ]);
  if (child.pid && process.platform !== "win32") {
    try { process.kill(-child.pid, "SIGKILL"); } catch { /* process group already exited */ }
  }
}
