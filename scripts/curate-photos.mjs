#!/usr/bin/env node
/**
 * KOPI LOKA Fast Photo Curation & Contact-Sheet Script
 *
 * Usage:
 *   1. In Chrome DevTools on KOPI LOKA Google Maps Photos tab, export full untruncated URLs:
 *      copy([...new Set([...document.querySelectorAll('img')].map(i => i.src).filter(s => s.includes('googleusercontent.com/gps-cs-s') || s.includes('grass-cs')).map(s => s.replace(/=[^=]+$/, '=s1600')))].join('\n'))
 *   2. Save them into `.references/foto-urls.txt` (one full URL per line).
 *   3. Run: `node scripts/curate-photos.mjs`
 *
 * Outputs:
 *   - Downloads high-res non-avatar photos into `public/images/kopi-loka/curated/`
 *   - Writes `public/images/kopi-loka/curated-manifest.json` ranked by resolution & orientation
 *   - Generates `.references/contact-sheet.html` for instant visual selection
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const INPUT_FILE = path.resolve('.references/foto-urls.txt');
const FALLBACK_MD = path.resolve('.references/foto.md');
const OUT_DIR = path.resolve('public/images/kopi-loka/curated');
const MANIFEST_PATH = path.resolve('public/images/kopi-loka/curated-manifest.json');
const CONTACT_SHEET_PATH = path.resolve('.references/contact-sheet.html');

const MIN_WIDTH = 1000;
const MIN_BYTES = 75_000;
const CONCURRENCY = 6;

function parseImageDimensions(buffer) {
  // PNG signature
  if (buffer.length > 24 && buffer[0] === 0x89 && buffer[1] === 0x50) {
    return {
      format: 'png',
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    };
  }
  // JPEG SOF marker scan
  if (buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length - 9) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      const isSof =
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf);
      if (isSof) {
        return {
          format: 'jpg',
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7),
        };
      }
      const len = buffer.readUInt16BE(offset + 2);
      if (len < 2) break;
      offset += 2 + len;
    }
  }
  return null;
}

function classifyOrientation(width, height) {
  const ratio = width / height;
  if (ratio >= 1.25) return 'hero-landscape';
  if (ratio <= 0.85) return 'editorial-portrait';
  return 'square-or-4-3';
}

async function extractUrls() {
  let raw = '';
  try {
    raw = await fs.readFile(INPUT_FILE, 'utf8');
  } catch {
    try {
      raw = await fs.readFile(FALLBACK_MD, 'utf8');
    } catch {
      return { urls: [], truncatedCount: 0 };
    }
  }

  const cleaned = raw.replace(/\\/g, '');
  const matches = cleaned.match(/https:\/\/lh3\.googleusercontent\.com\/[^\s'")|]+/g) ?? [];
  let truncatedCount = 0;
  const validSet = new Set();

  for (const url of matches) {
    if (url.includes('…') || url.includes('...')) {
      truncatedCount += 1;
      continue;
    }
    // Skip Google profile avatars
    if (url.includes('/ogw/') || url.includes('/a-/') || url.includes('/a/')) {
      continue;
    }
    const normalized = url.replace(/=[^=]+$/, '=s1600');
    validSet.add(normalized);
  }

  return { urls: [...validSet], truncatedCount };
}

async function runPool(items, worker, limit) {
  const results = [];
  let index = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await worker(items[current], current);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  const { urls, truncatedCount } = await extractUrls();

  if (urls.length === 0) {
    console.log('No full untruncated Google Maps image URLs found.');
    if (truncatedCount > 0) {
      console.log(
        `Detected ${truncatedCount} truncated URLs containing "..." in .references/foto.md (from console.table).`
      );
      console.log(
        'Export full URLs from Chrome DevTools into .references/foto-urls.txt and re-run: node scripts/curate-photos.mjs'
      );
    }
    return;
  }

  await fs.mkdir(OUT_DIR, { recursive: true });
  console.log(`Probing ${urls.length} candidate URLs (concurrency=${CONCURRENCY})...`);

  const probed = await runPool(
    urls,
    async (url, idx) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          referrerPolicy: 'no-referrer',
        });
        if (!res.ok) return null;
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < MIN_BYTES) return null;
        const dims = parseImageDimensions(buf);
        if (!dims || dims.width < MIN_WIDTH) return null;

        const bucket = classifyOrientation(dims.width, dims.height);
        const filename = `loka-${String(idx + 1).padStart(3, '0')}-${bucket}.${dims.format}`;
        await fs.writeFile(path.join(OUT_DIR, filename), buf);

        return {
          filename,
          publicPath: `/images/kopi-loka/curated/${filename}`,
          width: dims.width,
          height: dims.height,
          bytes: buf.length,
          bucket,
          aspectRatio: Number((dims.width / dims.height).toFixed(2)),
          sourceUrl: url,
        };
      } catch {
        return null;
      }
    },
    CONCURRENCY
  );

  const curated = probed
    .filter(Boolean)
    .sort((a, b) => b.width * b.height - a.width * a.height);

  await fs.writeFile(MANIFEST_PATH, JSON.stringify({ count: curated.length, curated }, null, 2));

  const htmlCards = curated
    .map(
      (item) => `
      <figure style="margin:0;border:1px solid #e4dfd7;border-radius:12px;overflow:hidden;background:#fff">
        <img src="../public${item.publicPath}" alt="${item.filename}" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block" />
        <figcaption style="padding:10px;font:12px/1.4 monospace;color:#171614">
          <strong>${item.filename}</strong><br/>
          ${item.width}x${item.height} (${item.bucket}) • ${Math.round(item.bytes / 1024)} KB
        </figcaption>
      </figure>`
    )
    .join('\n');

  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>KOPI LOKA Curated Contact Sheet</title></head><body style="margin:24px;background:#faf9f6;font-family:system-ui"><h1 style="margin:0 0 16px">KOPI LOKA Curated Photos (${curated.length})</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px">${htmlCards}</div></body></html>`;
  await fs.writeFile(CONTACT_SHEET_PATH, html);

  console.log(`Saved ${curated.length} high-res photos to ${OUT_DIR}`);
  console.log(`Manifest: ${MANIFEST_PATH}`);
  console.log(`Contact sheet: ${CONTACT_SHEET_PATH}`);
}

main();
