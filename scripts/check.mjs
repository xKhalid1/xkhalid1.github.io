// Quality gates for the built site. Zero dependencies; runs after `npm run build`.
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projects } from '../src/content.mjs';
import { STATUS_PAGES } from './targets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (message) => errors.push(message);
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

const rel = (abs) => path.relative(ROOT, abs).replaceAll('\\', '/');
const exists = (p) => existsSync(p);
const read = (p) => readFile(p, 'utf8');

const publicPaths = ['/', '/projects/', ...projects.map((p) => `/projects/${p.slug}/`), '/experience/', '/status/', '/contact/'];
const PAGE_FILES = new Map([
  ['/', 'index.html'],
  ['/projects/', 'projects/index.html'],
  ...projects.map((p) => [`/projects/${p.slug}/`, `projects/${p.slug}/index.html`]),
  ['/experience/', 'experience/index.html'],
  ['/status/', 'status/index.html'],
  ['/contact/', 'contact/index.html'],
]);
const ALL_HTML = [...PAGE_FILES.values(), '404.html'];
const URL_TO_FILE = new Map(PAGE_FILES);

function resolveSitePath(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return 'index.html';
  if (clean.endsWith('/')) return `${clean.slice(1)}index.html`;
  return clean.slice(1);
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? m[1] : null;
}

function plainText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const texts = new Map();
const externalLinks = new Set();

// ---------------------------------------------------------------- Read pages
for (const file of ALL_HTML) {
  const abs = path.join(ROOT, file);
  if (!exists(abs)) {
    fail(`Missing built page: ${file}`);
    continue;
  }
  texts.set(file, await read(abs));
}

const idsByFile = new Map();
for (const [file, html] of texts) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  idsByFile.set(file, ids);
}

// -------------------------------------------------------------- Page checks
const BANNED = [
  'pothole detection capstone',
  'sdaia full-stack',
  'dossier',
  'evidence',
  'cookies',
  'trackers',
  'availability target',
  'runbook',
  'production-grade',
  'guaranteed uptime',
  '100% uptime',
  'years of experience',
  'production experience',
  'seamless',
  'cutting-edge',
  'passionate',
  'lorem ipsum',
  '[value]',
  'tbd',
  'todo',
  'placeholder',
  'localhost',
  'http://',
  'src="http',
];

