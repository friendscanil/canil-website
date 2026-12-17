# Friends of Canil Portimão — website

Adoption website for the dogs and cats of the municipal kennel in Portimão. See `CLAUDE.md` for the full plan.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:4321. English is at `/en/`, Portuguese at `/pt/`.

## Deploying

Cloudflare Workers Builds deploys automatically from GitHub:

- Merging to `main` publishes the live site (`npx cf deploy`).
- Every other branch / pull request gets its own preview link (`npx cf previews deploy`).

Interface texts for both languages live in `src/i18n/ui.ts`.
