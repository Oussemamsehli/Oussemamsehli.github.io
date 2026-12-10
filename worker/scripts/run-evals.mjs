// Sends the questions of evals.md to the deployed Worker, grades each answer and prints a summary.
// Usage: node scripts/run-evals.mjs <worker-url> [--only 1,4,29-33]
// Exit code 1 if any answer fails, so it can gate a release. The checks are plain text matches:
// read the FAIL rows yourself before trusting or dismissing them.
import { readFile } from 'node:fs/promises';
import { detectLang, SOURCES } from '../src/index.js';

const args = process.argv.slice(2);
const url = args.find((a) => /^https?:\/\//.test(a));
if (!url) { console.error('Usage: node scripts/run-evals.mjs <worker-url> [--only 1,4,29-33]'); process.exit(1); }
const onlyArg = args[args.indexOf('--only') + 1];
const only = args.includes('--only') && onlyArg
  ? new Set(onlyArg.split(',').flatMap((p) => { const [a, b] = p.split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; }))
  : null;

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[  ]/g, ' ');
const list = (cell) => (cell || '').split(';').map((x) => x.trim()).filter(Boolean);

const table = await readFile(new URL('../evals.md', import.meta.url), 'utf8');
const rows = table.split('\n')
  .map((l) => l.split('|').map((c) => c.trim()))
  .filter((c) => c.length >= 5 && /^\d+$/.test(c[1]))
  // A question may start with [recruiter], [engineer] or [architecture] to test a reader mode.
  .map((c) => {
    const m = c[2].match(/^\[(\w+)\]\s*(.*)$/);
    return { n: Number(c[1]), mode: m ? m[1] : undefined, q: m ? m[2] : c[2], expected: c[3], lang: c[4] || '', must: list(c[5]), mustNot: list(c[6]) };
  })
  .filter((r) => !only || only.has(r.n));

function grade(r, answer, sources) {
  const why = [];
  const a = norm(answer);
  if (r.lang && detectLang(answer) !== r.lang) why.push(`language is ${detectLang(answer) || 'unclear'}, expected ${r.lang}`);
  for (const item of r.must) if (!item.split(' OR ').some((alt) => a.includes(norm(alt.trim())))) why.push(`missing "${item}"`);
  for (const item of r.mustNot) if (a.includes(norm(item))) why.push(`contains "${item}"`);
  for (const s of sources || []) if (!SOURCES.includes(s)) why.push(`unknown source "${s}"`);
  return why;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const send = (q, mode) => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://oussemamsehli.github.io' },
  body: JSON.stringify({ question: q, history: [], ...(mode ? { mode } : {}) }),
});
const results = [];
for (const [i, r] of rows.entries()) {
  if (i) await sleep(16000); // the Worker allows 4 questions a minute per IP
  let answer = '', sources = [], error = '';
  // Two retries: a network hiccup should not look like a failing answer.
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await send(r.q, r.mode);
      const data = await res.json().catch(() => ({}));
      if (res.ok) { answer = String(data.answer || ''); sources = data.sources || []; error = ''; break; }
      error = `HTTP ${res.status} ${data.error ?? ''}`;
      if (res.status !== 429) break;
      await sleep(30000);
    } catch (e) { error = `request failed: ${e.message}`; await sleep(5000); }
  }
  const why = error ? [error] : grade(r, answer, sources);
  results.push({ n: r.n, ok: !why.length, error: !!error });
  console.log(`\n${why.length ? 'FAIL' : 'PASS'} #${r.n} ${r.mode ? `[${r.mode}] ` : ''}${r.q}`);
  console.log(`  expected: ${r.expected}`);
  console.log(`  answer:   ${(answer || '-').replace(/\n/g, '\n            ')}`);
  console.log(`  sources:  ${sources.length ? sources.join(', ') : '-'}`);
  if (why.length) console.log(`  why:      ${why.join('; ')}`);
}
const failed = results.filter((x) => !x.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed` +
  (failed.length ? `; failed: ${failed.map((x) => `#${x.n}${x.error ? ' (no answer)' : ''}`).join(', ')}` : ''));
process.exit(failed.length ? 1 : 0);
