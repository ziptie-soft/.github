// Renders the raster images in static/ from their SVG sources:
// og-image.png, apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico.
// Run locally (`mise run og`) after editing the SVGs and commit the output;
// the build never re-renders them, so CI needs no fonts.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { Resvg } from '@resvg/resvg-js';

const dir = join(import.meta.dirname, '..', 'static');

const render = (svg: string, width: number): Buffer => {
  const resvg = new Resvg(readFileSync(join(dir, svg)), {
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true, defaultFontFamily: 'Noto Sans' },
  });
  return resvg.render().asPng();
};

/** Wraps one PNG in an ICO container (PNG-in-ICO, supported everywhere since Vista). */
const toIco = (png: Buffer, size: number): Buffer => {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  header.writeUInt8(size, 6); // width
  header.writeUInt8(size, 7); // height
  header.writeUInt8(0, 8); // palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset
  return Buffer.concat([header, png]);
};

writeFileSync(join(dir, 'og-image.png'), render('og-image.svg', 1200));
writeFileSync(join(dir, 'apple-touch-icon.png'), render('icon.svg', 180));
writeFileSync(join(dir, 'icon-192.png'), render('icon.svg', 192));
writeFileSync(join(dir, 'icon-512.png'), render('icon.svg', 512));
writeFileSync(join(dir, 'favicon.ico'), toIco(render('favicon.svg', 32), 32));
console.log('static images regenerated');
