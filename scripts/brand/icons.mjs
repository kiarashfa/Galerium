/**
 * Renders every shipped icon from the one vector master,
 * src/assets/brand/galerium-mark.svg, so the whole set stays in sync with it.
 * The social image is made by scripts/brand/brand.ts (npm run brand).
 *
 * Writes:
 *   public/favicon.svg            copy of the master
 *   public/favicon.ico            16 / 32 / 48 embedded
 *   public/apple-touch-icon.png   180x180, solid background, ~10% padding
 *   public/icon-192.png           ~6% padding
 *   public/icon-512.png           ~6% padding
 *   public/icon-maskable-512.png  ~22% padding, for Android's shaped icons
 *
 * Usage: npm run brand:icons   (needs Google Chrome installed)
 */

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { THEME_COLOR } from '../../site.config.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUBLIC = path.join(ROOT, 'public');
const INK = THEME_COLOR;

const markSource = await readFile(
  path.join(ROOT, 'src', 'assets', 'brand', 'galerium-mark.svg'),
  'utf8',
);

/** Embed the master mark as a nested <svg> at a given box, scaled to fit. */
function mark(x, y, size) {
  return markSource
    .replace(/^[\s\S]*?<svg /, '<svg ')
    .replace(/width="32" height="32"/, `x="${x}" y="${y}" width="${size}" height="${size}"`);
}

/** A square icon: solid background (iOS renders transparency as black) + padded mark. */
function iconPage(size, paddingRatio) {
  const pad = Math.round(size * paddingRatio);
  const inner = size - pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="${size}" height="${size}" fill="${INK}"/>
    ${mark(pad, pad, inner)}
  </svg>`;
}

/** ICO container with PNG payloads (supported by every current browser and Windows). */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function shotSvg(svg, width, height) {
  await page.setViewportSize({ width, height });
  await page.setContent(`<!doctype html><html><body style="margin:0">${svg}</body></html>`, {
    waitUntil: 'load',
  });
  return page.screenshot({ omitBackground: false });
}

// --- favicon.svg (the master, shipped as-is) -------------------------------
await writeFile(path.join(PUBLIC, 'favicon.svg'), markSource);
console.log('favicon.svg        vector master');

// --- favicon.ico (16 / 32 / 48, rounded tile on transparent) ---------------
const icoImages = [];
for (const size of [16, 32, 48]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<!doctype html><html><body style="margin:0;background:transparent">
       <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
         ${mark(0, 0, size)}
       </svg></body></html>`,
    { waitUntil: 'load' },
  );
  icoImages.push({ size, data: await page.screenshot({ omitBackground: true }) });
}
await writeFile(path.join(PUBLIC, 'favicon.ico'), buildIco(icoImages));
console.log('favicon.ico        16/32/48');

// --- app icons -------------------------------------------------------------
for (const [file, size, pad] of [
  ['apple-touch-icon.png', 180, 0.1],
  ['icon-192.png', 192, 0.06],
  ['icon-512.png', 512, 0.06],
  ['icon-maskable-512.png', 512, 0.22],
]) {
  await writeFile(path.join(PUBLIC, file), await shotSvg(iconPage(size, pad), size, size));
  console.log(`${file.padEnd(19)}${size}x${size}, ${Math.round(pad * 100)}% padding`);
}

await browser.close();
