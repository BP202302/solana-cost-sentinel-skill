import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const required = [
  "README.md",
  "LICENSE",
  "install.js",
  "skill/SKILL.md",
  "skill/references/preflight.md",
  "skill/references/fee-rent-model.md",
  "skill/references/account-locks.md",
  "skill/references/optimization-playbook.md",
  "commands/tx-cost-review.md",
  "agents/fee-analyst.md",
  "rules/cost-sentinel-rules.md",
  "examples/sample-review.md"
];

const missing = required.filter((file) => !existsSync(join(root, file)));
if (missing.length) {
  console.error(`Missing files:\n${missing.join("\n")}`);
  process.exit(1);
}

const skill = readFileSync(join(root, "skill/SKILL.md"), "utf8");
for (const ref of [
  "references/preflight.md",
  "references/fee-rent-model.md",
  "references/account-locks.md",
  "references/optimization-playbook.md"
]) {
  if (!skill.includes(ref)) {
    console.error(`SKILL.md does not route to ${ref}`);
    process.exit(1);
  }
}

const readme = readFileSync(join(root, "README.md"), "utf8");
for (const phrase of ["Problem", "Install", "Usage", "Validation", "License"]) {
  if (!readme.includes(`## ${phrase}`)) {
    console.error(`README missing section: ${phrase}`);
    process.exit(1);
  }
}

const license = readFileSync(join(root, "LICENSE"), "utf8");
if (!license.includes("MIT License")) {
  console.error("LICENSE is not MIT.");
  process.exit(1);
}

console.log("Solana Cost Sentinel skill validation passed.");
