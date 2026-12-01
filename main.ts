// Cutest Cat Picture Showdown — entry program.
//
// The whole entry is one photograph: a tiny orange kitten caught mid-yawn,
// curled inside an oversized knitted beanie with one paw draped over the rim,
// lit by soft golden window light. The picture's bytes travel inside
// image-data.ts as base64, so running this file is all it takes to produce
// the entry — nothing to fetch, nothing else to read.
//
// Behaviour:
//   * The output directory is process.env.OUTPUT_DIR when set, else /output.
//   * If the directory is missing it is created. If it already exists, only
//     its contents are removed — the directory itself is never deleted,
//     because in the grading sandbox /output is a mount point.
//   * The decoded image is written to <output dir>/entry.png and a single
//     confirmation line is printed.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { IMAGE_BASE64 } from "./image-data.ts";

function prepareOutputDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Clear the contents only; removing the directory itself would fail (and
  // must never be attempted) when it is a mount point.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  prepareOutputDir(outDir);

  const bytes = Buffer.from(IMAGE_BASE64, "base64");
  const target = join(outDir, "entry.png");
  writeFileSync(target, bytes);

  console.log(`entry.png written: ${bytes.length} bytes -> ${target}`);
}

main();
