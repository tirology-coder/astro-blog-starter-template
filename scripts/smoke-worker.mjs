import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { relative, resolve, sep } from "node:path";

const port = 8787;
const origin = "http://127.0.0.1:" + port;
const assetsDir = resolve(".cloudflare/output/v1/workers/default/assets");
const configSource = readFileSync("src/config/site.ts", "utf8");
const blogEnabled = /blog:\s*\{\s*enabled:\s*true/.test(configSource);
const demoMode = /status:\s*["']demo["']/.test(configSource);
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
const delay = (ms) => new Promise((resolveDelay) => setTimeout(resolveDelay, ms));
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

  const generatedPages = walk(assetsDir).filter((path) =>
    path.endsWith(".html") && !["404.html", "offline.html"].includes(relative(assetsDir, path))
  );
  assert.ok(generatedPages.some((path) => relative(assetsDir, path) === "index.html"), "homepage must be generated");

  for (const file of generatedPages) {
    const relativePath = relative(assetsDir, file).split(sep).join("/");
    const path = relativePath === "index.html"
      ? "/"
      : relativePath.endsWith("/index.html")
        ? "/" + relativePath.slice(0, -10)
        : "/" + relativePath;
    const page = await request(path);
    assert.equal(page.status, 200, path + " must return HTTP 200");
    assert.match(await page.text(), /<h1\b/, path + " must render a main heading");
  }

  const home = await request("/");
  const homeHtml = await home.text();
  assert.match(homeHtml, /property="og:image"/, "homepage must expose social preview metadata");
  assert.match(homeHtml, /name="twitter:card"/, "homepage must expose Twitter card metadata");
  assert.match(homeHtml, demoMode ? /noindex, nofollow/ : /index, follow/, "homepage robots policy must match site status");
  assert.match(homeHtml, /data-share-button/, "homepage must expose a working share control");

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
  assert.ok(manifestData.icons?.some((icon) => icon.src === "/pwa-192.png" && icon.sizes === "192x192" && icon.type === "image/png"), "manifest must declare the 192px PNG icon");
  assert.ok(manifestData.icons?.some((icon) => icon.src === "/pwa-512.png" && icon.sizes === "512x512" && icon.type === "image/png"), "manifest must declare the 512px PNG icon");

  const serviceWorker = await request("/sw.js");
  assert.equal(serviceWorker.status, 200, "service worker must return HTTP 200");
  const serviceWorkerSource = await serviceWorker.text();
  assert.match(serviceWorkerSource, /PAGE_CACHE_NAME/, "service worker must include runtime page cache");
  assert.match(serviceWorkerSource, /MAX_CACHED_PAGES/, "runtime page cache must be bounded");
  assert.ok(serviceWorkerSource.includes("text\\/html"), "runtime page cache must accept HTML only");

  const offline = await request("/offline.html");
  assert.equal(offline.status, 200, "generated offline fallback must return HTTP 200");
  assert.match(await offline.text(), /OFFLINE MODE/, "offline fallback must be generated");

  for (const iconPath of ["/favicon.svg", "/pwa-192.svg", "/pwa-512.svg", "/og-image.svg"]) {
    const icon = await request(iconPath);
    assert.equal(icon.status, 200, iconPath + " must be served");
    assert.match(await icon.text(), /<svg/, iconPath + " must return SVG");
  }

  for (const [iconPath, expectedSize] of [["/pwa-192.png", 192], ["/pwa-512.png", 512], ["/apple-touch-icon.png", 180]]) {
    const icon = await request(iconPath);
    assert.equal(icon.status, 200, iconPath + " must be served");
    assert.equal((icon.headers.get("content-type") || "").split(";")[0], "image/png", iconPath + " must use image/png");
    const bytes = Buffer.from(await icon.arrayBuffer());
    assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], iconPath + " must be a PNG file");
    assert.equal(bytes.readUInt32BE(16), expectedSize, iconPath + " width must be " + expectedSize);
    assert.equal(bytes.readUInt32BE(20), expectedSize, iconPath + " height must be " + expectedSize);
  }

  if (blogEnabled) {
    const rss = await request("/rss.xml");
    assert.equal(rss.status, 200, "RSS feed must return HTTP 200");
    assert.match(rss.headers.get("content-type") || "", /application\/rss\+xml/, "RSS feed must use its XML content type");
    assert.match(await rss.text(), /<rss\b/, "RSS feed must return RSS XML");
  } else {
    assert.equal((await request("/blog/")).status, 404, "disabled blog route must not be served");
    assert.equal((await request("/rss.xml")).status, 404, "RSS route must not be served when blog is disabled");
  }

  const sitemap = await request("/sitemap-index.xml");
  if (demoMode) {
    assert.ok([200, 404].includes(sitemap.status), "demo sitemap must be absent or empty");
    if (sitemap.status === 200) assert.doesNotMatch(await sitemap.text(), /<loc>/i, "demo sitemap must not contain indexable URLs");
  } else {
    assert.equal(sitemap.status, 200, "production sitemap index must return HTTP 200");
    assert.match(await sitemap.text(), /<loc>/i, "production sitemap must contain indexable URLs");
  }

  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200, "generated robots.txt must return HTTP 200");
  const robotsText = await robots.text();
  if (demoMode) assert.doesNotMatch(robotsText, /^Sitemap:/im, "demo robots.txt must not advertise a sitemap");
  else assert.match(robotsText, /^Sitemap:/im, "production robots.txt must declare sitemap");

  if (blogEnabled) {
    const draft = await request("/blog/example-article/");
    assert.equal(draft.status, 404, "draft articles must not receive public routes");
  }

  const missing = await request("/route-that-does-not-exist");
  assert.equal(missing.status, 404, "unknown routes must return HTTP 404");
  assert.match(await missing.text(), /<h1\b/, "404 response must contain a main heading");

  console.log("[worker-smoke] Passed: " + generatedPages.length + " generated pages, blog " + (blogEnabled ? "enabled" : "disabled") + ", RSS, sitemap, robots, social preview, native share, PWA assets and custom 404.");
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
    new Promise((resolveExit) => child.once("exit", resolveExit)),
    delay(5000),
  ]);
  if (child.pid && process.platform !== "win32") {
    try { process.kill(-child.pid, "SIGKILL"); } catch { /* process group already exited */ }
  }
}
