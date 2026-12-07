// Status checks for https://oussemamsehli.github.io/status/
// Runs every 30 minutes in GitHub Actions (.github/workflows/status.yml): checks each service once
// and appends the result to a JSON history kept on the "status-data" branch (30 days).
// Usage: node status/check.mjs <path/to/status.json>
// The AI assistant is checked with a CORS preflight (OPTIONS): it proves the Worker is up and
// answering the portfolio's origin without calling the model, so it costs no AI quota.
import { readFile, writeFile } from 'node:fs/promises';

const SITE = 'https://oussemamsehli.github.io';
export const SERVICES = [
  { id: 'site', url: `${SITE}/`, expect: 200, contains: 'Oussema Msehli' },
  { id: 'cv', url: `${SITE}/cv.html`, expect: 200, contains: 'OUSSEMA MSEHLI' },
  { id: 'ask', url: `${SITE}/ask/`, expect: 200, contains: 'Ask Oussema' },
  { id: 'play', url: `${SITE}/play/`, expect: 200, contains: 'data center' },
  {
    id: 'api',
    url: 'https://ask-oussema.oussema.workers.dev/',
    method: 'OPTIONS',
    headers: { Origin: SITE, 'Access-Control-Request-Method': 'POST' },
    expect: 204,
  },
];
const KEEP_MS = 30 * 24 * 3600 * 1000;
const TIMEOUT_MS = 10000;

// A service is DOWN only if two attempts in a row fail: one dropped connection on the
// runner's network is not an outage.
export async function check(s) {
  const first = await attempt(s);
  if (first[0]) return first;
  await new Promise((r) => setTimeout(r, 3000));
  return attempt(s);
}

async function attempt(s) {
  const t0 = performance.now();
  try {
    const r = await fetch(s.url, {
      method: s.method || 'GET',
      headers: { 'User-Agent': 'oussemamsehli-status-check', ...(s.headers || {}) },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: 'no-store',
    });
    const body = s.contains ? await r.text() : '';
    const ms = Math.round(performance.now() - t0);
    const ok = r.status === s.expect && (!s.contains || body.includes(s.contains));
    return [ok ? 1 : 0, ms, r.status];
  } catch {
    return [0, Math.round(performance.now() - t0), 0]; // timeout or network error
  }
}

async function main() {
  const file = process.argv[2] || 'status.json';
  let data = { services: SERVICES.map((s) => s.id), checks: [] };
  try { data = JSON.parse(await readFile(file, 'utf8')); } catch { /* first run */ }

  const now = Date.now();
  const results = await Promise.all(SERVICES.map(check));
  // Keep results aligned with data.services, even if a service is added later.
  const ids = SERVICES.map((s) => s.id);
  for (const id of ids) if (!data.services.includes(id)) data.services.push(id);
  const row = data.services.map((id) => (ids.includes(id) ? results[ids.indexOf(id)] : null));

  data.checks.push([now, row]);
  data.checks = data.checks.filter(([t]) => now - t <= KEEP_MS);
  data.updated = now;
  await writeFile(file, JSON.stringify(data));

  for (const [i, id] of ids.entries()) {
    const [ok, ms, code] = results[i];
    console.log(`${ok ? 'UP  ' : 'DOWN'} ${id.padEnd(5)} ${String(code).padStart(3)} ${ms} ms`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
