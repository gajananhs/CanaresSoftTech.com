/**
 * Regenerates public/og-image.png (1200×630) and the PNG app icons from HTML templates.
 *
 * Usage:  node scripts/generate-brand-images.cjs
 * Requires Playwright with Chromium (not a project dependency: `npm i -D playwright` if needed).
 *
 * The artwork uses the typographic placeholder wordmark. When the official CANARES logo is
 * supplied, update the templates below (or replace the PNGs directly) and re-run.
 */
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const pub = path.join(root, 'public');

function fontUrl(rel) {
  return 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'node_modules', rel)).toString('base64');
}

const fonts = `
@font-face{font-family:Archivo;src:url(${fontUrl('@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%;}
@font-face{font-family:Plex;src:url(${fontUrl('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')}) format('woff2');font-weight:500;}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#070b0f;color:#fff;font-family:Archivo,sans-serif;-webkit-font-smoothing:antialiased}
`;

const stages = ['ENG', 'PLN', 'PRC', 'INV', 'PRD', 'QAS', 'DSP', 'FIN'];

function ring(cx, cy, r) {
  const nodes = stages
    .map((code, i) => {
      const a = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const on = i === 4;
      return `<g><circle cx="${x}" cy="${y}" r="27" fill="${on ? '#f2581b' : '#0c131a'}" stroke="${on ? '#f2581b' : 'rgba(255,255,255,.28)'}" stroke-width="1.5"/>
        <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Plex" font-size="13" letter-spacing="1" fill="${on ? '#070b0f' : '#a9b3bc'}">${code}</text></g>`;
    })
    .join('');
  return `<svg width="${cx * 2}" height="${cy * 2}" viewBox="0 0 ${cx * 2} ${cy * 2}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f2581b" stroke-width="2" stroke-dasharray="${(Math.PI * 2 * r) / 2} ${Math.PI * 2 * r}" transform="rotate(-90 ${cx} ${cy})"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 70}" fill="none" stroke="rgba(255,255,255,.08)" stroke-dasharray="3 6"/>
    <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="44" style="font-stretch:85%" fill="#fff">18</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="Plex" font-size="12" letter-spacing="2" fill="#84919c">MODULES</text>
    ${nodes}
  </svg>`;
}

const og = `<!doctype html><html><head><style>${fonts}
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;background:#070b0f}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(ellipse 80% 90% at 75% 50%,#000,transparent)}
.left{position:absolute;left:72px;top:64px;bottom:64px;width:640px;display:flex;flex-direction:column}
.mark{display:flex;align-items:center;gap:14px}
.mark b{font-weight:760;font-stretch:118%;letter-spacing:.06em;font-size:26px}
.mark i{width:1px;height:22px;background:rgba(255,255,255,.3)}
.mark span{font-family:Plex;font-size:15px;letter-spacing:.18em;color:#f2581b}
h1{margin-top:auto;font-size:62px;line-height:1.02;font-weight:640;font-stretch:88%;letter-spacing:-.025em}
h1 em{font-style:normal;color:#f2581b}
.meta{margin-top:34px;display:flex;gap:28px;font-family:Plex;font-size:15px;letter-spacing:.1em;text-transform:uppercase;color:#a9b3bc}
.meta span::before{content:'';display:inline-block;width:8px;height:8px;background:#f2581b;margin-right:10px;vertical-align:1px}
.ring{position:absolute;right:40px;top:65px}
.bar{position:absolute;left:0;bottom:0;height:6px;width:100%;background:#f2581b}
</style></head><body><div class="wrap"><div class="grid"></div>
<div class="left"><div class="mark"><b>CANARES</b><i></i><span>ERP</span></div>
<h1>One intelligent operating system for your <em>entire factory.</em></h1>
<div class="meta"><span>18 modules</span><span>109 features</span><span>Manufacturing ERP</span></div></div>
<div class="ring">${ring(250, 250, 200)}</div><div class="bar"></div></div></body></html>`;

function icon(size) {
  const pad = Math.round(size * 0.22);
  return `<!doctype html><html><head><style>${fonts}
  .i{width:${size}px;height:${size}px;background:#0c131a;display:flex;align-items:center;justify-content:center;position:relative}
  .i b{font-weight:780;font-stretch:110%;font-size:${Math.round(size * 0.58)}px;line-height:1;margin-top:-${Math.round(size * 0.06)}px}
  .i span{position:absolute;left:${pad}px;right:${pad}px;bottom:${Math.round(size * 0.16)}px;height:${Math.max(3, Math.round(size * 0.055))}px;background:#f2581b}
  </style></head><body><div class="i"><b>C</b><span></span></div></body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(og, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.wrap').screenshot({ path: path.join(pub, 'og-image.png') });

  for (const [file, size] of [
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
  ]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(icon(size), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.i').screenshot({ path: path.join(pub, file) });
  }
  await browser.close();
  console.log('Wrote public/og-image.png, apple-touch-icon.png, icon-192.png, icon-512.png');
})();
