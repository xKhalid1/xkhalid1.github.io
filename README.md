# xkhalid1.github.io

Source and built output for **[Khalid Alomar's portfolio](https://xkhalid1.github.io/)**.

A static site with zero runtime dependencies, six project dossiers, a downloadable CV and four hosted certificate PDFs (HRDF, SDAIA, and two Udemy certificates), and an operating model applied to the site itself: SLOs, CI gates, synthetic checks stored in git, and a public runbook.

## What is here

| Path | What it is |
|---|---|
| `src/content.mjs` | Every claim and page section, in one file |
| `src/templates.mjs` | HTML layout and page templates |
| `src/static/` | CSS, JS, self-hosted fonts, images, CV and certificate PDFs |
| `scripts/build.mjs` | Zero-dependency generator: source → HTML at repo root |
| `scripts/check.mjs` | Built-site gates: links, metadata, assets, weights, banned claims |
| `scripts/uptime-check.mjs` | Synthetic check for five pages; updates `status/` |
| `tests/content.test.mjs` | Content invariants (dates, metrics, honest-limits sections) |
| `docs/RUNBOOK.md` | Deploy, rollback, failure playbook and incident templates |
| `.github/workflows/ci.yml` | Build, tests, checks and drift check on every push/PR |
| `.github/workflows/monitor.yml` | Twice-hourly synthetic check, commits `status/*.json` |
| `status/` | Latest and 30-day history of synthetic checks |

Generated output (`index.html`, `404.html`, `projects/`, `experience/`, `reliability/`, `contact/`, `assets/`, sitemap, robots, manifest, `.well-known/`) is committed at the repo root because GitHub Pages serves this branch directly. Do not edit generated HTML by hand; edit `src/` and rebuild.

## Pages

- `/` — profile, selected work, stack with evidence, timeline, reliability summary
- `/projects/` — all six dossiers
- `/projects/wingbreaker/` — ROS 2 + PX4 + Gazebo counter-UAV mission stack (perception open)
- `/projects/pothole-inspection/` — YOLO + Gazebo pothole inspection loop
- `/projects/drone-detection/` — YOLO26n training run with real metrics and sample predictions
- `/projects/quran-translation/` — graduation project (OCR + ML + Flutter)
- `/projects/campus-workflows/` — Qassim University approval workflows + HRDF certificate
- `/projects/django-library/` — CS471 coursework app
- `/experience/` — CV record, skills, downloads, and hosted certificates (HRDF, SDAIA AI, Udemy Android/Kotlin, Udemy Web Development; Tuwaiq training shown with project evidence)
- `/reliability/` — SLOs, CI pipeline, cloud/network path, live synthetic status, runbook, limits
- `/contact/` — email, phone, links

## Local commands

Requires Node.js 20 or newer. There is nothing to install.

```bash
npm run build       # regenerate HTML, assets, sitemap, robots, manifest, security.txt
npm test            # content invariants
npm run check       # built-site gates and size budgets
npm run verify      # build + test + check
npm run serve       # preview at http://127.0.0.1:4173
node scripts/uptime-check.mjs --dry-run   # check the live site, write nothing
```

## How it is run

- **Deploy:** push to `main`. CI runs build/test/check and fails if committed output differs from a fresh build. GitHub Pages then publishes the root of `main`.
- **Rollback:** `git revert <sha>` and push; the built HTML is in git, so the previous state returns exactly.
- **Monitoring:** `monitor.yml` fetches `/`, `/projects/`, `/experience/`, `/reliability/` and `/contact/`, checks HTTP 200 and a page marker, retries once, measures latency and TLS days remaining, then commits `status/latest.json` and `status/history.json`. The reliability page fetches those JSON files and marks the panel stale after 90 minutes without a check.
- **Caching:** GitHub Pages sets `Cache-Control: max-age=600`. CSS and JS URLs carry a short content hash; status JSON is requested with a timestamp query and `no-store`.
- **Security:** static files only, meta Content Security Policy, no inline scripts or styles, self-hosted fonts, no analytics, `/.well-known/security.txt`.
- **Honest limits:** synthetic checks only, one runner region, GitHub Pages is a third-party dependency, and GitHub controls response headers and cache TTL. See `/reliability/#limits`.

Full operating procedure: [`docs/RUNBOOK.md`](docs/RUNBOOK.md).

## Facts and corrections

Content is limited to what the latest CV, the hosted certificate PDFs, or a public repository supports. Each project page has a **What works, and what does not** section. The two Udemy certificates print the name as “Khaled Alomar”, a spelling variant used by Udemy at the time; the hosted PDFs are unedited originals. If you find a claim that is wrong or a link that has rotted, email [khalidalomar25@gmail.com](mailto:khalidalomar25@gmail.com).

## Credits

- Wingbreaker is a fork of [Ziyadalshrani507/Wing_Braker_UAV](https://github.com/Ziyadalshrani507/Wing_Braker_UAV), Apache-2.0. Fork-specific work is described on the project page and in the repo.
- Design system inspired by the clean product-UI patterns of [Inspicado](https://inspicado.com/); built originally for this site.
- Fonts: Inter and Geist Mono (SIL Open Font License), self-hosted via Fontsource files.
