import { existsSync, renameSync, readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { resolve } from "node:path";

const configSource = readFileSync("src/config/site.ts", "utf8");
const blogEnabled = /blog:\s*\{\s*enabled:\s*true/.test(configSource);
const rssPath = resolve("src/pages/rss.xml.ts");
const disabledRssPath = rssPath + ".disabled";
let rssMoved = false;

const run = () => new Promise((resolveExit, reject) => {
  const child = spawn("cf", ["deploy", ...process.argv.slice(2)], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  child.once("error", reject);
  child.once("exit", (code, signal) => resolveExit(code ?? (signal ? 1 : 0)));
});

try {
  if (!blogEnabled && existsSync(rssPath)) {
    renameSync(rssPath, disabledRssPath);
    rssMoved = true;
  }
  const exitCode = await run();
  process.exitCode = exitCode;
} finally {
  if (rssMoved) renameSync(disabledRssPath, rssPath);
}
