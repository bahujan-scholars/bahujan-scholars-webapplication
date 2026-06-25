/**
 * Post-build WebP conversion script.
 * Reads every .png / .jpg / .jpeg in dist/assets/,
 * produces a sibling .webp at quality 80, and reports savings.
 *
 * Run:  node scripts/convert-to-webp.mjs
 * Or automatically via the "build" script in package.json.
 */

import { readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

const ASSETS_DIR = new URL('../dist/assets', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
const QUALITY = 80;
const TARGET_EXTS = new Set(['.png', '.jpg', '.jpeg']);

async function convertAll() {
  let files;
  try {
    files = await readdir(ASSETS_DIR);
  } catch {
    console.error(`[webp] dist/assets not found — run "npm run build" first.`);
    process.exit(1);
  }

  const images = files.filter(f => TARGET_EXTS.has(extname(f).toLowerCase()));

  if (images.length === 0) {
    console.log('[webp] No PNG/JPG files found in dist/assets/.');
    return;
  }

  let totalBefore = 0, totalAfter = 0;

  for (const file of images) {
    const srcPath  = join(ASSETS_DIR, file);
    const destPath = join(ASSETS_DIR, basename(file, extname(file)) + '.webp');

    const { size: before } = await stat(srcPath);
    const webpBuffer = await sharp(srcPath).webp({ quality: QUALITY }).toBuffer();
    await writeFile(destPath, webpBuffer);
    const after = webpBuffer.byteLength;

    totalBefore += before;
    totalAfter  += after;

    const saving = (((before - after) / before) * 100).toFixed(1);
    console.log(`[webp] ${file.padEnd(55)} ${(before/1024).toFixed(0).padStart(5)} kB → ${(after/1024).toFixed(0).padStart(5)} kB  (${saving}% saved)`);
  }

  const totalSaving = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1);
  console.log(`\n[webp] Total: ${(totalBefore/1024).toFixed(0)} kB → ${(totalAfter/1024).toFixed(0)} kB  (${totalSaving}% saved across ${images.length} files)`);
}

convertAll();
