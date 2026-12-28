import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const port = 8787;
const origin = `http://127.0.0.1:${port}`;
const child = spawn("npx", ["wrangler", "dev", "--port", String(port), "--ip", "127.0.0.1", "--local"], {
  stdio: ["ignore", "pipe", "pipe"],
  detached: process.platform !== "win32",
});

let output = "";
child.stdout.on("data", (chunk) => { output += chunk.toString(); });
child.stderr.on("data", (chunk) => { output += chunk.toString(); });

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
  const deadline = Date.now() + 45000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`wrangler dev exited early (code ${child.exitCode}):\n${output}`);
    }
    try {
      const response = await fetch(origin, { signal: AbortSignal.timeout(3000) });
      if (response.status === 200) return;
    } catch {
      // The local Worker is still starting.
    }
    await delay(300);
  }
  throw new Error(`wrangler dev did not become ready in 45 seconds:\n${output}`);
}

try {
  await waitForServer();

  const home = await fetch(origin, { signal: AbortSignal.timeout(5000) });
  assert.equal(home.status, 200, "home page must return HTTP 200");

  const requiredHeaders = [
    "x-content-type-options",
    "referrer-policy",
    "x-frame-options",
    "permissions-policy",
    "content-security-policy",
  ];
  for (const name of requiredHeaders) {
    assert.ok(home.headers.get(name), `home response is missing ${name}`);
  }

  const csp = home.headers.get("content-security-policy") ?? "";
  assert.ok(csp.includes("script-src 'self'"), "CSP must restrict scripts to same-origin");
  assert.ok(!/unsafe-inline|unsafe-eval/.test(csp), "CSP must not allow unsafe-inline or unsafe-eval");

  const app = await fetch(`${origin}/app.js`, { signal: AbortSignal.timeout(5000) });
  assert.equal(app.status, 200, "external app.js must be served");
  assert.match(await app.text(), /data-copy-request/, "app.js must contain the request-copy handler");

  const missing = await fetch(`${origin}/route-that-does-not-exist`, { signal: AbortSignal.timeout(5000) });
  assert.equal(missing.status, 404, "unknown routes must return HTTP 404");
  assert.match(await missing.text(), /Такой страницы нет/, "404 response must use the Russian page");

  for (const name of requiredHeaders) {
    assert.ok(missing.headers.get(name), `404 response is missing ${name}`);
  }

  console.log("[worker-smoke] Passed: home 200, security headers, strict CSP, app.js, custom 404 and 404 headers.");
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
