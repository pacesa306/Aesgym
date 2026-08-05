#!/usr/bin/env node
/**
 * Converts all JPG/PNG images in artifacts/gym-website/public to WebP.
 * Keeps originals as fallback during transition, then removes them.
 * Quality: 85 for sucursales/promos (photos), 88 for products.
 */
import sharp from 'sharp';
import { readdirSync, statSync, unlinkSync, existsSync } from 'fs';
import { join, extname, basename, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'artifacts', 'gym-website', 'public');

function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  return entries.flatMap(e =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  );
}

const files = walk(PUBLIC).filter(f => /\.(jpg|jpeg|png)$/i.test(f));
console.log(`Found ${files.length} images to convert`);

let converted = 0, skipped = 0, saved = 0;

for (const src of files) {
  const ext = extname(src);
  const dest = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');

  if (existsSync(dest)) {
    // Already converted — just remove the original
    const origSize = statSync(src).size;
    unlinkSync(src);
    saved += origSize;
    skipped++;
    continue;
  }

  try {
    const origSize = statSync(src).size;
    const isPNG = /\.png$/i.test(src);
    
    await sharp(src)
      .webp({ quality: 85, effort: 4 })
      .toFile(dest);

    const newSize = statSync(dest).size;
    const reduction = Math.round((1 - newSize / origSize) * 100);
    console.log(`  ✓ ${basename(src)} → ${basename(dest)} (-${reduction}%)`);
    saved += origSize - newSize;
    unlinkSync(src);
    converted++;
  } catch (err) {
    console.error(`  ✗ ${basename(src)}: ${err.message}`);
  }
}

const savedMB = (saved / 1024 / 1024).toFixed(1);
console.log(`\nDone: ${converted} converted, ${skipped} already done. Saved ≈ ${savedMB} MB`);
