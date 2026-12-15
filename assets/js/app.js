(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // ---------------------------------------------------------------- Theme
  function setThemeLabel() {
    const button = $('[data-theme-toggle]');
    if (!button) return;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.setAttribute('title', `Switch to ${next} theme`);
  }

  const themeButton = $('[data-theme-toggle]');
  if (themeButton) {
    setThemeLabel();
    themeButton.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (error) {
        /* storage can be blocked; theme still switches for this page */
      }
      setThemeLabel();
    });
  }

  // ----------------------------------------------------------- Mobile nav
  const navToggle = $('[data-nav-toggle]');
  const mobileNav = $('[data-mobile-nav]');

  function closeNav() {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      mobileNav.hidden = open;
      navToggle.setAttribute('aria-expanded', String(!open));
      navToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    });
    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        navToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1040) closeNav();
    });
  }

  // ------------------------------------------------------------ Copy email
  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    helper.remove();
    return ok;
  }

  $$('[data-copy]').forEach((button) => {
    const label = $('[data-copy-label]', button);
    const original = label ? label.textContent : '';
    button.addEventListener('click', async () => {
      const ok = await copyText(button.getAttribute('data-copy') || '');
      if (label) {
        label.textContent = ok ? 'Copied' : 'Copy failed';
        window.setTimeout(() => {
          label.textContent = original;
        }, 1800);
      }
    });
  });

  // ------------------------------------------------------- Live status
  const STATUS_TARGET = 96;
  const STALE_AFTER_MS = 90 * 60 * 1000;

  function relativeTime(iso, now) {
    const then = new Date(iso).getTime();
    if (!Number.isFinite(then)) return '';
    const diff = Math.max(0, now - then);
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 48) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  function shortUtc(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '—';
    const day = date.getUTCDate();
    const month = date.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' });
    const hh = String(date.getUTCHours()).padStart(2, '0');
    const mm = String(date.getUTCMinutes()).padStart(2, '0');
    return `${day} ${month} · ${hh}:${mm} UTC`;
  }

  function setChips(state, text) {
    $$('[data-live-chip]').forEach((chip) => {
      const dot = $('[data-status-dot]', chip);
      const label = $('[data-status-text]', chip);
      if (dot) dot.className = `status-dot is-${state}`;
      if (label) label.textContent = text;
    });
  }

  function setPanelPill(pill, text, tone) {
    if (!pill) return;
    pill.className = `pill pill--${tone}`;
    pill.innerHTML = `<i class="dot" aria-hidden="true"></i>${text}`;
  }

  function p95(values) {
    if (!values.length) return null;
    const sorted = values.slice().sort((a, b) => a - b);
    const index = Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1);
    return sorted[index];
  }

  function renderStatus(latest, history) {
    const now = Date.now();
    const panel = $('[data-live-panel]');
    const entries = history && Array.isArray(history.entries) ? history.entries.filter((e) => e && e.t) : [];

    if (!latest || !latest.checkedAt) {
      setChips('unknown', 'Status unavailable');
      if (panel) {
        const heading = $('[data-status-heading]', panel);
        const sub = $('[data-status-sub]', panel);
        const pill = $('[data-status-pill]', panel);
        if (heading) heading.textContent = 'No checks recorded yet.';
        if (sub) sub.textContent = 'The first scheduled synthetic check has not been committed. This panel updates itself once status/latest.json exists.';
        setPanelPill(pill, 'No data yet', 'neutral');
        const bars = $('[data-status-bars]', panel);
        if (bars) {
          bars.innerHTML = '';
          for (let i = 0; i < STATUS_TARGET; i += 1) {
            const bar = document.createElement('span');
            bar.className = 'status-bar is-empty';
            bars.appendChild(bar);
          }
        }
        const count = $('[data-status-count]', panel);
        if (count) count.textContent = '0 checks recorded';
      }
      return;
    }

    const checkedAt = new Date(latest.checkedAt);
    const ageMs = Math.max(0, now - checkedAt.getTime());
    const stale = ageMs > STALE_AFTER_MS;
    const ok = latest.ok === true;
    const rel = relativeTime(latest.checkedAt, now);

    if (ok && !stale) {
      setChips('ok', `Site OK · ${rel}`);
    } else if (!ok) {
      setChips('fail', `Check failed · ${rel}`);
    } else {
      setChips('unknown', `Status stale · ${rel}`);
    }

    if (!panel) return;

    const heading = $('[data-status-heading]', panel);
    const sub = $('[data-status-sub]', panel);
    const pill = $('[data-status-pill]', panel);

    if (stale) {
      if (heading) heading.textContent = 'Latest check is stale.';
      if (sub) sub.textContent = `The last recorded check ran ${rel}. GitHub Actions schedules can be delayed; treat this as unknown rather than green.`;
      setPanelPill(pill, 'Stale', 'warn');
    } else if (ok) {
      if (heading) heading.textContent = 'All target pages passing.';
      if (sub) sub.textContent = `Last synthetic check ran ${rel} from the GitHub Actions runner. It fetched five pages and matched each page’s marker.`;
      setPanelPill(pill, 'Operational', 'ok');
    } else {
      const failing = (latest.pages || []).filter((p) => !p.ok).map((p) => p.path);
      if (heading) heading.textContent = 'A synthetic check failed.';
      if (sub) sub.textContent = failing.length
        ? `Failed: ${failing.join(', ')}. Recorded ${shortUtc(latest.checkedAt)}. The synthetic script retries once before recording a failure.`
        : `Last check recorded a failure at ${shortUtc(latest.checkedAt)}.`;
      setPanelPill(pill, 'Degraded', 'warn');
    }

    // Bars: last 96 checks, oldest to newest, padded with empty slots at the start.
    const bars = $('[data-status-bars]', panel);
    const recent = entries.slice(-STATUS_TARGET);
    if (bars) {
      bars.innerHTML = '';
      for (let i = 0; i < STATUS_TARGET - recent.length; i += 1) {
        const bar = document.createElement('span');
        bar.className = 'status-bar is-empty';
        bars.appendChild(bar);
      }
      recent.forEach((entry) => {
        const bar = document.createElement('span');
        bar.className = `status-bar ${entry.ok ? 'is-ok' : 'is-fail'}`;
        const ms = Number.isFinite(entry.ms) ? `${Math.round(entry.ms)} ms` : '—';
        bar.title = `${shortUtc(entry.t)} · ${entry.ok ? 'pass' : 'fail'} · slowest page ${ms}`;
        bars.appendChild(bar);
      });
    }

    const count = $('[data-status-count]', panel);
    if (count) count.textContent = `${entries.length} check${entries.length === 1 ? '' : 's'} in the last 30 days`;

    // Availability over up to 30 days.
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;
    const windowEntries = entries.filter((e) => new Date(e.t).getTime() >= thirtyDaysAgo);
    const okCount = windowEntries.filter((e) => e.ok).length;
    const total = windowEntries.length;
    const availability = $('[data-metric-availability]', panel);
    const availabilityNote = $('[data-metric-availability-note]', panel);
    if (availability) availability.textContent = total ? `${((okCount / total) * 100).toFixed(2)}%` : '—';
    if (availabilityNote) availabilityNote.textContent = total ? `${okCount} of ${total} checks passed` : 'Waiting for checks';

    // p95 latency of the slowest page per check.
    const latencies = windowEntries.map((e) => e.ms).filter((v) => Number.isFinite(v));
    const p95Value = p95(latencies);
    const p95El = $('[data-metric-p95]', panel);
    const p95Note = $('[data-metric-p95-note]', panel);
    if (p95El) p95El.textContent = p95Value === null ? '—' : `${Math.round(p95Value)} ms`;
    if (p95Note) p95Note.textContent = latencies.length ? `slowest page · n=${latencies.length}` : 'Waiting for checks';

    // TLS days remaining.
    const tlsEl = $('[data-metric-tls]', panel);
    const tlsNote = $('[data-metric-tls-note]', panel);
    if (tlsEl) {
      tlsEl.textContent = Number.isFinite(latest.tlsDaysRemaining) ? `${Math.max(0, Math.round(latest.tlsDaysRemaining))} days` : '—';
    }
    if (tlsNote) {
      tlsNote.textContent = Number.isFinite(latest.tlsDaysRemaining) ? 'GitHub Pages certificate' : 'Not captured in last check';
    }

    // Last check time.
    const lastEl = $('[data-metric-last]', panel);
    const lastNote = $('[data-metric-last-note]', panel);
    if (lastEl) lastEl.textContent = shortUtc(latest.checkedAt).split(' · ')[1] || '—';
    if (lastNote) lastNote.textContent = `${shortUtc(latest.checkedAt).split(' · ')[0]} · ${rel}`;

    // Per-page result line.
    const pagesEl = $('[data-status-pages]', panel);
    if (pagesEl && Array.isArray(latest.pages) && latest.pages.length) {
      pagesEl.innerHTML = '';
      latest.pages.forEach((page) => {
        const link = document.createElement('a');
        link.href = page.path;
        link.className = page.ok ? 'is-ok' : 'is-fail';
        const ms = Number.isFinite(page.ms) ? `${Math.round(page.ms)} ms` : '—';
        link.textContent = `${page.path} · ${page.ok ? 'pass' : 'fail'} · ${ms}`;
        pagesEl.appendChild(link);
      });
    }
  }

  async function loadStatus() {
    const stamp = Date.now();
    const get = (path) =>
      fetch(`${path}?ts=${stamp}`, { cache: 'no-store' })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);
    const [latest, history] = await Promise.all([get('/status/latest.json'), get('/status/history.json')]);
    renderStatus(latest, history);
  }

  loadStatus();

  // ------------------------------------------------------- Table of contents
  const tocLinks = $$('.toc nav a');
  const sections = $$('.project-body .prose-section[id]');
  if (tocLinks.length && sections.length && 'IntersectionObserver' in window) {
    const byId = new Map(tocLinks.map((link) => [link.getAttribute('href').slice(1), link]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((link) => link.classList.remove('is-active'));
          const active = byId.get(entry.target.id);
          if (active) active.classList.add('is-active');
        });
      },
      { rootMargin: '-96px 0px -68% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
  }
})();