for (const [file, html] of texts) {
  const label = file;
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const pathForFile = file === '404.html' ? '/404.html' : `/${file.replace(/index\.html$/, '')}`;
  const expectedCanonical = `${site.url}${pathForFile}`;

  if (!/^<!doctype html>/i.test(html)) fail(`${label}: missing doctype`);
  if (!/<html lang="en">/.test(html)) fail(`${label}: missing lang="en"`);
  if (title.length < 10 || title.length > 80) fail(`${label}: title length ${title.length}`);
  if (desc.length < 60 || desc.length > 235) fail(`${label}: description length ${desc.length}`);
  if (canonical !== expectedCanonical) fail(`${label}: canonical ${canonical} != ${expectedCanonical}`);
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(`${label}: expected exactly one h1, found ${h1s.length}`);
  if (!/<main id="main"/.test(html)) fail(`${label}: missing <main id="main">`);
  if (!/class="skip-link" href="#main"/.test(html)) fail(`${label}: missing skip link`);
  if (!/<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html)) fail(`${label}: missing viewport`);
  if (!/Content-Security-Policy/.test(html)) fail(`${label}: missing CSP meta`);
  if (!/property="og:image" content="https:\/\/xkhalid1\.github\.io\/assets\/img\/og\.png"/.test(html)) fail(`${label}: missing og:image`);
  if (!/rel="icon"/.test(html)) fail(`${label}: missing favicon`);
  if (file === '404.html' && !/<meta name="robots" content="noindex">/.test(html)) fail(`${label}: 404 must be noindex`);

  // Scripts: only the two local files and JSON-LD.
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  let ldCount = 0;
  for (const s of scripts) {
    const attrs = s[1];
    if (/type="application\/ld\+json"/.test(attrs)) {
      ldCount += 1;
      try {
        JSON.parse(s[2]);
      } catch {
        fail(`${label}: invalid JSON-LD`);
      }
      continue;
    }
    const src = attr(attrs, 'src');
    if (!src || !/^\/assets\/js\/(theme|app)\.js\?v=[a-f0-9]{10}$/.test(src)) {
      fail(`${label}: unexpected script ${attrs.trim()}`);
    }
    if (s[2].trim()) fail(`${label}: inline script content is not allowed`);
  }
  if (ldCount !== 1) fail(`${label}: expected one JSON-LD block, found ${ldCount}`);
  if (/<style[\s>]/.test(html)) fail(`${label}: inline <style> block found`);
  if (/\sstyle="/.test(html)) fail(`${label}: inline style attribute found`);
  if (/\son[a-z]+="/i.test(html)) fail(`${label}: inline event handler found`);

  // Images.
  let totalImg = 0;
  let eagerImg = 0;
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    const src = attr(tag, 'src');
    const alt = attr(tag, 'alt');
    const width = Number(attr(tag, 'width'));
    const height = Number(attr(tag, 'height'));
    const loading = attr(tag, 'loading');
    if (!src || !src.startsWith('/') || src.startsWith('//')) {
      fail(`${label}: external or empty image src ${src}`);
      continue;
    }
    if (!alt || alt.trim().length < 8) fail(`${label}: image missing meaningful alt (${src})`);
    if (!(width > 0 && height > 0)) fail(`${label}: image missing dimensions (${src})`);
    if (!['lazy', 'eager'].includes(loading)) fail(`${label}: image missing loading attr (${src})`);
    const abs = path.join(ROOT, resolveSitePath(src));
    if (!exists(abs)) {
      fail(`${label}: missing image ${src}`);
      continue;
    }
    const size = (await stat(abs)).size;
    totalImg += size;
    if (loading === 'eager') eagerImg += size;
  }
  if (eagerImg > 200 * 1024) fail(`${label}: eager images weigh ${kb(eagerImg)} (budget 200 KB)`);
  if (totalImg > 1200 * 1024) fail(`${label}: total images weigh ${kb(totalImg)} (budget 1200 KB)`);

  // Links and anchors.
  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  for (const [, rawAttrs, inner] of anchors) {
    const href = attr(rawAttrs, 'href');
    const accessibleText = plainText(inner) || attr(rawAttrs, 'aria-label');
    if (!href) {
      fail(`${label}: anchor without href`);
      continue;
    }
    if (!accessibleText) fail(`${label}: anchor without accessible text (${href})`);
    if (href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    if (href.startsWith('https://')) {
      externalLinks.add(href);
      continue;
    }
    if (href.startsWith('http://')) {
      fail(`${label}: insecure external link ${href}`);
      continue;
    }
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (!id || !idsByFile.get(file)?.has(id)) fail(`${label}: missing local anchor ${href}`);
      continue;
    }
    if (!href.startsWith('/')) {
      fail(`${label}: non-root-relative internal link ${href}`);
      continue;
    }
    const [withoutHash, hashPart] = href.split('#');
    const targetFile = URL_TO_FILE.get(withoutHash.endsWith('/') ? withoutHash : withoutHash.split('?')[0]) || resolveSitePath(withoutHash);
    const targetAbs = path.join(ROOT, targetFile);
    if (!exists(targetAbs)) {
      fail(`${label}: broken internal link ${href}`);
      continue;
    }
    if (hashPart) {
      const targetIds = idsByFile.get(targetFile);
      if (!targetIds?.has(hashPart)) fail(`${label}: missing anchor target ${href}`);
    }
  }

  // Claims and copy hygiene.
  const text = plainText(html).toLowerCase();
  for (const phrase of BANNED) {
    if (text.includes(phrase)) fail(`${label}: banned phrase "${phrase}"`);
  }
  if (file !== '404.html') {
    const marker = STATUS_PAGES.find((p) => URL_TO_FILE.get(p.path) === file)?.marker;
    if (marker && !html.includes(marker)) fail(`${label}: monitoring marker not found: ${marker}`);
  }
}

// ---------------------------------------------------------------- Sitemap etc.
const sitemap = await read(path.join(ROOT, 'sitemap.xml'));
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
const expectedLocs = publicPaths.map((p) => `${site.url}${p}`).sort();
if (JSON.stringify(locs) !== JSON.stringify(expectedLocs)) fail(`sitemap URLs do not match public pages: ${locs.join(', ')}`);
if (!sitemap.includes(`<lastmod>${site.updated}</lastmod>`)) fail('sitemap missing lastmod');

