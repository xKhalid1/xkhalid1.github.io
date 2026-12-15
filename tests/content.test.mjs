import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  site,
  nav,
  home,
  profileCard,
  stackGroups,
  timeline,
  experiencePage,
  credentials,
  projects,
  projectBySlug,
  statusPage,
  contact,
} from '../src/content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allContent = JSON.stringify({
  site,
  nav,
  home,
  profileCard,
  stackGroups,
  timeline,
  experiencePage,
  credentials,
  projects,
  statusPage,
  contact,
});
const lowerContent = allContent.toLowerCase();

test('site identity matches the latest CV', () => {
  assert.equal(site.name, 'Khalid Alomar');
  assert.equal(site.email, 'khalidalomar25@gmail.com');
  assert.equal(site.phone, '+966 58 200 5216');
  assert.equal(site.location, 'Riyadh, Saudi Arabia');
  assert.equal(site.github, 'https://github.com/xKhalid1');
  assert.equal(site.linkedin, 'https://www.linkedin.com/in/khalidalomar25');
  assert.equal(site.cvPath, '/assets/cv/Khalid_Alomar_CV.pdf');
});

test('navigation is Work, Experience, Status, Contact — no public reliability page', () => {
  assert.deepEqual(
    nav.map((n) => [n.label, n.href, n.key]),
    [
      ['Work', '/projects/', 'projects'],
      ['Experience', '/experience/', 'experience'],
      ['Status', '/status/', 'status'],
      ['Contact', '/contact/', 'contact'],
    ],
  );
  assert.ok(!lowerContent.includes('/reliability'), 'no public reliability link');
  assert.ok(!lowerContent.includes('slo'), 'no SLO content in public data');
});

