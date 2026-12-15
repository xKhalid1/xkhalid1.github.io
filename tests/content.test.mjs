import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  site,
  home,
  stats,
  profileCard,
  stackGroups,
  timeline,
  experiencePage,
  credentials,
  projects,
  projectBySlug,
  reliability,
  contact,
} from '../src/content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const allContent = JSON.stringify({
  site,
  home,
  stats,
  profileCard,
  stackGroups,
  timeline,
  experiencePage,
  credentials,
  projects,
  reliability,
  contact,
});

test('site identity matches the latest CV', () => {
  assert.equal(site.name, 'Khalid Alomar');
  assert.equal(site.email, 'khalidalomar25@gmail.com');
  assert.equal(site.phone, '+966 58 200 5216');
  assert.equal(site.location, 'Riyadh, Saudi Arabia');
  assert.equal(site.github, 'https://github.com/xKhalid1');
  assert.equal(site.linkedin, 'https://www.linkedin.com/in/khalidalomar25');
  assert.equal(site.cvPath, '/assets/cv/Khalid_Alomar_CV.pdf');
});

test('projects are ordered, complete and uniquely addressable', () => {
  assert.equal(projects.length, 6);
  assert.deepEqual(
    projects.map((p) => p.slug),
    ['wingbreaker', 'pothole-inspection', 'drone-detection', 'quran-translation', 'campus-workflows', 'django-library'],
  );
  assert.deepEqual(
    projects.map((p) => p.order),
    [1, 2, 3, 4, 5, 6],
  );
  for (const p of projects) {
    assert.ok(p.name && p.h1 && p.summary && p.cardSummary, `${p.slug}: missing core copy`);
    assert.ok(['ok', 'warn', 'info', 'neutral'].includes(p.status.tone), `${p.slug}: bad status tone`);
    assert.ok(p.honest.works.length >= 2, `${p.slug}: needs at least two evidenced points`);
    assert.ok(p.honest.limits.length >= 2, `${p.slug}: needs at least two limits`);
    assert.ok(p.nextSteps.length >= 2, `${p.slug}: needs next steps`);
    assert.ok(p.stack.length >= 4, `${p.slug}: needs a stack list`);
    if (p.repo) assert.match(p.repo, /^https:\/\/github\.com\/xKhalid1\//);
  }
  assert.equal(Object.keys(projectBySlug).length, 6);
});

test('Wingbreaker page keeps the perception limitation explicit', () => {
  const p = projectBySlug.wingbreaker;
  assert.match(p.status.label, /perception open/i);
  assert.match(p.honest.limits.join(' '), /Perception is not solved/i);
  assert.match(p.honest.limits.join(' '), /no weapon code|simulated/i);
  assert.match(p.cardSummary, /detector does not yet/i);
  assert.match(p.credit, /Forked from Ziyadalshrani507\/Wing_Braker_UAV/);
});

test('pothole project is not called the capstone and does not claim a live flight', () => {
  const p = projectBySlug['pothole-inspection'];
  const text = JSON.stringify(p).toLowerCase();
  assert.ok(!text.includes('capstone'), 'pothole project should not be called the capstone');
  assert.match(p.honest.limits.join(' '), /No measured accuracy or speed/i);
  assert.match(p.honest.limits.join(' '), /recording/i);
  assert.match(p.honest.limits.join(' '), /not been flown on a real aircraft|No end-to-end flight test/i);
});

test('YOLO page reports the real training run numbers and the weaker metric', () => {
  const m = Object.fromEntries(projectBySlug['drone-detection'].metrics.map((x) => [x.label, x.value]));
  assert.deepEqual(m, { 'mAP@0.50': '0.970', 'mAP@0.50:0.95': '0.600', Precision: '0.953', Recall: '0.954' });
  assert.match(projectBySlug['drone-detection'].honest.limits.join(' '), /One validation split, no held-out test set/i);
});

test('experience dates and facts match the CV and certificate', () => {
  const [qassim, tuwaiq] = experiencePage.roles;
  assert.equal(qassim.org, 'Qassim University');
  assert.equal(qassim.period, 'Sep 2025 – Mar 2026');
  assert.match(qassim.evidence.note, /3 Sep 2025 – 2 Mar 2026/);
  assert.equal(tuwaiq.org, 'Tuwaiq Academy');
  assert.equal(tuwaiq.period, 'May 2026 – Sep 2026');
  assert.equal(experiencePage.education.degree, 'Bachelor of Computer Science');
  assert.equal(experiencePage.education.period, 'Jul 2019 – Jun 2025');
  assert.equal(experiencePage.languages, 'Arabic — native · English — fluent (STEP 87)');
  assert.ok(experiencePage.skillGroups.some((g) => g.items.includes('ROS 2')));
  assert.ok(experiencePage.skillGroups.some((g) => g.items.includes('GravityFlow')));
});

test('credentials match the certificate PDFs found on disk', () => {
  assert.deepEqual(
    credentials.map((c) => c.id),
    ['hrdf', 'sdai-ai', 'udemy-android-kotlin', 'udemy-web-development', 'tuwaiq'],
  );

  const byId = Object.fromEntries(credentials.map((c) => [c.id, c]));

  // HRDF: On-the-Job Training Certificate, issued 14 Mar 2026 for training 3 Sep 2025 – 2 Mar 2026.
  assert.equal(byId.hrdf.isoDate, '2026-03-14');
  assert.match(byId.hrdf.issuer, /Human Resources Development Fund \(HRDF\)/);
  assert.match(byId.hrdf.title, /On-the-Job Training Certificate/);

  // SDAIA: Fundamentals of Artificial Intelligence, 8 July 2025.
  assert.equal(byId['sdai-ai'].isoDate, '2025-07-08');
  assert.equal(byId['sdai-ai'].title, 'Fundamentals of Artificial Intelligence');
  assert.match(byId['sdai-ai'].issuer, /Saudi Data and AI Authority \(SDAIA\)/);

  // Udemy Android 14 & Kotlin masterclass, 19 Aug 2024, 66.5 hours.
  assert.equal(byId['udemy-android-kotlin'].isoDate, '2024-08-19');
  assert.equal(byId['udemy-android-kotlin'].title, 'The Complete Android 14 & Kotlin Development Masterclass');
  assert.match(byId['udemy-android-kotlin'].subtitle, /66\.5 total hours/);
  assert.equal(byId['udemy-android-kotlin'].verify, 'https://ude.my/UC-9552715f-79f2-4e16-800d-46295aba570f');

  // Udemy web development bootcamp, 29 Jul 2024, 61.5 hours. This is Udemy, not SDAIA.
  assert.equal(byId['udemy-web-development'].isoDate, '2024-07-29');
  assert.equal(byId['udemy-web-development'].title, 'The Complete 2024 Web Development Bootcamp');
  assert.match(byId['udemy-web-development'].subtitle, /61\.5 total hours/);
  assert.match(byId['udemy-web-development'].issuer, /^Udemy/);
  assert.equal(byId['udemy-web-development'].verify, 'https://ude.my/UC-b2daa986-7442-46fc-95f6-b9d9e0afc695');

  // Tuwaiq: training completed, no certificate PDF claimed.
  assert.equal(byId.tuwaiq.pdf, null);
  assert.equal(byId.tuwaiq.isoDate, null);
  assert.equal(byId.tuwaiq.evidenceHref, '/projects/wingbreaker/');

  for (const c of credentials) {
    if (!c.pdf) continue;
    assert.ok(c.pdf.startsWith('/assets/certs/'), `${c.id}: PDF path`);
    assert.ok(existsSync(path.join(ROOT, 'src', 'static', c.pdf)), `${c.id}: PDF missing from static assets`);
    assert.ok(existsSync(path.join(ROOT, 'src', 'static', c.image)), `${c.id}: preview image missing`);
    assert.ok(c.imageAlt && c.imageAlt.length > 30, `${c.id}: preview needs meaningful alt text`);
    assert.ok(c.width > 0 && c.height > 0, `${c.id}: preview needs dimensions`);
    assert.ok(c.pdfSize && c.detail, `${c.id}: PDF size label and detail required`);
  }
  assert.ok(existsSync(path.join(ROOT, 'assets/certs/SDAIA_Fundamentals_of_AI.pdf')));
  assert.ok(existsSync(path.join(ROOT, 'assets/certs/Udemy_Android_Kotlin_Masterclass.pdf')));
  assert.ok(existsSync(path.join(ROOT, 'assets/certs/Udemy_Web_Development_Bootcamp.pdf')));
});

test('reliability content states objectives, honest limits and ownership', () => {
  const text = JSON.stringify(reliability).toLowerCase();
  assert.match(reliability.lead, /haven't worked as a site reliability engineer/i);
  assert.ok(reliability.objectives.some((o) => o.target.includes('99.9%')));
  assert.ok(reliability.objectives.some((o) => o.budget.includes('43 min 12 s')));
  assert.ok(reliability.objectives.some((o) => o.target.includes('800 ms')));
  assert.ok(reliability.limits.some((l) => /third-party dependency/i.test(l)));
  assert.ok(reliability.limits.some((l) => /targets are objectives, not a history/i.test(l)));
  assert.ok(reliability.measuredHeaders.some((h) => h.header === 'strict-transport-security'));
  assert.ok(!text.includes('100% uptime'));
});

test('contact and home copy stays plain and free of banned claims', () => {
  const text = allContent.toLowerCase();
  for (const banned of [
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
  ]) {
    assert.ok(!text.includes(banned), `banned phrase in content: ${banned}`);
  }
  assert.match(contact.h1, /Let’s talk/);
  assert.ok(home.lead.includes('run this site like a small production service'));
});
