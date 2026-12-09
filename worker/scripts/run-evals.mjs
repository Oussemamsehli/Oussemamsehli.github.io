// Sends every question of evals.md to the deployed Worker and prints answer vs expectation.
// Usage: node scripts/run-evals.mjs https://ask-oussema.<subdomain>.workers.dev
import { readFile } from 'node:fs/promises';

const url = process.argv[2];
if (!url) { console.error('Usage: node scripts/run-evals.mjs <worker-url>'); process.exit(1); }

const table = await readFile(new URL('../evals.md', import.meta.url), 'utf8');
const rows = table.split('\n')
  .map((l) => l.split('|').map((c) => c.trim()))
  .filter((c) => c.length >= 5 && /^\d+$/.test(c[1]))
  // A question may start with [recruiter], [engineer] or [architecture] to test a reader mode.
  .map((c) => { const m = c[2].match(/^\[(\w+)\]\s*(.*)$/); return { n: c[1], mode: m ? m[1] : undefined, q: m ? m[2] : c[2], expected: c[3] }; });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [i, { n, mode, q, expected }] of rows.entries()) {
  if (i) await sleep(16000); // the Worker allows 4 questions a minute per IP
  let out;
  // One retry: a single network hiccup should not look like a failing answer.
  const send = () => fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://oussemamsehli.github.io' },
      body: JSON.stringify({ question: q, history: [], ...(mode ? { mode } : {}) }),
    });
  try {
    const res = await send().catch(async () => { await sleep(5000); return send(); });
    const data = await res.json().catch(() => ({}));
    out = res.ok ? data.answer : `HTTP ${res.status} ${data.error ?? ''}`;
  } catch (e) {
    out = `request failed: ${e.message}`;
  }
  console.log(`\n#${n} ${mode ? `[${mode}] ` : ''}${q}\n  expected: ${expected}\n  answer:   ${String(out).replace(/\n/g, '\n            ')}`);
}
