/**
 * Static prerender for SEO.
 *
 * After `vite build` (client) and `vite build --ssr` (server), this script renders every route to
 * HTML, writes route-specific <head> metadata (title, description, canonical, Open Graph, Twitter,
 * JSON-LD), and generates sitemap.xml and robots.txt.
 *
 * Configure the production origin with the SITE_URL environment variable.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

// Reads SITE_URL from the environment or from .env / .env.production / .env.local, like Vite does.
const env = loadEnv('production', root, '');
const SITE_URL = (env.SITE_URL || 'https://canaressofttech.com').replace(/\/+$/, '');

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const absolute = (p) => SITE_URL + (p === '/' ? '/' : p);

function jsonLd(meta, { site, modules }) {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: site.shortName,
    url: `${SITE_URL}/`,
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: site.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-IN',
  };
  const page = {
    '@type': meta.schema === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': `${absolute(meta.path)}#webpage`,
    url: absolute(meta.path),
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    inLanguage: 'en-IN',
  };
  const graph = [org, website, page];

  if (meta.schema === 'home') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: site.name,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Manufacturing ERP',
      slogan: site.tagline,
      operatingSystem: 'Web browser, Android, iOS',
      description: site.description,
      publisher: { '@id': `${SITE_URL}/#organization` },
      featureList: modules.map((m) => m.name).join(', '),
    });
  }

  if (meta.schema === 'module') {
    const slug = meta.path.split('/').pop();
    const mod = modules.find((m) => m.slug === slug);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Modules', item: absolute('/modules') },
        { '@type': 'ListItem', position: 3, name: mod ? mod.name : meta.title, item: absolute(meta.path) },
      ],
    });
  } else if (meta.path !== '/' && meta.path !== '/404') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: meta.title.split(/ [—|] /)[0], item: absolute(meta.path) },
      ],
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function headFor(meta, ctx, { fontPreloads }) {
  const url = absolute(meta.path);
  const ogImage = `${SITE_URL}/og-image.png`;
  const robots = meta.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    meta.index === false ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(ctx.site.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(`${ctx.site.name} — ${ctx.site.tagline}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    ...fontPreloads,
    `<script type="application/ld+json">${jsonLd(meta, ctx)}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}

async function findFontPreloads() {
  const assets = await fs.readdir(path.join(distDir, 'assets'));
  const wanted = assets.filter((f) => /^archivo-latin-wdth-normal.*\.woff2$/.test(f) || /^ibm-plex-mono-latin-400-normal.*\.woff2$/.test(f));
  return wanted.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);
}

async function writePage(routePath, html) {
  const out =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : routePath === '/404'
        ? path.join(distDir, '404.html')
        : path.join(distDir, routePath.replace(/^\//, ''), 'index.html');
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html, 'utf8');
  return path.relative(root, out);
}

async function main() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('dist/index.html has already been prerendered. Run `npm run build` to rebuild from a fresh template.');
  }
  const server = await import(pathToFileURL(ssrEntry).href);
  const { render, allRoutes, notFoundMeta, site, modules } = server;
  const ctx = { site, modules };
  const fontPreloads = await findFontPreloads();

  const routes = [...allRoutes, notFoundMeta];
  const written = [];
  for (const meta of routes) {
    const appHtml = await render(meta.path === '/404' ? '/__not-found__' : meta.path);
    const html = template
      .replace('<!--app-head-->', headFor(meta, ctx, { fontPreloads }))
      .replace('<!--app-html-->', appHtml);
    written.push(await writePage(meta.path, html));
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allRoutes
      .filter((r) => r.index !== false)
      .map(
        (r) =>
          `  <url><loc>${absolute(r.path)}</loc><lastmod>${today}</lastmod><priority>${(r.priority ?? 0.5).toFixed(1)}</priority></url>`,
      ),
    '</urlset>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

  const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n');
  await fs.writeFile(path.join(distDir, 'robots.txt'), robots, 'utf8');

  console.log(`Prerendered ${written.length} pages for ${SITE_URL}`);
  console.log('Generated dist/sitemap.xml and dist/robots.txt');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
