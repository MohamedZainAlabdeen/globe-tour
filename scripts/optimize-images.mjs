import { readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMAGES_DIR = "src/assets/images";
const SOURCE_DIR = "src";
const MAX_WIDTH = 1600;
const QUALITY = 80;
const CLEAN = process.argv.includes("--clean");

const isRaster = (file) => /\.(jpe?g|png)$/i.test(file);
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    }),
  );
  return nested.flat();
}

/** Returns true when the WebP is smaller and was written. */
async function convert(file) {
  const output = file.replace(/\.(jpe?g|png)$/i, ".webp");
  const buffer = await sharp(file)
    .rotate() // applies EXIF orientation from phone photos
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toBuffer();

  const { size } = await stat(file);
  const name = path.basename(file);

  if (buffer.length >= size) {
    console.log(`${name}: kept original (webp is not smaller)`);
    return false;
  }

  await writeFile(output, buffer);
  console.log(`${name}: ${kb(size)} -> ${kb(buffer.length)}`);
  return true;
}

async function rewriteReferences(converted) {
  const sources = (await walk(SOURCE_DIR)).filter((file) =>
    /\.(ts|tsx|css)$/.test(file),
  );

  for (const file of sources) {
    const original = await readFile(file, "utf8");
    let content = original;

    for (const image of converted) {
      const name = path.basename(image);
      // The leading slash avoids touching longer names like "site-logo.png"
      content = content.replaceAll(
        `/${name}`,
        `/${name.replace(/\.[^.]+$/, ".webp")}`,
      );
    }

    if (content !== original) await writeFile(file, content);
  }
}

const files = (await walk(IMAGES_DIR)).filter(isRaster);

const stems = files.map((file) => file.replace(/\.[^.]+$/, ""));
const clash = stems.find((stem, index) => stems.indexOf(stem) !== index);
if (clash) {
  console.error(`Name clash: several sources map to ${clash}.webp`);
  process.exit(1);
}

if (files.length === 0) {
  console.log("Nothing to convert.");
  process.exit(0);
}

const converted = [];
for (const file of files) {
  if (await convert(file)) converted.push(file);
}

if (CLEAN) {
  await rewriteReferences(converted);
  await Promise.all(converted.map((file) => rm(file)));
  console.log(`Updated imports and removed ${converted.length} originals.`);
} else {
  console.log("Run with --clean to update imports and remove the originals.");
}
