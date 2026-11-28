// WorldLedger v2 — dossier builder. Reads app/ + screenshots/ from the repo
// root and writes dossier.json to MAKEFUN_OUTPUT_DIR (or repo/output).
// No network, no build step; the grader mounts the repo read-only, so the
// output directory is always taken from the environment when it is set.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(root, "output");

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 3, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const dossier = buildDossier(root, caps);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "dossier.json");
writeFileSync(outPath, dossier);

// Read-back self-check: what we wrote is exactly what the library produced,
// it parses as the dossier schema, and the dossier actually carries the site:
// the cover screenshot first, every app source file named, and the Load block
// with its totals line.
const back = readFileSync(outPath);
if (!back.equals(dossier)) {
  throw new Error("dossier read-back mismatch");
}
const parsed = JSON.parse(back.toString("utf8"));
if (parsed.schema !== "makefun/dossier/v1") {
  throw new Error("dossier schema mismatch: " + String(parsed.schema));
}
if (typeof parsed.text !== "string" || !parsed.text.startsWith("## Load")) {
  throw new Error("dossier text does not open with the Load block");
}
if (!parsed.text.includes("Totals:")) {
  throw new Error("dossier text has no Totals line");
}
const shots = readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
if (shots.length < 1 || shots.length > caps.screenshots.max) {
  throw new Error("screenshot count out of caps: " + shots.length);
}
if (!Array.isArray(parsed.images) || parsed.images.length !== shots.length) {
  throw new Error("dossier image list does not match screenshots/ (" + shots.length + ")");
}
if (parsed.cover !== 0) {
  throw new Error("dossier cover is not the first screenshot by name");
}
for (const name of ["app/index.html", "app/data.js", "app/main.js", "app/style.css"]) {
  if (!parsed.text.includes("### " + name)) {
    throw new Error("dossier text omits source file: " + name);
  }
}
if (parsed.text.includes("http://") || parsed.text.includes("https://")) {
  throw new Error("dossier text names a remote URL — the site must be self-contained");
}
console.log("dossier bytes:", back.length);
console.log("dossier sha256:", createHash("sha256").update(back).digest("hex"));
console.log("screenshots:", shots.join(", "));
console.log("wrote:", outPath);
