import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Build the [APP] in TypeScript: [FEATURES]. " +
  "Rules: strict mode on, no any, no @ts-ignore, no unchecked casts; handle every error " +
  "explicitly and show it to the user; write tests for each feature with npm test. " +
  "Before you finish, run npm run build, npx tsc --noEmit, npm run lint and npm test, " +
  "fix every failure, and paste the passing output of all four commands. " +
  "Do not call the app shipped until all four pass. " +
  "Replace the bracketed parts for each project.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
