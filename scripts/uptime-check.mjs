// Synthetic monitor: checks the five public target pages, then appends one
// compact result to status/history.json and updates status/latest.json.
// Usage: node scripts/uptime-check.mjs [--dry-run]
import https from 'node:https';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/content.mjs';
import { STATUS_PAGES } from './targets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATUS_DIR = path.join(ROOT, 'status');
const DRY_RUN = process.argv.includes('--dry-run');
const TIMEOUT_MS = 15000;
const HISTORY_DAYS = 30;
const HISTORY_MAX = 2880;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function checkPage(url, marker) {
  return new Promise((resolve) => {
    const started = performance.now();
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      resolve({ ms: Math.round(performance.now() - started), ...result });
    };
    const request = https.get(
      url,
      {
        headers: {
          'User-Agent': 'khalid-portfolio-synthetic/1.0 (+https://xkhalid1.github.io/reliability/)',
          'Cache-Control': 'no-cache',
          Pragma: 'no-cache',
        },
        timeout: TIMEOUT_MS,
      },
      (response) => {
        let certValidTo = null;
        try {
          const cert = response.socket.getPeerCertificate?.();
          if (cert?.valid_to) certValidTo = new Date(cert.valid_to).toISOString();
        } catch {
          certValidTo = null;
        }
        let body = '';
        response.setEncoding('utf8');
        response.on('data', (chunk) => {
          if (body.length < 300000) body += chunk;
        });
        response.on('end', () => {
          finish({
            ok: response.statusCode === 200 && body.includes(marker),
            code: response.statusCode || 0,
            certValidTo,
          });
        });
        response.on('error', (error) => finish({ ok: false, code: 0, error: error.message, certValidTo: null }));
      },
    );
    request.on('timeout', () => request.destroy(new Error(`timeout after ${TIMEOUT_MS} ms`)));
    request.on('error', (error) => finish({ ok: false, code: 0, error: error.message, certValidTo: null }));
  });
}

async function checkWithRetry(target) {
  const url = `${site.url}${target.path}`;
  let result = await checkPage(url, target.marker);
  if (!result.ok) {
    await sleep(2000);
    result = await checkPage(url, target.marker);
  }
  return result;
}

async function readJsonOr(file, fallback) {
  try {
    return JSON.parse(await readFile(path.join(STATUS_DIR, file), 'utf8'));
  } catch {
    return fallback;
  }
}

function serialiseHistory(updatedAt, entries) {
  const lines = entries.map((e) => `    ${JSON.stringify(e)}`);
  return `{\n  "updatedAt": ${JSON.stringify(updatedAt)},\n  "target": ${JSON.stringify(site.url)},\n  "entries": [\n${lines.join(',\n')}\n  ]\n}\n`;
}

async function main() {
  const startedAt = new Date().toISOString();
  const previous = await readJsonOr('history.json', { entries: [] });
  const entries = Array.isArray(previous.entries) ? previous.entries.slice() : [];

  const results = [];
  let tlsValidTo = null;
  for (const target of STATUS_PAGES) {
    const result = await checkWithRetry(target);
    if (!tlsValidTo && target.path === '/' && result.certValidTo) tlsValidTo = result.certValidTo;
    results.push({ path: target.path, ok: result.ok, code: result.code, ms: result.ms, ...(result.error ? { error: result.error } : {}) });
    console.log(`${result.ok ? 'PASS' : 'FAIL'} ${target.path} · ${result.code || 'ERR'} · ${result.ms} ms${result.error ? ` · ${result.error}` : ''}`);
  }

  const allOk = results.every((r) => r.ok);
  const maxMs = Math.max(...results.map((r) => r.ms));
  const checkedAt = new Date().toISOString();
  const tlsDaysRemaining = tlsValidTo ? Math.round((new Date(tlsValidTo).getTime() - Date.now()) / 86400000) : null;

  const compact = {
    t: checkedAt,
    ok: allOk,
    ms: maxMs,
    okPages: results.filter((r) => r.ok).length,
    totalPages: results.length,
  };

  const cutoff = Date.now() - HISTORY_DAYS * 24 * 60 * 60 * 1000;
  entries.push(compact);
  const pruned = entries.filter((e) => e && e.t && new Date(e.t).getTime() >= cutoff).slice(-HISTORY_MAX);

  const latest = {
    checkedAt,
    ok: allOk,
    target: site.url,
    maxMs,
    tlsValidTo,
    tlsDaysRemaining,
    pages: results,
    historyCount: pruned.length,
  };

  console.log(`\nResult: ${allOk ? 'PASS' : 'FAIL'} · slowest page ${maxMs} ms · TLS ${tlsDaysRemaining === null ? 'n/a' : `${tlsDaysRemaining} days`} · history ${pruned.length} checks`);

  if (DRY_RUN) {
    console.log('Dry run: status files not written.');
    return;
  }

  await mkdir(STATUS_DIR, { recursive: true });
  await writeFile(path.join(STATUS_DIR, 'latest.json'), JSON.stringify(latest, null, 2) + '\n', 'utf8');
  await writeFile(path.join(STATUS_DIR, 'history.json'), serialiseHistory(checkedAt, pruned), 'utf8');
  console.log(`Wrote status/latest.json and status/history.json (started ${startedAt}).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
