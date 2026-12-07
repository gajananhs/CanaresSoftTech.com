/**
 * Regenerates public/og-image.png (1200×630), public/favicon.svg and the PNG app icons from HTML templates.
 *
 * Usage:  node scripts/generate-brand-images.cjs
 * Requires Playwright with Chromium (not a project dependency: `npm i -D playwright` if needed).
 *
 * The artwork uses the typographic CANARES Factoryx lockup and an "Fx" monogram (also written to
 * public/favicon.svg). When official CANARES logo artwork is supplied, update the templates below
 * (or replace the files directly) and re-run.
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
body{background:#fafbfc;color:#17212b;font-family:Archivo,sans-serif;-webkit-font-smoothing:antialiased}
`;

// Brand colours (see src/styles/index.css).
const C = { canvas: '#fafbfc', ivory: '#f5f7f8', line: '#dfe5ea', lineStrong: '#c7d0d8', ink: '#17212b', steel: '#526170', orange: '#f05a28', orangeText: '#b83c15', blue: '#356b91' };

const stages = ['ENG', 'PLN', 'PRC', 'INV', 'PRD', 'QAS', 'DSP', 'FIN'];

/** The connected lifecycle as a light ring: people-led stages in orange, the rest as white nodes. */
function ring(cx, cy, r) {
  const nodes = stages
    .map((code, i) => {
      const a = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const on = i === 4;
      return `<g><circle cx="${x}" cy="${y}" r="28" fill="${on ? C.orange : '#ffffff'}" stroke="${on ? C.orange : C.lineStrong}" stroke-width="1.5"/>
        <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Plex" font-size="13" letter-spacing="1" fill="${on ? '#ffffff' : C.steel}">${code}</text></g>`;
    })
    .join('');
  return `<svg width="${cx * 2}" height="${cy * 2}" viewBox="0 0 ${cx * 2} ${cy * 2}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.lineStrong}" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="${(Math.PI * 2 * r) / 2} ${Math.PI * 2 * r}" transform="rotate(-90 ${cx} ${cy})"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 72}" fill="#ffffff" stroke="${C.line}" stroke-width="1.5"/>
    <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-family="Archivo" font-weight="680" font-size="50" style="font-stretch:85%" fill="${C.ink}">18</text>
    <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="Plex" font-size="12" letter-spacing="2" fill="${C.steel}">MODULES</text>
    ${nodes}
  </svg>`;
}

const og = `<!doctype html><html><head><style>${fonts}
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;background:${C.canvas}}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(23,33,43,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(23,33,43,.055) 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:radial-gradient(ellipse 70% 90% at 80% 50%,#000,transparent)}
.panel{position:absolute;right:0;top:0;bottom:0;width:470px;background:#eef2f5;border-left:1px solid ${C.line}}
.left{position:absolute;left:72px;top:62px;bottom:62px;width:660px;display:flex;flex-direction:column}
.mark{display:flex;align-items:center;gap:14px;color:${C.ink}}
.mark b{font-weight:780;font-stretch:122%;letter-spacing:.075em;font-size:25px}
.mark i{width:1px;height:24px;background:${C.lineStrong}}
.mark span{font-weight:460;font-stretch:88%;font-size:28px;letter-spacing:-.01em}
.mark span em{font-style:normal;font-weight:700;color:${C.orange}}
.eyebrow{margin-top:auto;font-family:Plex;font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:${C.orangeText}}
h1{margin-top:18px;font-size:60px;line-height:1;font-weight:640;font-stretch:90%;letter-spacing:-.032em;color:${C.ink}}
h1 span{color:${C.steel}}
.tag{margin-top:30px;padding-top:24px;border-top:1px solid ${C.line};display:flex;gap:30px;font-size:27px;font-weight:600;letter-spacing:-.015em}
.tag p{display:flex;align-items:center;gap:12px}
.tag p::before{content:'';width:12px;height:12px;background:${C.orange};border-radius:2px}
.tag p.b{color:${C.blue}}
.tag p.b::before{background:${C.blue};border-radius:50%}
.ring{position:absolute;right:-15px;top:65px}
.bar{position:absolute;left:0;bottom:0;height:6px;width:100%;background:linear-gradient(90deg,${C.orange} 0 50%,${C.blue} 50% 100%)}
</style></head><body><div class="wrap"><div class="grid"></div><div class="panel"></div>
<div class="left"><div class="mark"><b>CANARES</b><i></i><span>Factory<em>x</em></span></div>
<p class="eyebrow">Intelligent manufacturing platform</p>
<h1>Your entire factory.<br><span>One intelligent system.</span></h1>
<div class="tag"><p>Human mind leads.</p><p class="b">Agents deliver.</p></div></div>
<div class="ring">${ring(250, 250, 196)}</div><div class="bar"></div></div></body></html>`;

/** App icon: the Factoryx monogram — a charcoal F with the orange x — on warm white. */
function icon(size) {
  return `<!doctype html><html><head><style>${fonts}
  .i{width:${size}px;height:${size}px;background:${C.canvas};display:flex;align-items:center;justify-content:center}
  .i svg{width:${Math.round(size * 0.72)}px;height:${Math.round(size * 0.72)}px}
  </style></head><body><div class="i">${monogram(false)}</div></body></html>`;
}

/** Shared with public/favicon.svg. */
function monogram(tile) {
  const bg = tile ? `<rect x="1" y="1" width="62" height="62" rx="12" fill="${C.canvas}" stroke="${C.lineStrong}" stroke-width="2"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${bg}<path fill="${C.ink}" d="M13 13h25v7.5H21.5v6.5H35v7.5H21.5V51H13z"/><path stroke="${C.orange}" stroke-width="6.5" stroke-linecap="square" d="M38 35l12 14M50 35L38 49"/></svg>`;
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
  fs.writeFileSync(path.join(pub, 'favicon.svg'), monogram(true) + '\n');
  console.log('Wrote public/og-image.png, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png');
})();
