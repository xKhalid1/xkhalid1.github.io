import {
  site,
  nav,
  home,
  stats,
  profileCard,
  stackGroups,
  timeline,
  reliabilityPillars,
  experiencePage as experienceData,
  credentials,
  projects,
  projectBySlug,
  reliability,
  contact,
} from './content.mjs';

let assetVersions = { css: '', theme: '', app: '' };
export function setAssetVersions(v) {
  assetVersions = { ...assetVersions, ...v };
}

const esc = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
const SYMBOLS = `
<svg xmlns="http://www.w3.org/2000/svg" class="svg-sprite" aria-hidden="true" focusable="false">
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-minus" viewBox="0 0 24 24"><path d="M6 12h12"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
  <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
  <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></symbol>
  <symbol id="i-github" viewBox="0 0 24 24"><path d="M9 19c-4 1.3-4-2-5.5-2.5M15 21v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.3a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.4s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C5.6 1 4.5 1.3 4.5 1.3a4.5 4.5 0 0 0-.1 3.4A4.8 4.8 0 0 0 3 8c0 4.9 3 6 5.8 6.3a3 3 0 0 0-.8 2.3V21"/></symbol>
  <symbol id="i-linkedin" viewBox="0 0 24 24"><path d="M6.5 9.5V19M6.5 5.5v.01M11 19v-5.2a3.3 3.3 0 0 1 6.6 0V19M11 9.5V19"/></symbol>
  <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></symbol>
  <symbol id="i-activity" viewBox="0 0 24 24"><path d="M3 12h4l2.5-7 5 14 2.5-7h4"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 5 6v6c0 4.2 2.9 7.4 7 9 4.1-1.6 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
</svg>`;

