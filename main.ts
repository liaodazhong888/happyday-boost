// Entry program for the boost-x bounty.
// The entry itself is the four X posts; this program only hands POSTS.json
// to the grader by placing a copy in the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const payload = readFileSync(join(sourceDir, "POSTS.json"));
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "POSTS.json");
writeFileSync(target, payload);
console.log(`copied POSTS.json (${payload.length} bytes) to ${target}`);