const robots = await read(path.join(ROOT, 'robots.txt'));
if (!robots.includes(`Sitemap: ${site.url}/sitemap.xml`)) fail('robots.txt missing sitemap');
if (/Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt blocks the whole site');

const security = await read(path.join(ROOT, '.well-known/security.txt'));
if (!/^Contact: mailto:/m.test(security)) fail('security.txt missing Contact');
const expires = security.match(/^Expires: (.+)$/m)?.[1];
if (!expires || new Date(expires).getTime() <= Date.now()) fail('security.txt Expires missing or in the past');
if (!/^Canonical: https:\/\//m.test(security)) fail('security.txt missing canonical URL');

const manifest = JSON.parse(await read(path.join(ROOT, 'site.webmanifest')));
if (!manifest.name || !manifest.icons?.length) fail('webmanifest incomplete');

// ---------------------------------------------------------------- Assets
const cssPath = path.join(ROOT, 'assets/css/site.css');
const css = await read(cssPath);
if (/@import\s/.test(css)) fail('CSS uses @import');
if (/url\(\s*['"]?https?:/i.test(css)) fail('CSS loads an external URL');
for (const m of css.matchAll(/url\(['"]?(\/assets\/[^'")]+)['"]?\)/g)) {
  if (!exists(path.join(ROOT, resolveSitePath(m[1])))) fail(`CSS references missing asset ${m[1]}`);
}
const cssSize = (await stat(cssPath)).size;
if (cssSize > 70 * 1024) fail(`CSS is ${kb(cssSize)} (budget 70 KB)`);

for (const js of ['assets/js/theme.js', 'assets/js/app.js']) {
  const abs = path.join(ROOT, js);
  if (!exists(abs)) {
    fail(`Missing JS ${js}`);
    continue;
  }
  const code = await read(abs);
  if (/https?:\/\//.test(code)) fail(`${js}: external URL in runtime JS`);
  if (/\beval\(|new Function\(/.test(code)) fail(`${js}: dynamic code evaluation`);
  const size = (await stat(abs)).size;
  if (size > 16 * 1024) fail(`${js} is ${kb(size)} (budget 16 KB)`);
  const used = [...texts.values()].some((h) => h.includes(`/${js}?v=`));
  if (!used) fail(`${js} is never referenced`);
}

// Critical path weight for the home page: HTML + CSS + JS + the five fonts.
const fonts = ['inter-400', 'inter-500', 'inter-600', 'geist-mono-400', 'geist-mono-500'].map((f) => `assets/fonts/${f}.woff2`);
let critical = cssSize;
for (const f of ['assets/js/theme.js', 'assets/js/app.js', ...fonts, 'index.html']) {
  const abs = path.join(ROOT, f);
  if (!exists(abs)) fail(`Missing critical asset ${f}`);
  else critical += (await stat(abs)).size;
}
if (critical > 360 * 1024) fail(`Home critical path is ${kb(critical)} (budget 360 KB)`);
const htmlBudget = 72 * 1024;
for (const [file, html] of texts) {
  if (Buffer.byteLength(html) > htmlBudget) fail(`${file}: HTML is ${kb(Buffer.byteLength(html))} (budget 72 KB)`);
}

// ---------------------------------------------------------------- Status data
const history = JSON.parse(await read(path.join(ROOT, 'status/history.json')));
const latest = JSON.parse(await read(path.join(ROOT, 'status/latest.json')));
if (!Array.isArray(history.entries)) fail('status/history.json entries must be an array');
if (history.entries.length > 2880) fail('status/history.json exceeds 2880 entries');
for (const entry of history.entries) {
  if (!entry.t || typeof entry.ok !== 'boolean' || !Number.isFinite(entry.ms)) fail('history entry malformed');
  if (new Date(entry.t).getTime() < Date.now() - 31 * 24 * 60 * 60 * 1000) fail('history entry older than 30 days');
}
if (latest.checkedAt) {
  if (typeof latest.ok !== 'boolean') fail('latest.ok must be boolean once checked');
  if (!Array.isArray(latest.pages) || latest.pages.length !== STATUS_PAGES.length) fail('latest.pages does not match monitored targets');
} else if (latest.ok !== null) {
  fail('empty latest.json should have ok: null');
}

// ---------------------------------------------------------------- Report
const missingTargets = STATUS_PAGES.filter((p) => !exists(path.join(ROOT, resolveSitePath(p.path))));
if (missingTargets.length) fail(`monitoring targets missing from build: ${missingTargets.map((p) => p.path).join(', ')}`);

if (errors.length) {
  console.error(`\nCheck failed with ${errors.length} problem${errors.length === 1 ? '' : 's'}:\n`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exit(1);
}

console.log(`✓ ${ALL_HTML.length} HTML pages: metadata, one h1, JSON-LD, CSP, no inline script/style`);
console.log(`✓ Internal links, assets and anchors resolve; ${externalLinks.size} unique outbound https links`);
console.log(`✓ Images: local, dimensioned, lazy where heavy; size budgets pass`);
console.log(`✓ Claims: ${BANNED.length} banned phrases absent from rendered pages`);
console.log(`✓ Sitemap (${locs.length}), robots.txt, security.txt, webmanifest, status JSON valid`);
console.log(`✓ Weight: home critical path ${kb(critical)} raw (budget 360 KB) · CSS ${kb(cssSize)} raw (budget 70 KB) · largest HTML ${kb(Math.max(...[...texts.values()].map((h) => Buffer.byteLength(h))))} raw (budget 72 KB)`);
console.log(`✓ Monitoring markers present on ${STATUS_PAGES.length} target pages`);
