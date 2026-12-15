# xkhalid1.github.io

Source and built output for **[Khalid Alomar's portfolio](https://xkhalid1.github.io/)**.

A clean, static site with zero runtime dependencies: four substantial projects, a CV record, five hosted certificate PDFs, and a simple public status page.

## What is here

| Path | What it is |
|---|---|
| `src/content.mjs` | Every claim and page section, in one file |
| `src/templates.mjs` | HTML layout and page templates |
| `src/static/` | CSS, JS, self-hosted fonts, images, CV and certificate PDFs |
| `scripts/build.mjs` | Zero-dependency generator: source → HTML at repo root |
| `scripts/check.mjs` | Built-site checks: links, metadata, assets, weights, retired words |
| `scripts/uptime-check.mjs` | Scheduled check for five pages; updates `status/*.json` |
| `tests/content.test.mjs` | Content checks (dates, metrics, certificate files) |
| `.github/workflows/` | Build/test/check on push; scheduled status check |
| `status/` | Latest and 30-day history of site checks (JSON), plus the generated status page |

Generated output (`index.html`, `404.html`, `projects/`, `experience/`, `status/index.html`, `contact/`, `assets/`, sitemap, robots, manifest, `.well-known/`) is committed at the repo root because GitHub Pages serves this branch directly. Do not edit generated HTML by hand; edit `src/` and rebuild.

Operating notes and incident procedures are kept private and are not part of this repository.

## Pages

- `/` — profile, selected work, stack with linked proof, timeline, contact
- `/projects/` — the four project pages
  - `/projects/wingbreaker/` — ROS 2 + PX4 + Gazebo counter-UAV mission stack
  - `/projects/pothole-inspection/` — YOLO + Gazebo pothole inspection loop
  - `/projects/drone-detection/` — YOLO26n training run with validation metrics and sample predictions
  - `/projects/quran-translation/` — Quran OCR and translation: Flask web app + Flutter project repo
- `/experience/` — CV record, skills, and five hosted certificate PDFs (Tuwaiq, HRDF, SDAIA, two Udemy)
- `/status/` — public site status (latest check, recent availability, response time, TLS expiry)
- `/contact/` — email, phone, LinkedIn, GitHub, CV and certificates

## Local commands

Requires Node.js 20 or newer. There is nothing to install.

```bash
npm run build       # regenerate HTML, assets, sitemap, robots, manifest, security.txt
npm test            # content checks
npm run check       # built-site checks and size budgets
npm run verify      # build + test + check
npm run serve       # preview at http://127.0.0.1:4173
node scripts/uptime-check.mjs --dry-run   # check the live site, write nothing
```

## How it is published

- Push to `main`. CI runs build, tests, built-site checks and a drift check; then GitHub Pages publishes the root of `main`.
- The status check runs on a schedule, checks five pages for HTTP 200 and a page marker, and commits `status/latest.json` and `status/history.json`. The `/status/` page reads those files.
- Rollback: revert the bad commit on `main` and push; the built HTML is in git, so the previous state returns.

## Content notes

- Only real, checkable material is listed. The five certificate PDFs are unedited originals and are hosted under `assets/certs/`.
- Tuwaiq Academy: Unmanned Systems Technologies Bootcamp, 267 training hours, 3 May – 3 Sep 2026, issued 6 Sep 2026. The ID number is redacted in the hosted copy.
- The two Udemy certificates print the name as “Khaled Alomar”, a spelling variant used by Udemy at the time. Their verification URLs are printed on the certificates and linked from `/experience/#certifications`.
- The Flutter repo for the Quran project is currently the Android project scaffold; the Flask web app is the public implementation.

## Credits

- Wingbreaker is a fork of [Ziyadalshrani507/Wing_Braker_UAV](https://github.com/Ziyadalshrani507/Wing_Braker_UAV), Apache-2.0. Fork-specific work is described on the project page and in the repo.
- Design system inspired by the clean product-UI patterns of [Inspicado](https://inspicado.com/); built originally for this site.
- Fonts: Inter and Geist Mono (SIL Open Font License), self-hosted via Fontsource files.
