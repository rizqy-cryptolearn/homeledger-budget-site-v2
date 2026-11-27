// HomeLedger entry point (Node 22, standard library only).
//
// The site itself is the app/ folder next to this file: plain static
// files a browser opens at app/index.html — ES modules and CSS, no build
// step — and nothing it runs, styles or shows loads over the network.
// This program hands the site in: it copies app/ and screenshots/ into
// the output directory and writes dossier.json, the summary the judge
// reads, using the vendored make.fun library. Leave the vendor file
// alone: the scorer requires dossier.json to be byte for byte what its
// own copy writes.
//
// Run it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run looks like:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dossierOptions = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

copyTree(join(root, 'app'), join(outDir, 'app'));
const shotsDir = join(root, 'screenshots');
if (existsSync(shotsDir)) copyTree(shotsDir, join(outDir, 'screenshots'));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, dossierOptions));
