import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, projects } from '../src/content.mjs';
import {
  setAssetVersions,
  homePage,
  projectsPage,
  projectPage,
  experiencePage,
  statusPage,
  contactPage,
  notFoundPage,
} from '../src/templates.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATIC = path.join(ROOT, 'src', 'static');

// Only these paths are generated. Source, docs, workflows and status history are untouched.
const GENERATED = [
  'index.html',
  '404.html',
  'projects',
  'experience',
  'reliability',
  'status/index.html',
  'contact',
  'assets',
  'favicon.svg',
  'sitemap.xml',
  'robots.txt',
  'site.webmanifest',
  '.well-known',
];

const hash = async (rel) => createHash('sha256').update(await readFile(path.join(ROOT, rel))).digest('hex').slice(0, 10);

async function write(rel, content) {
  const target = path.join(ROOT, rel);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, 'utf8');
}

async function main() {
  for (const rel of GENERATED) {
    await rm(path.join(ROOT, rel), { recursive: true, force: true });
  }
  await cp(STATIC, ROOT, { recursive: true });

  setAssetVersions({
    css: await hash('assets/css/site.css'),
    theme: await hash('assets/js/theme.js'),
    app: await hash('assets/js/app.js'),
  });

  const pages = [
    ['index.html', homePage()],
    ['projects/index.html', projectsPage()],
    ...projects.map((p) => [`projects/${p.slug}/index.html`, projectPage(p.slug)]),
    ['experience/index.html', experiencePage()],
    ['status/index.html', statusPage()],
    ['contact/index.html', contactPage()],
    ['404.html', notFoundPage()],
  ];

  for (const [rel, html] of pages) {
    await write(rel, html);
  }

  const publicPaths = ['/', '/projects/', ...projects.map((p) => `/projects/${p.slug}/`), '/experience/', '/status/', '/contact/'];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${site.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
  await write('sitemap.xml', sitemap);
  await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  await write(
    'site.webmanifest',
    JSON.stringify(
      {
        name: `${site.name} — Portfolio`,
        short_name: 'Khalid Alomar',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0d0d0d',
        icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
      null,
      2,
    ) + '\n',
  );
  await write(
    '.well-known/security.txt',
    `Contact: mailto:${site.email}\nExpires: 2027-12-01T00:00:00.000Z\nPreferred-Languages: en, ar\nCanonical: ${site.url}/.well-known/security.txt\n`,
  );

  console.log(`Built ${pages.length} HTML pages, sitemap (${publicPaths.length} URLs), robots, manifest and security.txt.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
