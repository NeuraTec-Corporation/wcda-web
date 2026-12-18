import { spawnSync } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = { ...process.env, WCDA_EXPORT_TARGET: "hostinger" };

function run(args) {
  const result = spawnSync(process.execPath, args, {
    cwd: projectRoot,
    env,
    stdio: "inherit",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["scripts/generate-brand-theme.mjs"]);
run(["node_modules/next/dist/bin/next", "build"]);

const outputRoot = path.join(projectRoot, "out-hostinger");
await rm(path.join(outputRoot, "_not-found.html"), { force: true });
await rm(path.join(outputRoot, "_not-found.txt"), { force: true });
await rm(path.join(outputRoot, "homologacion"), { recursive: true, force: true });
await import("./hostinger-cache.mjs");