function icon(name, cls = 'icon') {
  return `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

// ---------------------------------------------------------------------------
// Shared chrome
// ---------------------------------------------------------------------------
function pill(status) {
  return `<span class="pill pill--${status.tone}"><i class="dot" aria-hidden="true"></i>${esc(status.label)}</span>`;
}

function chips(items) {
  return `<ul class="chip-list" aria-label="Stack">${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
}

function brandMark(cls = 'brand-mark') {
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="currentColor"/><path d="M20 15v34M44 15L26.5 32 44 49" fill="none" stroke="var(--brand-ink, #fff)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="46" r="5" fill="#0095fa"/></svg>`;
}

function header(active) {
  const links = nav
    .map(
      (n) =>
        `<a href="${n.href}"${active === n.key ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`,
    )
    .join('');
  return `
<a class="skip-link" href="#main">Skip to content</a>
${SYMBOLS}
<header class="site-header" data-site-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)} — home">
      ${brandMark()}
      <span class="brand-text"><span class="brand-name">${esc(site.name)}</span><span class="brand-sub mono">Portfolio / 2026</span></span>
    </a>
    <nav class="primary-nav" aria-label="Primary">${links}</nav>
    <div class="header-actions">
      <a class="header-status mono" href="/reliability/#status" data-live-chip title="Synthetic site status">
        <span class="status-dot" data-status-dot></span><span data-status-text>Status</span>
      </a>
      <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch colour theme" title="Switch colour theme">
        <span class="theme-icon theme-icon--sun">${icon('sun')}</span>
        <span class="theme-icon theme-icon--moon">${icon('moon')}</span>
      </button>
      <a class="btn btn--primary btn--sm header-cv" href="${site.cvPath}" download>CV ${icon('download', 'icon icon--sm')}</a>
      <button class="icon-btn nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
        <span class="nav-icon nav-icon--open">${icon('menu')}</span>
        <span class="nav-icon nav-icon--close">${icon('close')}</span>
      </button>
    </div>
  </div>
  <div class="mobile-nav" id="mobile-nav" data-mobile-nav hidden>
    <nav class="wrap mobile-nav-inner" aria-label="Mobile">
      ${nav.map((n) => `<a href="${n.href}"${active === n.key ? ' aria-current="page"' : ''}>${esc(n.label)}${icon('arrow', 'icon icon--sm')}</a>`).join('')}
      <div class="mobile-nav-foot">
        <a class="btn btn--primary" href="${site.cvPath}" download>Download CV ${icon('download', 'icon icon--sm')}</a>
        <a class="btn" href="${site.github}">GitHub ${icon('arrow-up-right', 'icon icon--sm')}</a>
        <a class="btn" href="${site.linkedin}">LinkedIn ${icon('arrow-up-right', 'icon icon--sm')}</a>
      </div>
    </nav>
  </div>
</header>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand" href="/" aria-label="${esc(site.name)} — home">
        ${brandMark('brand-mark brand-mark--sm')}
        <span class="brand-text"><span class="brand-name">${esc(site.name)}</span><span class="brand-sub mono">Software · Autonomy · Reliability</span></span>
      </a>
      <p>Computer Science graduate in Riyadh. Building software for autonomous systems, automation, and the web, with the limits written down.</p>
      <a class="footer-status mono" href="/reliability/#status" data-live-chip>
        <span class="status-dot" data-status-dot></span><span data-status-text>Site status</span>
      </a>
    </div>
    <div class="footer-col">
      <p class="mono footer-title">Explore</p>
      <a href="/projects/">Work</a>
      <a href="/experience/">Experience</a>
      <a href="/reliability/">How this site is run</a>
      <a href="/contact/">Contact</a>
    </div>
    <div class="footer-col">
      <p class="mono footer-title">Elsewhere</p>
      <a href="${site.github}">GitHub ${icon('arrow-up-right', 'icon icon--sm')}</a>
      <a href="${site.linkedin}">LinkedIn ${icon('arrow-up-right', 'icon icon--sm')}</a>
      <a href="mailto:${site.email}">Email</a>
      <a href="${site.cvPath}" download>CV (PDF)</a>
    </div>
    <div class="footer-col">
      <p class="mono footer-title">Site facts</p>
      <span>Static HTML, no trackers, no cookies</span>
      <span>Hosted on GitHub Pages</span>
      <a href="https://github.com/xKhalid1/xkhalid1.github.io/blob/main/docs/RUNBOOK.md">Runbook ${icon('arrow-up-right', 'icon icon--sm')}</a>
      <a href="/.well-known/security.txt">Security contact</a>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p class="mono">© 2026 ${esc(site.name)} · Riyadh, Saudi Arabia</p>
    <p class="mono">Built with zero runtime dependencies · <a href="${site.github}/xkhalid1.github.io">Source on GitHub</a></p>
  </div>
</footer>`;
}

function layout({
  title,
  description,
  path,
  active = '',
  bodyClass = '',
  content,
  jsonLd,
  ogType = 'website',
}) {
  const fullTitle = title === site.title ? title : `${title} — ${site.name}`;
  const canonical = `${site.url}${path}`;
  const ogImage = `${site.url}/assets/img/og.png`;
  const ld = JSON.stringify(jsonLd ?? defaultPersonLd());
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
${path === '/404.html' ? '<meta name="robots" content="noindex">\n' : ''}<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0d0d" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${esc(ogType)}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Khalid Alomar — software for autonomous systems, with the limits left in.">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/inter-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${assetVersions.css}">
<script src="/assets/js/theme.js?v=${assetVersions.theme}"></script>
<script type="application/ld+json">${ld}</script>
</head>
<body class="${esc(bodyClass)}">
${header(active)}
${content}
${footer()}
<script src="/assets/js/app.js?v=${assetVersions.app}" defer></script>
</body>
</html>
`;
}

function defaultPersonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    jobTitle: 'Computer Science graduate · Software and autonomous systems',
    email: `mailto:${site.email}`,
    telephone: site.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Qassim University' },
    sameAs: [site.github, site.linkedin],
    knowsAbout: ['Python', 'ROS 2', 'PX4', 'Gazebo', 'MAVSDK', 'YOLO', 'Android', 'Kotlin', 'Web development', 'Workflow automation', 'Site reliability engineering practices'],
    hasCredential: credentials
      .filter((c) => c.isoDate)
      .map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.title,
        credentialCategory: 'certificate',
        dateCreated: c.isoDate,
        recognizedBy: { '@type': 'Organization', name: c.issuer },
        url: `${site.url}${c.pdf || c.evidenceHref}`,
      })),
  };
}

function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

// ---------------------------------------------------------------------------
// Home page
// ---------------------------------------------------------------------------
function projectRow(p) {
  return `
<a class="project-row" href="/projects/${p.slug}/">
  <span class="project-row-index mono">${String(p.order).padStart(2, '0')}</span>
  <span class="project-row-main">
    <span class="project-row-top"><span class="project-row-title">${esc(p.name)}</span>${pill(p.status)}</span>
    <span class="project-row-summary">${esc(p.cardSummary)}</span>
    <span class="project-row-meta mono">${esc(p.category)} · ${esc(p.period)} · ${p.stack.slice(0, 4).map(esc).join(' · ')}</span>
  </span>
  <span class="project-row-arrow" aria-hidden="true">${icon('arrow')}</span>
</a>`;
}

export function homePage() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const content = `
<main id="main">
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>${esc(home.eyebrow)}</p>
        <h1>${esc(home.h1.replace('with the limits left in.', ''))}<span class="h1-soft">with the limits left in.</span></h1>
        <p class="hero-lead">${esc(home.lead)}</p>
        <div class="btn-row">
          <a class="btn btn--primary btn--lg" href="${home.primaryCta.href}">${esc(home.primaryCta.label)} ${icon('arrow', 'icon icon--sm')}</a>
          <a class="btn btn--lg" href="${home.secondaryCta.href}" download>${icon('download', 'icon icon--sm')} Download CV</a>
        </div>
        <p class="hero-note"><span class="status-dot status-dot--ok" aria-hidden="true"></span>${esc(home.availability)}</p>
      </div>
      <aside class="profile-card" aria-label="Profile at a glance">
        <div class="profile-head">
          <span class="mono">PROFILE / CURRENT</span>
          <span class="pill pill--ok"><i class="dot" aria-hidden="true"></i>Open to work</span>
        </div>
        <dl class="profile-list">
          ${profileCard.map((r) => `<div><dt class="mono">${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join('')}
        </dl>
        <div class="profile-now">
          <span class="mono">NOW</span>
          <p>${esc(site.currentFocus)}</p>
        </div>
        <div class="profile-foot">
          <a href="${site.github}" aria-label="GitHub">${icon('github', 'icon icon--sm')} GitHub</a>
          <a href="${site.linkedin}" aria-label="LinkedIn">${icon('linkedin', 'icon icon--sm')} LinkedIn</a>
          <a href="mailto:${site.email}" aria-label="Email">${icon('mail', 'icon icon--sm')} Email</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="stat-strip" aria-label="Portfolio facts">
    <div class="wrap stat-grid">
      ${stats.map((s) => `<div class="stat"><span class="stat-value num">${esc(s.value)}</span><span class="stat-label mono">${esc(s.label)}</span><span class="stat-note">${esc(s.note)}</span></div>`).join('')}
    </div>
  </section>

  <section class="section" id="work">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="eyebrow">01 / Selected work</p>
          <h2>Six projects, with the limits left in.</h2>
        </div>
        <p class="section-lead">Each dossier says what I built, what works, what does not, and where the code or evidence lives. The autonomy work is simulation-first; the software work is labelled coursework or internal when it is.</p>
      </header>

      <article class="feature-card">
        <a class="feature-media" href="/projects/${featured.slug}/">
          <img src="/assets/img/projects/wingbreaker-architecture.webp" alt="System architecture diagram for Wingbreaker: camera, detector, brain, flight, safety and dashboard nodes." width="1200" height="592" loading="eager" decoding="async">
          <span class="feature-fig mono">FIG. 01 · SYSTEM ARCHITECTURE</span>
        </a>
        <div class="feature-body">
          <div class="card-top"><span class="mono">01 / ${esc(featured.category).toUpperCase()}</span>${pill(featured.status)}</div>
          <h3><a href="/projects/${featured.slug}/">${esc(featured.name)}</a></h3>
          <p>${esc(featured.cardSummary)}</p>
          ${chips(featured.stack.slice(0, 6))}
          <div class="feature-foot">
            <span class="mono">${esc(featured.period).toUpperCase()}</span>
            <a class="text-link" href="/projects/${featured.slug}/">Read the dossier ${icon('arrow', 'icon icon--sm')}</a>
          </div>
        </div>
      </article>

      <div class="project-rows">
        ${rest.map(projectRow).join('')}
      </div>
      <p class="section-foot"><a class="text-link" href="/projects/">Browse all six dossiers ${icon('arrow', 'icon icon--sm')}</a></p>
    </div>
  </section>

  <section class="section section--soft" id="stack">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="eyebrow">02 / Stack</p>
          <h2>Tools, with receipts.</h2>
        </div>
        <p class="section-lead">No skill bars. Each line points to the project or page where I actually used it. Where the only evidence is my degree or CV, it says so.</p>
      </header>
      <div class="stack-grid">
        ${stackGroups
          .map(
            (g) => `
        <article class="stack-card">
          <div class="stack-card-head"><h3>${esc(g.title)}</h3><p>${esc(g.note)}</p></div>
          <ul class="stack-list">
            ${g.items
              .map(
                (it) => `<li><a href="${it.href}"><span class="stack-name">${esc(it.name)}</span><span class="stack-evidence">${esc(it.evidence)}</span>${icon('arrow', 'icon icon--sm stack-arrow')}</a></li>`,
              )
              .join('')}
          </ul>
        </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" id="experience">
    <div class="wrap">
      <header class="section-head">
        <div>
          <p class="eyebrow">03 / Track record</p>
          <h2>Short, and checkable.</h2>
        </div>
        <p class="section-lead">Three entries explain the last few years: a traineeship with an HRDF certificate, a bootcamp with public repos, and a degree with a graduation project.</p>
      </header>
      <ol class="timeline">
        ${timeline
          .map(
            (t) => `
        <li class="timeline-item">
          <span class="timeline-date mono">${esc(t.date)}</span>
          <div class="timeline-main">
            <h3>${esc(t.role)}</h3>
            <p class="timeline-org mono">${esc(t.org)}</p>
            <p>${esc(t.body)}</p>
            <a class="text-link" href="${t.href}">${esc(t.linkLabel)} ${icon('arrow', 'icon icon--sm')}</a>
          </div>
        </li>`,
          )
          .join('')}
      </ol>
      <p class="section-foot"><a class="text-link" href="/experience/">Read the full experience record ${icon('arrow', 'icon icon--sm')}</a></p>
    </div>
  </section>

  <section class="section" id="reliability-teaser">
    <div class="wrap">
      <div class="ops-band">
        <div class="ops-head">
          <p class="eyebrow eyebrow--light">04 / Reliability, applied</p>
          <h2>Reliability isn’t a claim. It’s a paper trail.</h2>
          <p>I’m applying SRE practice to this site: written objectives, gates before deploy, synthetic checks every 30 minutes, and a runbook. The live panel below is fed by the same repo you’re reading.</p>
          <div class="ops-live" data-live-panel>
            <span class="status-dot" data-status-dot></span>
            <span data-status-text>Loading live status…</span>
          </div>
          <a class="btn btn--light" href="/reliability/">How this site is run ${icon('arrow', 'icon icon--sm')}</a>
        </div>
        <div class="ops-grid">
          ${reliabilityPillars
            .map(
              (p) => `
          <a class="ops-card" href="${p.href}">
            <span class="ops-label mono">${esc(p.label)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.body)}</p>
            <span class="ops-card-link mono">Read ${icon('arrow', 'icon icon--sm')}</span>
          </a>`,
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--contact" id="contact-cta">
    <div class="wrap contact-cta">
      <div>
        <p class="eyebrow">05 / Contact</p>
        <h2>Hiring for software, automation, or UAV software?</h2>
        <p class="section-lead">I’m based in Riyadh and open to roles across Saudi Arabia and remote. Email is the fastest way to reach me.</p>
      </div>
      <div class="contact-cta-actions">
        <a class="btn btn--primary btn--lg" href="mailto:${site.email}">${icon('mail', 'icon icon--sm')} ${esc(site.email)}</a>
        <button class="btn btn--lg" type="button" data-copy="${esc(site.email)}">${icon('copy', 'icon icon--sm')} <span data-copy-label>Copy email</span></button>
        <a class="text-link" href="/contact/">More ways to reach me ${icon('arrow', 'icon icon--sm')}</a>
      </div>
    </div>
  </section>
</main>`;

  return layout({
    title: site.title,
    description: site.description,
    path: '/',
    active: '',
    bodyClass: 'page-home',
    content,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        {
          '@type': 'WebSite',
          name: `${site.name} — Portfolio`,
          url: site.url,
          inLanguage: 'en',
        },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// Projects index
// ---------------------------------------------------------------------------
function projectCard(p) {
  return `
<article class="project-card">
  <div class="card-top"><span class="mono">${String(p.order).padStart(2, '0')} / ${esc(p.category).toUpperCase()}</span>${pill(p.status)}</div>
  <h3><a href="/projects/${p.slug}/">${esc(p.name)}</a></h3>
  <p>${esc(p.cardSummary)}</p>
  ${chips(p.stack.slice(0, 5))}
  <div class="project-card-foot">
    <span class="mono">${esc(p.period)}</span>
    <a class="text-link" href="/projects/${p.slug}/">Read the dossier ${icon('arrow', 'icon icon--sm')}</a>
  </div>
</article>`;
}

export function projectsPage() {
  const autonomy = projects.filter((p) => p.category === 'Autonomy' || p.category === 'AI');
  const software = projects.filter((p) => p.category === 'Software');
  const content = `
<main id="main">
  <header class="page-hero wrap">
    <p class="eyebrow">Work / Project dossiers</p>
    <h1>Six projects, with the limits left in.</h1>
    <p class="page-lead">Autonomy work, a trained detection model, an internal automation traineeship, a graduation project and a Django coursework repo. Every page says what works, what does not, and where the evidence is. No invented percentages.</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="/projects/wingbreaker/">Start with Wingbreaker ${icon('arrow', 'icon icon--sm')}</a>
      <a class="btn" href="/experience/">See the CV record</a>
    </div>
  </header>

  <section class="section section--tight">
    <div class="wrap">
      <header class="section-head section-head--compact">
        <div><p class="eyebrow">01 / Autonomy &amp; AI</p><h2>Simulation first, honesty included.</h2></div>
        <p class="section-lead">Drones, detection and inspection. These are simulation and validation results, not field-proven products.</p>
      </header>
      <div class="project-card-grid">
        ${autonomy.map(projectCard).join('')}
      </div>
    </div>
  </section>

  <section class="section section--soft section--tight">
    <div class="wrap">
      <header class="section-head section-head--compact">
        <div><p class="eyebrow">02 / Software &amp; automation</p><h2>Forms, apps and applied ML.</h2></div>
        <p class="section-lead">Internal tools, coursework and an academic project. Where the code or evidence is private, the page says so.</p>
      </header>
      <div class="project-card-grid">
        ${software.map(projectCard).join('')}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <div class="callout-row">
        <div>
          <p class="eyebrow">Reading guide</p>
          <h2>What the status labels mean.</h2>
        </div>
        <dl class="legend-list">
          <div><dt><span class="pill pill--ok"><i class="dot"></i>Trained / verified</span></dt><dd>Artifacts or a certificate exist and are linked from the page.</dd></div>
          <div><dt><span class="pill pill--warn"><i class="dot"></i>Open problem</span></dt><dd>Part of the system works; a named part does not work yet, and the page says which.</dd></div>
          <div><dt><span class="pill pill--info"><i class="dot"></i>Project evidence</span></dt><dd>Simulation or video evidence, with the limits stated.</dd></div>
          <div><dt><span class="pill pill--neutral"><i class="dot"></i>Coursework / private</span></dt><dd>Academic, internal, or undocumented in public; no inflated claim is made.</dd></div>
        </dl>
      </div>
    </div>
  </section>
</main>`;
  return layout({
    title: 'Work',
    description:
      'Project dossiers by Khalid Alomar: Wingbreaker counter-UAV simulation, pothole inspection, YOLO drone detection, Quranic verse translation, Qassim University approval workflows and a Django library app.',
    path: '/projects/',
    active: 'projects',
    bodyClass: 'page-projects',
    content,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Work', path: '/projects/' }]),
        {
          '@type': 'CollectionPage',
          name: 'Project dossiers',
          url: `${site.url}/projects/`,
          hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: `${site.url}/projects/${p.slug}/` })),
        },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// Project page
// ---------------------------------------------------------------------------
function flowFigure(diagram) {
  return `
<figure class="flow-figure">
  <figcaption class="flow-head"><span class="mono">DIAGRAM</span><strong>${esc(diagram.title)}</strong></figcaption>
  <ol class="flow-steps">
    ${diagram.steps.map((s, i) => `<li><span class="flow-num mono">${String(i + 1).padStart(2, '0')}</span><span>${esc(s)}</span></li>`).join('')}
  </ol>
  ${diagram.note ? `<p class="flow-note">${esc(diagram.note)}</p>` : ''}
  <p class="figure-caption">${esc(diagram.caption)}</p>
</figure>`;
}

function mediaFigure(m, single) {
  const cls = ['media-item', m.tone === 'dark' ? 'media-item--dark' : '', m.wide || single ? 'media-item--wide' : '', m.narrow ? 'media-item--narrow' : '']
    .filter(Boolean)
    .join(' ');
  return `
<figure class="${cls}">
  <div class="media-frame">
    <img src="${m.src}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" loading="${m.lazy === false ? 'eager' : 'lazy'}" decoding="async">
  </div>
  <figcaption>${esc(m.caption)}</figcaption>
</figure>`;
}

export function projectPage(slug) {
  const p = projectBySlug[slug];
  const idx = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const toc = [
    ['overview', 'Overview'],
    ...(p.diagram || p.metrics ? [['shape', 'At a glance']] : []),
    ['built', 'What I built'],
    ['honest', 'What works & what does not'],
    ...(p.reliability?.length ? [['reliability', 'Reliability notes']] : []),
    ...(p.media?.length || p.snippet ? [['evidence', 'Evidence']] : []),
    ['next', 'Next steps'],
  ];

  const repoLink = p.repo
    ? `<a class="btn btn--primary" href="${p.repo}">View on GitHub ${icon('arrow-up-right', 'icon icon--sm')}</a>`
    : `<a class="btn btn--primary" href="mailto:${site.email}?subject=${encodeURIComponent('Question about ' + p.name)}">Ask about this project ${icon('mail', 'icon icon--sm')}</a>`;
  const extraLinks = (p.links || [])
    .filter((l) => l.href !== p.repo && !l.href.endsWith('.pdf'))
    .map((l) => `<a class="btn" href="${l.href}">${esc(l.label)} ${icon('arrow-up-right', 'icon icon--sm')}</a>`)
    .join('');

  const content = `
<main id="main">
  <div class="wrap breadcrumb-bar">
    <nav aria-label="Breadcrumb" class="breadcrumb mono">
      <a href="/">Home</a><span aria-hidden="true">/</span><a href="/projects/">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
    </nav>
  </div>

  <header class="wrap project-hero">
    <div class="project-hero-main">
      <p class="eyebrow">Project ${String(p.order).padStart(2, '0')} / ${esc(p.category)} · ${esc(p.period)}</p>
      <div class="pill-row">${pill(p.status)}<span class="pill pill--plain mono">${esc(p.category).toUpperCase()}</span></div>
      <h1>${esc(p.h1)}</h1>
      <p class="project-lead">${esc(p.summary)}</p>
      <div class="btn-row">${repoLink}${extraLinks}</div>
      ${chips(p.stack)}
    </div>
    <aside class="fact-card" aria-label="Project fact sheet">
      <p class="mono fact-title">FACT SHEET</p>
      <dl class="fact-list">
        ${p.facts.map((f) => `<div><dt class="mono">${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}
      </dl>
    </aside>
  </header>

  <div class="wrap project-layout">
    <aside class="toc" aria-label="On this page">
      <p class="mono toc-title">ON THIS PAGE</p>
      <nav>
        ${toc.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}
      </nav>
      <div class="toc-foot">
        <a class="text-link" href="/projects/">${icon('arrow', 'icon icon--sm icon--back')} All projects</a>
      </div>
    </aside>

    <div class="project-body">
      <section class="prose-section" id="overview">
        <p class="eyebrow">01 / Overview</p>
        <h2>What this is.</h2>
        ${p.overview}
      </section>

      ${p.metrics ? `
      <section class="prose-section" id="shape">
        <p class="eyebrow">02 / By the numbers</p>
        <h2>The run, in four numbers.</h2>
        <div class="metric-grid">
          ${p.metrics.map((m) => `<div class="metric-card"><span class="mono metric-label">${esc(m.label)}</span><span class="metric-value num">${esc(m.value)}</span><span class="metric-note">${esc(m.note)}</span></div>`).join('')}
        </div>
        <p class="prose-note">Best values from <code>results.csv</code>. For reference, epoch 60 finished at 0.967 mAP@0.50 and 0.594 mAP@0.50:0.95.</p>
      </section>` : ''}

      ${p.diagram ? `
      <section class="prose-section prose-section--tight" id="shape">
        ${flowFigure(p.diagram)}
      </section>` : ''}

      <section class="prose-section" id="built">
        <p class="eyebrow">03 / What I built</p>
        <h2>${p.slug === 'wingbreaker' ? 'The stack, piece by piece.' : 'The work, without the padding.'}</h2>
        <div class="built-grid">
          ${p.built.map((b, i) => `<article class="built-card"><span class="mono built-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(b.title)}</h3><p>${esc(b.body)}</p></article>`).join('')}
        </div>
      </section>

      <section class="prose-section" id="honest">
        <p class="eyebrow">04 / Honest status</p>
        <h2>What works, and what does not.</h2>
        <div class="honest-box">
          <p class="honest-intro">${esc(p.honest.intro)}</p>
          <div class="honest-cols">
            <div class="honest-col honest-col--works">
              <h3>${icon('check', 'icon icon--sm')} Working, or evidenced</h3>
              <ul>${p.honest.works.map((w) => `<li>${w.includes('<') ? w : esc(w)}</li>`).join('')}</ul>
            </div>
            <div class="honest-col honest-col--limits">
              <h3>${icon('minus', 'icon icon--sm')} Limits and open gaps</h3>
              <ul>${p.honest.limits.map((w) => `<li>${w.includes('<') ? w : esc(w)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </section>

      ${p.reliability?.length ? `
      <section class="prose-section" id="reliability">
        <p class="eyebrow">05 / Reliability notes</p>
        <h2>What carries over to running systems.</h2>
        <div class="note-grid">
          ${p.reliability.map((r) => `<article class="note-card"><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></article>`).join('')}
        </div>
      </section>` : ''}

      ${p.media?.length || p.snippet ? `
      <section class="prose-section" id="evidence">
        <p class="eyebrow">06 / Evidence</p>
        <h2>${p.media?.length ? 'Artifacts from the repo.' : 'A look at the code.'}</h2>
        ${p.media?.length ? `<div class="media-grid${p.media.length === 1 || p.mediaLayout === 'stack' ? ' media-grid--single' : ''}">${p.media.map((m) => mediaFigure(m, p.media.length === 1 || p.mediaLayout === 'stack')).join('')}</div>` : ''}
        ${p.snippet ? `
        <div class="snippet-block">
          <div class="snippet-head"><span class="mono">${esc(p.snippet.title)}</span><span class="mono snippet-lang">PYTHON / DJANGO</span></div>
          <pre class="code-block"><code>${esc(p.snippet.code)}</code></pre>
          <p class="figure-caption">${esc(p.snippet.caption)}</p>
        </div>` : ''}
      </section>` : ''}

      <section class="prose-section" id="next">
        <p class="eyebrow">07 / Next</p>
        <h2>What I would do next.</h2>
        <ol class="next-list">
          ${p.nextSteps.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ol>
      </section>

      ${p.credit ? `<p class="credit-note"><strong>Credit and scope.</strong> ${esc(p.credit)}</p>` : ''}
    </div>
  </div>

  <nav class="wrap project-pager" aria-label="More projects">
    <a class="pager-card" href="/projects/${prev.slug}/">
      <span class="mono">${icon('arrow', 'icon icon--sm icon--back')} Previous</span>
      <strong>${esc(prev.name)}</strong>
      <span>${esc(prev.category)}</span>
    </a>
    <a class="pager-card pager-card--next" href="/projects/${next.slug}/">
      <span class="mono">Next ${icon('arrow', 'icon icon--sm')}</span>
      <strong>${esc(next.name)}</strong>
      <span>${esc(next.category)}</span>
    </a>
  </nav>
</main>`;

  return layout({
    title: `${p.name} — ${p.category} project`,
    description: p.cardSummary,
    path: `/projects/${p.slug}/`,
    active: 'projects',
    bodyClass: `page-project page-project--${p.slug}`,
    content,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/projects/' },
          { name: p.name, path: `/projects/${p.slug}/` },
        ]),
        {
          '@type': 'CreativeWork',
          name: p.name,
          headline: p.h1,
          description: p.cardSummary,
          url: `${site.url}/projects/${p.slug}/`,
          author: { '@type': 'Person', name: site.name },
          dateCreated: p.period,
          keywords: p.stack.join(', '),
          ...(p.repo ? { codeRepository: p.repo } : {}),
        },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// Experience page
// ---------------------------------------------------------------------------
export function experiencePage() {
  const e = experienceData;
  const content = `
<main id="main">
  <header class="page-hero wrap">
    <p class="eyebrow">${esc(e.eyebrow)}</p>
    <h1>${esc(e.h1)}</h1>
    <p class="page-lead">${esc(e.lead)}</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="${site.cvPath}" download>${icon('download', 'icon icon--sm')} Download CV (PDF)</a>
      <a class="btn" href="#certifications">${icon('shield', 'icon icon--sm')} Certifications &amp; training</a>
      <a class="btn" href="${site.certificatePath}">${icon('file', 'icon icon--sm')} HRDF certificate (PDF)</a>
    </div>
  </header>

  <div class="wrap cv-layout">
    <div class="cv-main">
      <section class="cv-section" id="summary">
        <p class="eyebrow">01 / Summary</p>
        <h2>Software, automation and autonomous systems.</h2>
        ${e.summary.map((s) => `<p class="lead-p">${esc(s)}</p>`).join('')}
      </section>

      <section class="cv-section" id="experience">
        <p class="eyebrow">02 / Experience &amp; training</p>
        <h2>Where the work happened.</h2>
        ${e.roles
          .map(
            (r) => `
        <article class="role-card">
          <div class="role-head">
            <div><h3>${esc(r.title)}</h3><p class="role-org">${esc(r.org)} · ${esc(r.place)}</p></div>
            <span class="role-date mono">${esc(r.period)}</span>
          </div>
          <ul class="bullet-list">${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <p class="role-evidence"><span class="mono">EVIDENCE</span> <a class="text-link" href="${r.evidence.href}">${esc(r.evidence.label)} ${icon('arrow', 'icon icon--sm')}</a><span class="role-evidence-note">${esc(r.evidence.note)}</span></p>
        </article>`,
          )
          .join('')}
      </section>

      <section class="cv-section" id="education">
        <p class="eyebrow">03 / Education</p>
        <h2>Degree and graduation project.</h2>
        <article class="role-card">
          <div class="role-head">
            <div><h3>${esc(e.education.degree)}</h3><p class="role-org">${esc(e.education.org)} · ${esc(e.education.place)}</p></div>
            <span class="role-date mono">${esc(e.education.period)}</span>
          </div>
          <ul class="bullet-list">
            <li>${esc(e.education.project)} <a class="text-link text-link--inline" href="${e.education.projectHref}">Read the project page ${icon('arrow', 'icon icon--sm')}</a></li>
          </ul>
        </article>
      </section>

      <section class="cv-section" id="certifications">
        <p class="eyebrow">04 / Certifications &amp; training</p>
        <h2>Certificates, hosted and checkable.</h2>
        <p class="lead-p">Four certificate PDFs and one bootcamp training record. Each card links to the document or the issuer’s verification page, so nothing here is a claim without a source.</p>
        <div class="cred-grid">
          ${credentials
            .map((c) => {
              const media = c.image
                ? `<a class="cred-media" href="${c.pdf}" target="_blank" rel="noopener" aria-label="Open ${esc(c.title)} certificate PDF"><img src="${c.image}" alt="${esc(c.imageAlt)}" width="${c.width}" height="${c.height}" loading="lazy" decoding="async"></a>`
                : `<div class="cred-media cred-media--text"><span class="cred-placeholder">${icon('shield')}<span class="mono">${esc(c.issuerShort)}</span></span></div>`;
              const links = [
                c.pdf ? `<a class="text-link" href="${c.pdf}" target="_blank" rel="noopener">View PDF ${icon('arrow-up-right', 'icon icon--sm')}</a>` : '',
                c.verify ? `<a class="text-link" href="${c.verify}" target="_blank" rel="noopener">${esc(c.verifyLabel)} ${icon('arrow-up-right', 'icon icon--sm')}</a>` : '',
                c.evidenceHref ? `<a class="text-link" href="${c.evidenceHref}">${esc(c.evidenceLabel)} ${icon('arrow', 'icon icon--sm')}</a>` : '',
              ]
                .filter(Boolean)
                .join('');
              return `
          <article class="cred-card" id="cred-${c.id}">
            ${media}
            <div class="cred-body">
              <div class="card-top"><span class="mono">${esc(c.issuerShort)} / ${esc(c.date).toUpperCase()}</span><span class="pill pill--${c.tone}"><i class="dot" aria-hidden="true"></i>${esc(c.badge)}</span></div>
              <h3>${esc(c.title)}</h3>
              <p class="cred-sub">${esc(c.subtitle)} · ${esc(c.issuer)}</p>
              <p class="cred-detail">${esc(c.detail)}</p>
              <div class="cred-links">${links}${c.pdfSize ? `<span class="cred-size mono">${esc(c.pdfSize)}</span>` : ''}</div>
            </div>
          </article>`;
            })
            .join('')}
        </div>
      </section>

      <section class="cv-section" id="skills">
        <p class="eyebrow">05 / Skills</p>
        <h2>What I work with.</h2>
        <dl class="skill-dl">
          ${e.skillGroups.map((g) => `<div><dt class="mono">${esc(g.label)}</dt><dd>${esc(g.items)}</dd></div>`).join('')}
        </dl>
      </section>

      <section class="cv-section" id="principles">
        <p class="eyebrow">06 / How I work</p>
        <h2>Four habits, with evidence.</h2>
        <div class="note-grid">
          ${e.principles.map((pr) => `<a class="note-card note-card--link" href="${pr.href}"><h3>${esc(pr.title)}</h3><p>${esc(pr.body)}</p><span class="mono note-link">See evidence ${icon('arrow', 'icon icon--sm')}</span></a>`).join('')}
        </div>
      </section>

      <section class="cv-section" id="languages">
        <p class="eyebrow">07 / Languages &amp; notes</p>
        <h2>Languages.</h2>
        <p class="lead-p">${esc(e.languages)}</p>
        <div class="cv-notes">
          ${e.extra.map((n) => `<p class="prose-note">${esc(n)}</p>`).join('')}
          <p class="prose-note">The CV PDF hosted here is the latest version (Riyadh header). The HRDF certificate records the training dates 3 Sep 2025 – 2 Mar 2026 and the training title مصمم برامج, while the CV uses Software Developer Trainee.</p>
        </div>
      </section>
    </div>

    <aside class="cv-aside" aria-label="CV downloads and quick facts">
      <div class="aside-card">
        <p class="mono aside-title">DOWNLOAD</p>
        <a class="aside-download" href="${site.cvPath}" download><span>${icon('file', 'icon icon--sm')} Latest CV</span><span class="mono">PDF · 148 KB</span></a>
        <a class="aside-download" href="#certifications"><span>${icon('shield', 'icon icon--sm')} Certifications &amp; training</span><span class="mono">4 PDFs</span></a>
        <a class="aside-download" href="${site.certificatePath}"><span>${icon('file', 'icon icon--sm')} HRDF certificate</span><span class="mono">PDF · 705 KB</span></a>
      </div>
      <div class="aside-card">
        <p class="mono aside-title">AT A GLANCE</p>
        <dl class="aside-dl">
          <div><dt>Based</dt><dd>Riyadh, Saudi Arabia</dd></div>
          <div><dt>Open to</dt><dd>Software, automation, UAV &amp; robotics software; reliability-minded roles</dd></div>
          <div><dt>Notice period</dt><dd>Immediate</dd></div>
          <div><dt>Languages</dt><dd>Arabic (native), English (fluent, STEP 87)</dd></div>
        </dl>
      </div>
      <div class="aside-card">
        <p class="mono aside-title">CONTACT</p>
        <a class="aside-link" href="mailto:${site.email}">${icon('mail', 'icon icon--sm')} ${esc(site.email)}</a>
        <a class="aside-link" href="tel:${site.phoneHref}">${esc(site.phone)}</a>
        <a class="aside-link" href="${site.linkedin}">${icon('linkedin', 'icon icon--sm')} LinkedIn</a>
        <a class="aside-link" href="${site.github}">${icon('github', 'icon icon--sm')} GitHub</a>
      </div>
    </aside>
  </div>
</main>`;

  return layout({
    title: 'Experience',
    description:
      'Khalid Alomar’s experience, education and certificates: Qassim University traineeship (2025–26), Tuwaiq Academy unmanned systems (2026), BSc Computer Science, plus HRDF, SDAIA and Udemy certificate PDFs.',
    path: '/experience/',
    active: 'experience',
    bodyClass: 'page-experience',
    content,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Experience', path: '/experience/' },
        ]),
        {
          '@type': 'ProfilePage',
          name: 'Experience — Khalid Alomar',
          url: `${site.url}/experience/`,
        },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// Reliability page
// ---------------------------------------------------------------------------
function statusPanel() {
  return `
<div class="status-panel" data-live-panel id="status">
  <div class="status-head">
    <div>
      <p class="mono status-kicker">LIVE SYNTHETIC STATUS</p>
      <h2 data-status-heading>Checking live status…</h2>
      <p class="status-sub" data-status-sub>Loading the committed check history. If nothing appears, the first scheduled check has not run yet.</p>
    </div>
    <span class="pill pill--neutral" data-status-pill><i class="dot" aria-hidden="true"></i>Loading</span>
  </div>
  <div class="status-bars" data-status-bars role="img" aria-label="Recent synthetic checks"></div>
  <div class="status-legend mono"><span><i class="legend-dot legend-dot--ok"></i>Pass</span><span><i class="legend-dot legend-dot--fail"></i>Fail</span><span data-status-count>No checks loaded</span></div>
  <dl class="status-metrics">
    <div><dt class="mono">MEASURED AVAILABILITY · 30D</dt><dd><span class="status-big num" data-metric-availability>—</span><span class="status-small" data-metric-availability-note>Waiting for checks</span></dd></div>
    <div><dt class="mono">p95 SLOWEST PAGE</dt><dd><span class="status-big num" data-metric-p95>—</span><span class="status-small" data-metric-p95-note>Waiting for checks</span></dd></div>
    <div><dt class="mono">TLS CERTIFICATE</dt><dd><span class="status-big num" data-metric-tls>—</span><span class="status-small" data-metric-tls-note>Days remaining</span></dd></div>
    <div><dt class="mono">LAST CHECK</dt><dd><span class="status-big num" data-metric-last>—</span><span class="status-small" data-metric-last-note>UTC</span></dd></div>
  </dl>
  <p class="status-live-links mono" data-status-pages></p>
  <noscript><p class="status-noscript">Live status needs JavaScript. The raw history is committed at <a href="/status/history.json">/status/history.json</a>.</p></noscript>
</div>`;
}

export function reliabilityPage() {
  const r = reliability;
  const content = `
<main id="main">
  <header class="page-hero wrap">
    <p class="eyebrow">${esc(r.eyebrow)} / Applied practice</p>
    <h1>${esc(r.h1)}</h1>
    <p class="page-lead">${esc(r.lead)}</p>
    <p class="scope-note">${icon('shield', 'icon icon--sm')} ${esc(r.disclaimer)}</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="#status">${icon('activity', 'icon icon--sm')} Jump to live status</a>
      <a class="btn" href="${r.runbook.href}">${icon('file', 'icon icon--sm')} Full runbook on GitHub</a>
    </div>
  </header>

  <section class="section section--tight">
    <div class="wrap">
      ${statusPanel()}
    </div>
  </section>

  <section class="section section--soft" id="objectives">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">01 / Objectives</p><h2>Service level objectives.</h2></div>
        <p class="section-lead">Targets are written down before the measurement. The first two have an error budget; the last two are hard invariants enforced by CI.</p>
      </header>
      <div class="table-wrap">
        <table class="slo-table">
          <thead><tr><th scope="col">Objective</th><th scope="col">Indicator</th><th scope="col">Target</th><th scope="col">Error budget</th><th scope="col">How it is measured</th></tr></thead>
          <tbody>
            ${r.objectives
              .map(
                (o) => `<tr><th scope="row">${esc(o.name)}</th><td>${esc(o.sli)}</td><td><strong>${esc(o.target)}</strong></td><td>${esc(o.budget)}</td><td>${esc(o.measurement)}</td></tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
      <div class="budget-policy">
        <p class="mono budget-title">ERROR BUDGET POLICY</p>
        <p>${esc(r.runbook.errorBudgetPolicy)}</p>
      </div>
    </div>
  </section>

  <section class="section" id="pipeline">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">02 / Change management</p><h2>The loop from edit to live.</h2></div>
        <p class="section-lead">No change goes straight to the live site. Source, built HTML and status data all live in one public repo, so the running system can be inspected after the fact.</p>
      </header>
      <ol class="pipeline-grid">
        ${r.pipeline.map((s) => `<li class="pipeline-step"><span class="mono pipeline-num">${esc(s.step)}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></li>`).join('')}
      </ol>
      <div class="command-row">
        <code>npm run build</code><span class="mono">→</span><code>npm test</code><span class="mono">→</span><code>npm run check</code><span class="mono">→</span><code>git push</code><span class="mono">→</span><code>GitHub Pages</code>
      </div>
    </div>
  </section>

  <section class="section section--soft" id="architecture">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">03 / Cloud &amp; network</p><h2>What happens when you load this page.</h2></div>
        <p class="section-lead">The site is static and served from GitHub’s CDN. That removes a server to patch, but it also removes some controls: custom headers and cache TTLs are GitHub’s, not mine.</p>
      </header>
      <div class="req-flow">
        ${r.requestPath.map((s, i) => `<div class="req-node"><span class="mono req-num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></div>`).join('')}
      </div>
      <div class="network-grid">
        <div class="table-wrap">
          <table class="header-table">
            <caption class="mono">OBSERVED RESPONSE HEADERS · LIVE SITE</caption>
            <thead><tr><th scope="col">Header</th><th scope="col">Value</th></tr></thead>
            <tbody>${r.measuredHeaders.map((h) => `<tr><td><code>${esc(h.header)}</code></td><td>${esc(h.value)}</td></tr>`).join('')}</tbody>
          </table>
          <p class="figure-caption">${esc(r.measuredNote)}</p>
        </div>
        <div class="network-side">
          <h3>What I control</h3>
          <ul class="tick-list">
            <li>Static file set, HTML size and asset weight</li>
            <li>Content-hashed CSS/JS URLs and self-hosted fonts</li>
            <li>Meta CSP, referrer policy, security.txt</li>
            <li>Build, test and check scripts in CI</li>
            <li>Synthetic checks written as code</li>
          </ul>
          <h3>What GitHub controls</h3>
          <ul class="tick-list tick-list--muted">
            <li>Edge PoPs, TLS termination and HSTS</li>
            <li><code>Cache-Control: max-age=600</code> and compression</li>
            <li>Page build queue and platform availability</li>
            <li>No custom response headers on Pages</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="controls">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">04 / Controls</p><h2>What is actually enforced.</h2></div>
        <p class="section-lead">These are not aspirations; each one maps to a check in <code>scripts/check.mjs</code> or a workflow in <code>.github/workflows</code>.</p>
      </header>
      <div class="note-grid note-grid--three">
        ${r.controls.map((c) => `<article class="note-card"><h3>${esc(c.title)}</h3><p>${esc(c.body)}</p></article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section section--soft" id="monitoring">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">05 / Monitoring</p><h2>How the synthetic check works.</h2></div>
        <p class="section-lead">A scheduled GitHub Action runs <code>scripts/uptime-check.mjs</code> twice an hour. It fetches five pages, checks for a unique marker on each, and appends one compact result to <code>status/history.json</code>.</p>
      </header>
      <div class="monitor-grid">
        <div class="monitor-card">
          <p class="mono">EVERY 30 MINUTES</p>
          <h3>Five pages, three signals</h3>
          <ul class="tick-list">
            <li>HTTP 200 within a 15-second timeout, retried once</li>
            <li>Expected page marker present, catching soft 404s</li>
            <li>Latency per page and TLS days remaining</li>
          </ul>
        </div>
        <div class="monitor-card">
          <p class="mono">STORED IN GIT</p>
          <h3>History anyone can audit</h3>
          <ul class="tick-list">
            <li>Last 30 days of checks in <code>status/history.json</code></li>
            <li>Latest per-page result in <code>status/latest.json</code></li>
            <li>Each update is a commit by github-actions[bot]</li>
          </ul>
        </div>
        <div class="monitor-card">
          <p class="mono">HONEST LIMITS</p>
          <h3>What this is not</h3>
          <ul class="tick-list tick-list--muted">
            <li>Not real-user monitoring; no users are tracked</li>
            <li>One runner region, scheduled by GitHub, sometimes delayed</li>
            <li>Not independent of GitHub’s own infrastructure</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="runbook">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">06 / Runbook</p><h2>What to do when it breaks.</h2></div>
        <p class="section-lead">${esc(r.runbook.intro)} The full document also covers ownership, external link reviews and postmortem format.</p>
      </header>
      <div class="runbook-list">
        ${r.runbook.items.map((it) => `<details class="runbook-item"><summary><span>${esc(it.title)}</span>${icon('arrow', 'icon icon--sm')}</summary><p>${esc(it.body)}</p></details>`).join('')}
      </div>
      <p class="section-foot"><a class="text-link" href="${r.runbook.href}">Read the full runbook on GitHub ${icon('arrow-up-right', 'icon icon--sm')}</a></p>
    </div>
  </section>

  <section class="section section--soft" id="limits">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">07 / Limits &amp; next</p><h2>What this page does not prove.</h2></div>
        <p class="section-lead">Reliability practice is only credible if it states its own gaps. These are the ones I know about.</p>
      </header>
      <ul class="limits-list">
        ${r.limits.map((l) => `<li>${icon('minus', 'icon icon--sm')}<span>${esc(l)}</span></li>`).join('')}
      </ul>
    </div>
  </section>
</main>`;

  return layout({
    title: 'Reliability',
    description:
      'How Khalid Alomar’s portfolio site is operated: SLOs and error budgets, CI quality gates, 30-minute synthetic checks stored in git, a public runbook, and the honest limits of GitHub Pages.',
    path: '/reliability/',
    active: 'reliability',
    bodyClass: 'page-reliability',
    content,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Reliability', path: '/reliability/' },
        ]),
        {
          '@type': 'TechArticle',
          headline: 'How this site is run',
          description: 'SRE practices applied to a static portfolio site.',
          url: `${site.url}/reliability/`,
          author: { '@type': 'Person', name: site.name },
        },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// Contact page
// ---------------------------------------------------------------------------
export function contactPage() {
  const c = contact;
  const content = `
<main id="main">
  <header class="page-hero wrap">
    <p class="eyebrow">${esc(c.eyebrow)}</p>
    <h1>${esc(c.h1)}</h1>
    <p class="page-lead">${esc(c.lead)}</p>
  </header>

  <section class="section section--tight">
    <div class="wrap contact-grid">
      <div class="contact-primary">
        <p class="mono contact-label">EMAIL</p>
        <a class="contact-email" href="mailto:${site.email}">${esc(site.email)}</a>
        <div class="btn-row">
          <button class="btn btn--primary" type="button" data-copy="${esc(site.email)}">${icon('copy', 'icon icon--sm')} <span data-copy-label>Copy email</span></button>
          <a class="btn" href="mailto:${site.email}">${icon('mail', 'icon icon--sm')} Open mail app</a>
        </div>
        <p class="prose-note">Best for role details, project questions or a CV request. I’m happy to point you to the relevant dossier.</p>
      </div>
      <div class="contact-side">
        <div class="contact-card">
          <p class="mono contact-label">PHONE</p>
          <a href="tel:${site.phoneHref}">${esc(site.phone)}</a>
        </div>
        <div class="contact-card">
          <p class="mono contact-label">LOCATION</p>
          <p>${esc(site.location)}</p>
          <span class="muted">Open to roles across Saudi Arabia and remote.</span>
        </div>
        <div class="contact-card">
          <p class="mono contact-label">ELSEWHERE</p>
          <div class="contact-links">
            <a href="${site.github}">${icon('github', 'icon icon--sm')} GitHub ${icon('arrow-up-right', 'icon icon--sm')}</a>
            <a href="${site.linkedin}">${icon('linkedin', 'icon icon--sm')} LinkedIn ${icon('arrow-up-right', 'icon icon--sm')}</a>
          </div>
        </div>
        <div class="contact-card">
          <p class="mono contact-label">CV &amp; CERTIFICATES</p>
          <div class="contact-links">
            <a href="${site.cvPath}" download>${icon('file', 'icon icon--sm')} Latest CV (PDF)</a>
            <a href="/experience/#certifications">${icon('shield', 'icon icon--sm')} Certifications &amp; training · 4 PDFs</a>
            <a href="${site.certificatePath}">${icon('file', 'icon icon--sm')} HRDF certificate (PDF)</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="wrap">
      <header class="section-head">
        <div><p class="eyebrow">What I’m looking for</p><h2>Roles where this work fits.</h2></div>
        <p class="section-lead">I’m early in my career and I’m not going to pretend otherwise. These are the lanes where my projects and training are real evidence.</p>
      </header>
      <ol class="role-fit-list">
        ${site.openTo.map((o, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span><p>${esc(o)}</p></li>`).join('')}
      </ol>
      <div class="contact-cta-actions">
        <a class="btn btn--primary" href="/projects/">See the project evidence ${icon('arrow', 'icon icon--sm')}</a>
        <a class="btn" href="/reliability/">How this site is run</a>
      </div>
    </div>
  </section>
</main>`;

  return layout({
    title: 'Contact',
    description:
      'Contact Khalid Alomar in Riyadh, Saudi Arabia: email, phone, GitHub, LinkedIn, CV and HRDF certificate. Open to software, automation and UAV/robotics software roles.',
    path: '/contact/',
    active: 'contact',
    bodyClass: 'page-contact',
    content,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        defaultPersonLd(),
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ]),
        { '@type': 'ContactPage', name: 'Contact — Khalid Alomar', url: `${site.url}/contact/` },
      ],
    },
  });
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------
export function notFoundPage() {
  const content = `
<main id="main" class="not-found">
  <div class="wrap not-found-inner">
    <p class="eyebrow">404 / Not found</p>
    <h1>That page never made it to main.</h1>
    <p class="page-lead">The URL is wrong, or the page moved. The useful stuff is one click away.</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="/">Back to home ${icon('arrow', 'icon icon--sm')}</a>
      <a class="btn" href="/projects/">Browse the work</a>
    </div>
    <p class="not-found-links mono"><a href="/projects/">Work</a> · <a href="/experience/">Experience</a> · <a href="/reliability/">Reliability</a> · <a href="/contact/">Contact</a></p>
  </div>
</main>`;
  return layout({
    title: 'Page not found',
    description: 'Page not found. Browse the project dossiers, experience record or contact page.',
    path: '/404.html',
    active: '',
    bodyClass: 'page-404',
    content,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Page not found' },
  });
}
