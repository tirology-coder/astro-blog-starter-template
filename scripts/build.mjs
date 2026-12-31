import { spawn } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const configSource = readFileSync("src/config/site.ts", "utf8");
const blogEnabled = /blog:\s*\{\s*enabled:\s*true/.test(configSource);
const cleanOptionalBlog = () => {
  if (blogEnabled) return;
  const assetRoots = [
    resolve(".cloudflare/output/v1/workers/default/assets"),
    resolve("dist"),
  ];
  for (const root of assetRoots) {
    rmSync(resolve(root, "blog"), { recursive: true, force: true });
    rmSync(resolve(root, "rss.xml"), { force: true });
  }
  console.log("[build] Optional blog is disabled; blog routes and RSS output were omitted.");
};

if (process.argv.includes("--clean-only")) {
  cleanOptionalBlog();
  process.exit(0);
}

await import("./generate-icons.mjs");

const child = spawn("npx", ["astro", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

const exitCode = await new Promise((resolveExit, reject) => {
  child.once("error", reject);
  child.once("exit", (code, signal) => resolveExit(code ?? (signal ? 1 : 0)));
});

if (exitCode !== 0) process.exit(exitCode);
cleanOptionalBlog();
