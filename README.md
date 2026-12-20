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

## Database backups

Supabase's free plan has no backups, so two GitHub Actions take care of it (`.github/workflows/`):

- **Keep database awake** (`keep-alive.yml`), daily: reads one row so the free project is never paused.
- **Back up database** (`backup.yml`), nightly: saves `roles.sql`, `schema.sql` and `data.sql` in one `.tar.gz` file in the private R2 bucket `canil-backups`, under `database/`. The bucket deletes backups older than 30 days. Sign-in sessions and one-time tokens are left out on purpose.

Both can be started by hand: GitHub → **Actions** → pick the workflow → **Run workflow**.

They need these settings in GitHub (**Settings → Secrets and variables → Actions**):

| Name | Kind | What |
|---|---|---|
| `SUPABASE_DB_URL` | secret | Session pooler connection string, with the password |
| `R2_ACCOUNT_ID` | secret | Cloudflare account ID |
| `R2_BACKUP_ACCESS_KEY_ID` | secret | Key for the backup bucket only |
| `R2_BACKUP_SECRET_ACCESS_KEY` | secret | Key for the backup bucket only |
| `PUBLIC_SUPABASE_URL` | variable | e.g. `https://xxxx.supabase.co` |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | variable | the `sb_publishable_…` key |
| `R2_BACKUP_BUCKET` | variable | `canil-backups` |

## Portuguese stories (DeepL)

Dog stories and site texts are written in English and translated into European Portuguese with DeepL's free API (the "Developer" plan, no card needed; it stops, never bills, when its allowance is used up) when a volunteer saves, in the background. A translation a volunteer corrected by hand is never replaced automatically.

- The key is `DEEPL_API_KEY`: in `.env.local`, and as a secret on the Cloudflare Worker. Without it nothing is translated and the Portuguese pages show the English story.
- `npm run translate:stories` counts the stories that have no Portuguese yet; add `-- --write` to translate them (DEV database only).

### Restoring a backup

Restore into a **new, empty** Supabase project first and check it there, not straight over the live database.

1. In Cloudflare R2, open `canil-backups` → `database/`, download the backup you want and unpack it (double-click on a Mac). You get `roles.sql`, `schema.sql` and `data.sql`.
2. Create a new Supabase project and copy its **Session pooler** connection string (Connect → Session pooler), with the password.
3. In a terminal, in the unpacked folder, with that connection string in `NEW_DB_URL`:

   ```bash
   psql --single-transaction --variable ON_ERROR_STOP=1 \
     --file roles.sql --file schema.sql \
     --command 'SET session_replication_role = replica' \
     --file data.sql \
     --dbname "$NEW_DB_URL"
   ```

   (`psql` comes with PostgreSQL 17: `brew install libpq` on a Mac.)
4. Check the animals in the new project's Table Editor. Point the site at the new project by changing the Supabase settings (in `.env.local` and Cloudflare), and set up Google sign-in for it again.

Photos are not part of this backup: they are stored in R2.
