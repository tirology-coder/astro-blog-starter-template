import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const port = 8787;
const origin = `http://127.0.0.1:${port}`;
const child = spawn("npx", ["cf", "dev", "--host", "127.0.0.1", "--port", String(port)], {
  stdio: ["ignore", "pipe", "pipe"],
  detached: process.platform !== "win32",
});

let output = "";
child.stdout.on("data", (chunk) => { output += chunk.toString(); });
child.stderr.on("data", (chunk) => { output += chunk.toString(); });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`cf dev exited early (code ${child.exitCode}):\n${output}`);
    }
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(3000) });
      if (response.status === 200) return;
    } catch {
      // The local Cloudflare Worker is still starting.
    }
    await delay(500);
  }
  throw new Error(`cf dev did not become ready in 60 seconds:\n${output}`);
}

try {
  await waitForServer();
  const home = await fetch(origin, { signal: AbortSignal.timeout(5000) });
  assert.equal(home.status, 200, "home page must return HTTP 200");
  const requiredHeaders = {
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "DENY",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
  };
  for (const [name, value] of Object.entries(requiredHeaders)) {
    assert.equal(home.headers.get(name), value, `home response must set ${name}`);
  }
  assert.match(home.headers.get("content-security-policy") ?? "", /default-src 'self'/, "home response must enforce same-origin CSP");

  const homeHtml = await home.text();
  assert.doesNotMatch(homeHtml, /<style\b/i, "home page must not contain inline styles blocked by CSP");

  const app = await fetch(`${origin}/app.js`, { signal: AbortSignal.timeout(5000) });
  assert.equal(app.status, 200, "external app.js must be served");
  assert.match(await app.text(), /data-copy-request/, "app.js must contain the request-copy handler");

  const missing = await fetch(`${origin}/route-that-does-not-exist`, { signal: AbortSignal.timeout(5000) });
  assert.equal(missing.status, 404, "unknown routes must return HTTP 404");
  const missingHtml = await missing.text();
  assert.match(missingHtml, /Такой страницы нет/, "404 response must use the Russian page");
  assert.doesNotMatch(missingHtml, /<style\b/i, "404 page must not contain inline styles blocked by CSP");
  for (const [name, value] of Object.entries(requiredHeaders)) {
    assert.equal(missing.headers.get(name), value, `404 response must set ${name}`);
  }
  assert.match(missing.headers.get("content-security-policy") ?? "", /default-src 'self'/, "404 response must enforce same-origin CSP");

  console.log("[worker-smoke] Passed: Cloudflare Worker home 200, security headers, external CSS/JS, custom 404 and 404 security headers.");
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
