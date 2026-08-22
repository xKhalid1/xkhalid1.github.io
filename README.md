# KAL-25 · Interactive Portfolio Website

An interactive, bilingual (EN/AR) CV site for Khalid Alomar — built as a **drone flight plan**: the career journey is the route, each milestone is a waypoint, and a drone flies the line as you scroll. Includes a playable **pothole-detection mini-sim** inspired by the capstone.

- **Entry point:** `index.html`
- **Stack:** plain HTML + CSS + JS. No frameworks, no build step, no trackers, no login, no cookies.
- **Size:** ~45 KB total (uncompressed). Loads instantly on any connection.
- **Bilingual:** full English/Arabic with automatic RTL layout (toggle in the header; choice is remembered).
- **Works everywhere:** modern browsers, mobile touch controls, keyboard controls, `prefers-reduced-motion` respected, print stylesheet included.

## Run it locally

Just open `index.html` in any browser — no server needed.

## Publish free with GitHub Pages (~5 min)

1. Create a repo named `xKhalid1.github.io` under your GitHub account (this exact name makes the URL `https://xkhalid1.github.io/`).
2. Upload the **contents of this folder** (`index.html` + `assets/`) to the repo root:

   ```powershell
   cd $HOME\Documents\UAV_Job_Package\08_Portfolio_Website
   git init
   git add .
   git commit -m "KAL-25 portfolio site"
   git branch -M main
   git remote add origin https://github.com/xKhalid1/xKhalid1.github.io.git
   git push -u origin main
   ```

3. Wait ~1 minute, then open `https://xkhalid1.github.io`.
4. Add the URL to your LinkedIn Featured section (see `02_LinkedIn/LinkedIn_Profile.md`).

## Updating content

- All text lives in the i18n dictionary at the top of `assets/app.js` (`I18N.en` / `I18N.ar`). Edit both languages there.
- The CV download button points to `assets/CV_Khalid_Alomar.pdf`. Replace that file when you regenerate your CV (see `00_Source/regen_ready_to_send.ps1`).
- Real screenshots/video: drop files into `assets/media/` and uncomment the media block in Mission 01 inside `index.html`.

## Honest notes

- The mini-sim is an educational toy inspired by the capstone pipeline — labeled as such on the page.
- No metrics are claimed anywhere; capstone numbers stay placeholders until measured for real.
