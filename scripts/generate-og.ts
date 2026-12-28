// Renders the icon set and Open Graph image from static/logo.svg (the zip-tie
// butterfly, same artwork as the GitHub avatar):
//   favicon.svg, favicon.ico, icon.svg, apple-touch-icon.png, icon-192.png,
//   icon-512.png, og-image.svg, og-image.png
// Run locally (`mise run og`) after changing the logo and commit the output;
// the build never re-renders them, so CI needs no fonts.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { Resvg } from '@resvg/resvg-js';

const dir = join(import.meta.dirname, '..', 'static');
const logo = readFileSync(join(dir, 'logo.svg'), 'utf8');

const viewBox = /viewBox="([^"]+)"/.exec(logo)?.[1];
const inner = /<svg[^>]*>([\s\S]*)<\/svg>/.exec(logo)?.[1];
if (!viewBox || !inner) throw new Error('static/logo.svg: cannot parse');

/** The logo as a nested <svg>, so composed files stay self-contained. */
const placeLogo = (x: number, y: number, size: number): string =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${viewBox}">${inner}</svg>`;

const BG = '#f7f6f3';
const INK = '#141413';
const BLUE = '#0057B7';
const YELLOW = '#FFD700';
const MUTED = '#6e6d68';

// Opaque square for app icons (iOS and Android ignore transparency).
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${BG}"/>
  ${placeLogo(56, 56, 400)}
</svg>
`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <text x="80" y="120" font-family="Noto Sans" font-weight="700" font-size="34" fill="${INK}" letter-spacing="-0.5">ZipTie Soft</text>
  <text x="80" y="330" font-family="Noto Sans" font-weight="700" font-size="84" fill="${INK}" letter-spacing="-3">Software that</text>
  <text x="80" y="428" font-family="Noto Sans" font-weight="700" font-size="84" fill="${BLUE}" letter-spacing="-3">holds together.</text>
  <text x="80" y="540" font-family="Noto Sans Mono" font-size="26" fill="${MUTED}">Backend · Web apps · Developer tooling · DevOps · AI</text>
  ${placeLogo(800, 150, 360)}
  <rect x="0" y="612" width="1200" height="9" fill="${BLUE}"/>
  <rect x="0" y="621" width="1200" height="9" fill="${YELLOW}"/>
</svg>
`;

const render = (svg: string, width: number): Buffer =>
  new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true, defaultFontFamily: 'Noto Sans' },
  })
    .render()
    .asPng();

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

copyFileSync(join(dir, 'logo.svg'), join(dir, 'favicon.svg'));
writeFileSync(join(dir, 'icon.svg'), iconSvg);
writeFileSync(join(dir, 'og-image.svg'), ogSvg);
writeFileSync(join(dir, 'og-image.png'), render(ogSvg, 1200));
writeFileSync(join(dir, 'apple-touch-icon.png'), render(iconSvg, 180));
writeFileSync(join(dir, 'icon-192.png'), render(iconSvg, 192));
writeFileSync(join(dir, 'icon-512.png'), render(iconSvg, 512));
writeFileSync(join(dir, 'favicon.ico'), toIco(render(logo, 32), 32));
console.log('static images regenerated');
