// Cutest Cat Picture Showdown — entry program.
//
// The entry picture ships in this repository as a plain binary file,
// `cat.jpg`, sitting right beside this script. Running the program copies
// that picture into the output directory as `entry.png`, which is the file
// the grader picks up. Nothing is generated, downloaded or transformed:
// the bytes on disk are the bytes that get judged.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the folder this script lives in, so `cat.jpg` is found relative
// to the program itself rather than the caller's working directory.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "cat.jpg");

// The grader sets OUTPUT_DIR; fall back to the conventional /output.
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Prepare the output directory. If it does not exist yet, create it. If it
// already exists it may be a mount point, so never remove the directory
// itself — only clear the entries inside it, leaving the dir in place.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
} else {
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
}

// Copy the picture across, byte for byte — but first make sure the source
// really is an image. Accept a JPEG (FF D8 FF) or a PNG (89 50 4E 47)
// signature; anything else means the shipped file is corrupt or swapped,
// so fail loudly instead of handing the grader a bogus entry.
const picture = readFileSync(sourcePath);
const isJpeg = picture[0] === 0xff && picture[1] === 0xd8 && picture[2] === 0xff;
const isPng =
  picture[0] === 0x89 && picture[1] === 0x50 && picture[2] === 0x4e && picture[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error(`cat.jpg is not a JPEG or PNG image (first bytes: ${picture.subarray(0, 4).toString("hex")})`);
}

const targetPath = join(outDir, "entry.png");
writeFileSync(targetPath, picture);

console.log(`entry.png written: ${picture.length} bytes -> ${targetPath}`);
