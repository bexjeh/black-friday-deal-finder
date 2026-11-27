// Bargain Beacon entry for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The site lives in app/ beside this file: plain static files, no build
// step. This program hands it in: it copies app/ and screenshots/ into
// the output directory and writes dossier.json there with the vendored
// make.fun library, which is what the scorer compares byte for byte.
// Leave vendor/makefun-frontend.ts untouched.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside this machine the grader sets MAKEFUN_OUTPUT_DIR to /output;
// the fallback below keeps that same default.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(root, "app"), join(outputDir, "app"), { recursive: true });

const shotsDir = join(outputDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), shotsDir, { recursive: true });
}

// Caps mirror the scorer's: at most 4 screenshots of 256 KiB each,
// app/ at most 993 files and 16 MiB, dossier text at most 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
