# Ask Oussema

A small AI assistant on my portfolio that answers recruiters' questions **from my CV only**.
It runs as a Cloudflare Worker using Workers AI (Llama 3.3 70B), with no external API key.

```
Browser (oussemamsehli.github.io)  ──POST {question, history}──▶  Cloudflare Worker  ──▶  Workers AI
                                     ◀──────── {answer} ─────────
```

## Design choices

- **Grounded answers:** the facts live in `src/knowledge.js` and the system prompt is built on the server.
  The model is told to answer only from those facts, in the third person, in the question's language,
  and to say "not in the CV" otherwise. Facts that are easy to overstate are written as explicit NOT lines
  (for example the CKA is in preparation, not held).
- **Untrusted client input:** the conversation history sent by the browser is filtered: only `user` and
  `assistant` turns, capped at 6 turns and 1,200 characters each. A client cannot inject a system message.
- **Abuse controls:** a per-IP rate limit (4 questions a minute, Workers rate limiting binding), a 500-character
  question cap, a 12 KB body cap and `max_tokens = 400`. The Origin allow-list only stops other websites from
  calling the API from a browser; it is not a security boundary.
- **No XSS:** the widget renders answers with `textContent`, never as HTML.
- **Privacy:** no question content is logged, and Worker observability is off.
- **Cost:** Workers AI's free allocation is 10,000 neurons a day, roughly 80-100 questions with this model. Past it, calls fail (no billing on the
  Free plan) and the widget tells the visitor to email me instead.

## Develop and test

```bash
cd worker
npm test                     # plumbing tests with a mocked model (node --test, no dependencies)
npx wrangler@4 dev --remote  # real model, needs `npx wrangler@4 login`
```

`npm test` does not check the model's answers. Run the questions in [evals.md](evals.md) against the
real model before sharing the link, and again after any change to the facts, prompt or model.

## Deploy

1. Create a free Cloudflare account, then run `npx wrangler@4 login` and `npm run deploy` in `worker/`.
2. Copy the `https://ask-oussema.<your-subdomain>.workers.dev` address it prints into `ASK_API`
   in `index.html`. The chat section stays hidden while `ASK_API` is empty.
3. Optional CI/CD: add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as repository secrets.
   The workflow `.github/workflows/ask-oussema.yml` then scans the history with Gitleaks, runs the
   tests, and deploys on `main`.
