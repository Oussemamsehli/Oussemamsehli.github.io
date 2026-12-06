// Sends every question of evals.md to the deployed Worker and prints answer vs expectation.
// Usage: node scripts/run-evals.mjs https://ask-oussema.<subdomain>.workers.dev
import { readFile } from 'node:fs/promises';

const url = process.argv[2];
if (!url) { console.error('Usage: node scripts/run-evals.mjs <worker-url>'); process.exit(1); }

const table = await readFile(new URL('../evals.md', import.meta.url), 'utf8');
const rows = table.split('\n')
  .map((l) => l.split('|').map((c) => c.trim()))
  .filter((c) => c.length >= 5 && /^\d+$/.test(c[1]))
  .map((c) => ({ n: c[1], q: c[2], expected: c[3] }));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [i, { n, q, expected }] of rows.entries()) {
  if (i) await sleep(16000); // the Worker allows 4 questions a minute per IP
  let out;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://oussemamsehli.github.io' },
      body: JSON.stringify({ question: q, history: [] }),
    });
    const data = await res.json().catch(() => ({}));
    out = res.ok ? data.answer : `HTTP ${res.status} ${data.error ?? ''}`;
  } catch (e) {
    out = `request failed: ${e.message}`;
  }
  console.log(`\n#${n} ${q}\n  expected: ${expected}\n  answer:   ${String(out).replace(/\n/g, '\n            ')}`);
}
