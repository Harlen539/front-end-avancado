import { spawnSync } from "node:child_process";

const [major, minor] = process.versions.node.split(".").map(Number);
const supportsSystemCa = major > 22 || (major === 22 && minor >= 15) || (major === 20 && minor >= 18) || major === 21;
const args = [];
if (supportsSystemCa) args.push("--use-system-ca");
args.push("node_modules/next/dist/bin/next", ...process.argv.slice(2));

const result = spawnSync(process.execPath, args, { stdio: "inherit", env: process.env });
process.exit(result.status ?? 1);
