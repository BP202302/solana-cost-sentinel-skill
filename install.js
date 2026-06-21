#!/usr/bin/env node
import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const targetArgIndex = process.argv.indexOf("--target");
const targetBase = targetArgIndex >= 0 ? process.argv[targetArgIndex + 1] : "./skills";

if (!targetBase) {
  console.error("Usage: node install.js --target ./skills");
  process.exit(1);
}

const destination = resolve(process.cwd(), targetBase, "solana-cost-sentinel");
mkdirSync(destination, { recursive: true });

for (const folder of ["skill", "commands", "agents", "rules"]) {
  const source = join(root, folder);
  const dest = join(destination, folder);
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  cpSync(source, dest, { recursive: true });
}

cpSync(join(root, "README.md"), join(destination, "README.md"));
cpSync(join(root, "LICENSE"), join(destination, "LICENSE"));

console.log(`Installed Solana Cost Sentinel skill to ${destination}`);