test('only four substantial projects remain, in order', () => {
  assert.deepEqual(
    projects.map((p) => p.slug),
    ['wingbreaker', 'pothole-inspection', 'drone-detection', 'quran-translation'],
  );
  assert.deepEqual(
    projects.map((p) => p.order),
    [1, 2, 3, 4],
  );
  for (const p of projects) {
    assert.ok(p.name && p.h1 && p.summary && p.cardSummary, `${p.slug}: missing core copy`);
    assert.ok(['ok', 'warn', 'info', 'neutral'].includes(p.status.tone), `${p.slug}: bad status tone`);
    assert.ok(p.facts.length >= 4, `${p.slug}: needs a complete fact sheet`);
    assert.ok(p.built.length >= 3, `${p.slug}: needs at least three built items`);
    assert.ok(p.stack.length >= 4, `${p.slug}: needs a stack list`);
    assert.ok(p.repo, `${p.slug}: needs a public repo`);
    assert.match(p.repo, /^https:\/\/github\.com\/xKhalid1\//);
    assert.equal(p.honest, undefined, `${p.slug}: no public honest-status block`);
    assert.equal(p.nextSteps, undefined, `${p.slug}: no public next-steps block`);
    assert.equal(p.reliability, undefined, `${p.slug}: no public reliability block`);
  }
  assert.equal(projectBySlug['campus-workflows'], undefined);
  assert.equal(projectBySlug['django-library'], undefined);
  assert.ok(!lowerContent.includes('campus-library'), 'Django coursework project removed');
});

test('Wingbreaker keeps its perception limitation inside the overview', () => {
  const p = projectBySlug.wingbreaker;
  assert.match(p.status.label, /perception open/i);
  assert.match(p.cardSummary, /detector does not yet/i);
  assert.match(p.overview, /1–2 px speck/i);
  assert.match(p.overview, /target perception is the open problem/i);
  assert.match(p.credit, /Forked from Ziyadalshrani507\/Wing_Braker_UAV/);
  assert.equal(p.built.length, 6);
  assert.equal(p.media.length, 3);
});

test('Pothole project is scoped honestly and not called the capstone', () => {
  const p = projectBySlug['pothole-inspection'];
  const text = JSON.stringify(p).toLowerCase();
  assert.ok(!text.includes('capstone'), 'pothole project should not be called the capstone');
  assert.match(p.facts.map((f) => f.value).join(' '), /no live-flight test/i);
  assert.match(p.overview, /pre-recorded video/i);
  assert.match(p.overview, /simulated pothole events in Gazebo/i);
});

test('YOLO page reports the real training run numbers', () => {
  const m = Object.fromEntries(projectBySlug['drone-detection'].metrics.map((x) => [x.label, x.value]));
  assert.deepEqual(m, { 'mAP@0.50': '0.970', 'mAP@0.50:0.95': '0.600', Precision: '0.953', Recall: '0.954' });
  assert.equal(projectBySlug['drone-detection'].media.length, 3);
});

test('Quran project links both public repos and states what each contains', () => {
  const p = projectBySlug['quran-translation'];
  assert.equal(p.repo, 'https://github.com/xKhalid1/ocrwebview');
  const hrefs = p.links.map((l) => l.href);
  assert.ok(hrefs.includes('https://github.com/xKhalid1/ocrwebview'));
  assert.ok(hrefs.includes('https://github.com/xKhalid1/QuranOCRFlutter'));
  assert.match(p.status.label, /public repos/i);
  const text = `${p.overview} ${p.built.map((b) => b.body).join(' ')}`;
  assert.match(text, /Flask/);
  assert.match(text, /TF-IDF/);
  assert.match(text, /SVM/);
  assert.match(text, /Quran\.com API/);
  assert.match(text, /project metadata/i);
  assert.match(p.facts.map((f) => f.value).join(' '), /no hosted live demo or accuracy benchmark/i);
});

test('experience dates and facts match the CV and certificates', () => {
  const [qassim, tuwaiq] = experiencePage.roles;
  assert.equal(qassim.org, 'Qassim University');
  assert.equal(qassim.period, 'Sep 2025 – Mar 2026');
  assert.match(qassim.certificate.note, /3 Sep 2025 – 2 Mar 2026/);
  assert.equal(qassim.certificate.href, '/assets/certs/HRDF_On_the_Job_Training_Certificate.pdf');
  assert.equal(tuwaiq.org, 'Tuwaiq Academy');
  assert.equal(tuwaiq.period, 'May 2026 – Sep 2026');
  assert.equal(tuwaiq.certificate.href, '/assets/certs/Tuwaiq_Unmanned_Systems_Bootcamp.pdf');
  assert.match(tuwaiq.certificate.note, /267 training hours/);
  assert.equal(experiencePage.education.degree, 'Bachelor of Computer Science');
  assert.equal(experiencePage.education.period, 'Jul 2019 – Jun 2025');
  assert.equal(experiencePage.languages, 'Arabic — native · English — fluent (STEP 87)');
  assert.equal(experiencePage.principles, undefined, 'no public principles section');
  assert.ok(experiencePage.skillGroups.some((g) => g.items.includes('ROS 2')));
  assert.ok(!JSON.stringify(experiencePage).toLowerCase().includes('programs designer'), 'no certificate title explanation');
});

test('all five credential PDFs and previews exist and match the files', () => {
  assert.deepEqual(
    credentials.map((c) => c.id),
    ['tuwaiq', 'hrdf', 'sdai-ai', 'udemy-android-kotlin', 'udemy-web-development'],
  );
  const byId = Object.fromEntries(credentials.map((c) => [c.id, c]));

  assert.equal(byId.tuwaiq.isoDate, '2026-09-06');
  assert.equal(byId.tuwaiq.title, 'Unmanned Systems Technologies Bootcamp');
  assert.match(byId.tuwaiq.subtitle, /267 training hours/);
  assert.match(byId.tuwaiq.issuer, /Tuwaiq Academy/);
  assert.equal(byId.tuwaiq.projectHref, '/projects/wingbreaker/');

  assert.equal(byId.hrdf.isoDate, '2026-03-14');
  assert.match(byId.hrdf.issuer, /Human Resources Development Fund \(HRDF\)/);
  assert.match(byId.hrdf.title, /On-the-Job Training Certificate/);

  assert.equal(byId['sdai-ai'].isoDate, '2025-07-08');
  assert.equal(byId['sdai-ai'].title, 'Fundamentals of Artificial Intelligence');
  assert.match(byId['sdai-ai'].issuer, /Saudi Data and AI Authority \(SDAIA\)/);

  assert.equal(byId['udemy-android-kotlin'].isoDate, '2024-08-19');
  assert.equal(byId['udemy-android-kotlin'].title, 'The Complete Android 14 & Kotlin Development Masterclass');
  assert.match(byId['udemy-android-kotlin'].subtitle, /66\.5 total hours/);
  assert.equal(byId['udemy-android-kotlin'].verify, 'https://ude.my/UC-9552715f-79f2-4e16-800d-46295aba570f');

  assert.equal(byId['udemy-web-development'].isoDate, '2024-07-29');
  assert.equal(byId['udemy-web-development'].title, 'The Complete 2024 Web Development Bootcamp');
  assert.match(byId['udemy-web-development'].subtitle, /61\.5 total hours/);
  assert.match(byId['udemy-web-development'].issuer, /^Udemy/);
  assert.equal(byId['udemy-web-development'].verify, 'https://ude.my/UC-b2daa986-7442-46fc-95f6-b9d9e0afc695');

  for (const c of credentials) {
    assert.ok(c.pdf && c.pdf.startsWith('/assets/certs/'), `${c.id}: PDF path`);
    assert.ok(existsSync(path.join(ROOT, 'src', 'static', c.pdf)), `${c.id}: PDF missing from static assets`);
    assert.ok(existsSync(path.join(ROOT, c.pdf)), `${c.id}: PDF missing from built output`);
    assert.ok(existsSync(path.join(ROOT, 'src', 'static', c.image)), `${c.id}: preview image missing`);
    assert.ok(c.imageAlt && c.imageAlt.length > 40, `${c.id}: preview needs meaningful alt text`);
    assert.ok(c.width > 0 && c.height > 0, `${c.id}: preview needs dimensions`);
    assert.ok(c.pdfSize && c.detail, `${c.id}: PDF size label and detail required`);
    assert.equal(c.isoDate.length, 10, `${c.id}: ISO date required`);
  }
});

test('status page is the only public operations surface', () => {
  assert.equal(statusPage.h1, 'Site status.');
  assert.match(statusPage.lead, /does not track visitors/i);
  assert.equal(statusPage.reliability, undefined);
});

test('public copy avoids retired words and unverified claims', () => {
  for (const banned of [
    'dossier',
    'evidence',
    'cookies',
    'trackers',
    'availability target',
    'runbook',
    'honest status',
    'what i would do next',
    'guaranteed',
    '100% uptime',
    'production-grade',
    'years of experience',
    'production experience',
    'seamless',
    'cutting-edge',
    'passionate',
    'sdaia full-stack',
    'lorem ipsum',
    '[value]',
    'tbd',
    'todo',
    'programs designer',
  ]) {
    assert.ok(!lowerContent.includes(banned), `retired word or banned phrase in public content: ${banned}`);
  }
  assert.match(contact.h1, /Let’s talk/);
  assert.ok(home.lead.includes('ship projects with the code and results left in the open'));
});
