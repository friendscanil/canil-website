# Friends of Canil Portimão — adoption website

## Who you are working with

This site is built by **Michiel and Holly together**, on Michiel's Mac and Michiel's accounts.

- **Michiel** is technical. He set up the project and handles accounts, secrets, DNS and merges.
- **Holly** is a volunteer at the kennel. She is **not a developer** and is learning as she goes, and she will often be the one typing. Unless Michiel asks for technical detail, assume you're talking to Holly.

- Explain what you are doing in plain English, briefly, without jargon. If a technical term is unavoidable, explain it in one sentence.
- Work in **small steps**. After each step, tell Holly what changed and how to check it (which page to open, what to click).
- Before anything big (a new page, a database change, installing a package, deleting files), **say what you plan to do and ask first**.
- If her request is unclear, ask one question rather than guessing.
- When something fails, explain the cause simply and fix it. Don't hand her a stack trace.
- Make changes in GitHub, Supabase and Cloudflare yourself with their command-line tools, not by asking Michiel to click in dashboards. Only stop and ask Michiel for the things listed under "Working with GitHub, Supabase and Cloudflare" below.

## What we are building

A website for **Friends of Canil Portimão**, a volunteer non-profit (associação) that helps the municipal kennel in Portimão, Portugal, rehome its dogs and cats. It replaces an old Canva site and a public Notion database.

- Roughly 120 dogs and 50 cats are listed at a time, with 10–15 animals coming in or leaving each week.
- **Two audiences:**
  1. **Visitors** (adopters and donors) browse the animals, filter them, read their stories, share them, and get in touch or donate.
  2. **Volunteers** (admins) add and update animals, mostly **on a phone at the kennel**. Speed matters most here: adding an animal with photos should take about a minute, and marking it adopted should take one tap.
- **Languages:** English and European Portuguese (pt-PT). Admins write in English, and the Portuguese text is machine-translated on save. Admins can correct the translation.

## Budget: free to run

The association lives on donations, and that money is for the animals. **The running cost of this site must stay at €0 a month**, apart from the domain name.

- Only use services inside their free tier. Never add a paid service, a paid plan or a package that needs a paid API without asking Michiel first.
- Keep server work light. Cloudflare's free plan gives very little CPU time per request, so prefer static or cached pages.

## Tech stack (don't change without asking Michiel)

- **Astro** (TypeScript) + **Tailwind CSS**. It is light enough to run on Cloudflare's free plan. Public pages are server-rendered and cached. Admin pages use small interactive islands.
- **Cloudflare Workers/Pages** (free) for hosting. Every pull request gets its own preview link.
- **Cloudflare R2** (free up to 10 GB) for photos. Photos are not stored in Supabase.
- **Supabase** (free plan): Postgres database and Auth (Google sign-in, restricted to the association's Google Workspace domain).
  - A daily GitHub Action makes a small query so the free project never gets paused for inactivity.
  - A nightly GitHub Action backs up the database to R2, because the free plan has no backups.
- Translations: Astro i18n routing, with `/en/...` and `/pt/...`. Machine translation of `about` uses the free tier of the DeepL API.

## Rules for working safely

1. **Never work directly on `main`.** Start each task on a new branch with a short descriptive name, e.g. `add-size-filter`.
2. Commit often, with clear messages. When a task is done, open a **pull request** and give Holly the preview link to check, ideally on her phone.
3. **Only the DEV Supabase project** may be changed from here. Never use production keys and never change the production database. Production changes go through migrations that run automatically when Michiel merges.
4. All database changes go in **migration files** in `supabase/migrations/`. Never change tables by hand.
5. Every table has **Row Level Security** turned on. The public can only read published animals. Only signed-in admins can write.
6. Never put secrets (API keys, passwords) in code or commits. They live in `.env.local` (not committed) and in the Cloudflare and GitHub settings.
7. Keep it simple. Prefer fewer dependencies and boring, well-known solutions.
8. Images: resize and compress on upload (max ~1600px wide, WebP) so phone photos don't fill storage or slow the site down.

## Working with GitHub, Supabase and Cloudflare

**Do it yourself with the CLIs; don't send Michiel to dashboards.** Michiel is logged in on this Mac to:
- GitHub: `gh`
- Supabase: `npx supabase`
- Cloudflare: `npx cf` (or `npx wrangler`)

Use them for repository settings, secrets and variables, Actions runs, buckets, Workers settings and Supabase configuration. If a CLI says it isn't logged in, ask Michiel to log in once (e.g. `npx supabase login`, `npx cf login`) instead of doing the change by hand.

**Only ask Michiel first for:**
- **Billing and plans**: anything that costs money or changes a plan or subscription.
- **Google Cloud Console**: creating or changing the Google OAuth client.
- **Anything destructive**: deleting projects, buckets, data or files in storage, or force-pushing to `main`.

The rules below still apply:
- Never print, log or commit secret values. Set them straight from `.env.local` or the CLI's own prompt.
- Only the DEV Supabase project is changed from here. Production changes go through migrations (rule 3).
- Database changes go in migration files (rule 4).

## Data model (starting point)

The old Notion fields were Type, Title, Image, Image2, About, Sex, Weight, DOB, Location, Date In, AdoptedDate and Status.

**animals**
- `id`, `slug` (for URLs, e.g. `agave`), `name`
- `species`: dog | cat
- `sex`: male | female | unknown
- `status`: draft | available | reserved | fostered | adopted | deceased
- `size`: small | medium | large (dogs)
- `age_group`: baby | young | adult | senior, and an optional `birth_date` (often unknown)
- `weight_kg` (optional)
- `good_with_dogs`, `good_with_cats`, `good_with_kids`: yes | no | unknown
- `neutered`, `vaccinated`, `microchipped`: boolean
- `special_needs` (short text, optional)
- `about_en`, `about_pt`, `about_pt_reviewed` (boolean)
- `canil_ref`: the kennel's own animal number, so an animal can be matched to the kennel's own records. Internal only, never shown publicly.
- `kennel_location` (internal only, never shown publicly)
- `date_in`, `adopted_date`
- `featured` (boolean, for "urgent / longest waiting")
- `created_at`, `updated_at`, `updated_by`

**animal_photos**: `id`, `animal_id`, `storage_path`, `position` (order), `is_cover`

**site_texts**: shared texts that appear on many pages (mission, how to adopt, volunteering, donation details) in English and Portuguese, editable by admins.

**admins**: which Google accounts may sign in. There are only one or two admins at the moment (Holly, and maybe one helper later). Every admin can do everything: add, edit, publish and delete. No role system for now.

## Privacy and the kennel's spreadsheet

- The kennel keeps a master spreadsheet with **very sensitive information** (personal data and private comments). It must **never** go into this repo, the database, a commit, a log, or any AI tool. Never ask for it, and never write code that reads it.
- This site only holds what is needed to rehome animals. The volunteers enter it themselves.
- Internal fields (`canil_ref`, `kennel_location`) are visible to signed-in admins only, enforced by RLS. They must never appear in public pages, the public API or Open Graph tags.

## Incomplete data is normal

Animals often arrive with information missing (no age, no weight, unknown behaviour with cats, no good photo yet). So:
- **Every field is optional except `name` and `species`.** An animal can be saved as `draft` with just those.
- To **publish** an animal (set it to `available`) it also needs at least one photo and some `about_en` text. The admin form shows clearly what is still missing.
- Public pages hide empty fields gracefully. They never show "unknown" or "null". Filters treat `unknown` as its own option, or ignore it.

## Pages

Public:
- Home
- Dogs / Cats overview with filters: species, sex, size, age group, good with cats/dogs/kids
- Animal detail page with photos, story, facts, the shared "how to adopt" text, a share button, and contact/donate buttons
- **Adopted!** page (success stories)
- How to adopt / Visit us (walking mornings: Tuesday and Thursday)
- Donate: IBAN with a copy button, MB WAY details, and later online payments
- Volunteer, Contact

Admin (`/admin`, mobile-first):
- List of animals with a quick status switch
- Add/edit an animal: take or upload photos, fill a short form, save
- Edit the shared site texts

Every animal page needs good **Open Graph tags** (photo, name, first line of the story) so links shared on WhatsApp, Facebook and Instagram look good. This matters a lot for adoptions.

## Moving away from Notion (one-time migration)

The animals currently live in a public Notion database. **Notion will not be used after go-live.** The import from Notion is a temporary migration tool, not a sync:
- A script in `scripts/import-notion/` reads the Notion database through the Notion API (`NOTION_TOKEN` in `.env.local`, never committed). It downloads every photo straight away, because Notion file links expire, and uploads them to R2.
- It matches animals on their Notion page ID (`notion_id`, a temporary column), so it can be run again without creating duplicates.
- Field mapping: Title → name, Type → species, Sex → sex, Image/Image2 → photos, About → about_en, Weight → weight_kg, DOB → birth_date, Location → kennel_location, Date In → date_in, AdoptedDate → adopted_date. Status PUBLISHED → available. Animals in the "Adopted!" view → adopted. Anything else → draft.
- Run it now to fill the site with real data. Run it once more at go-live, after the volunteers stop editing Notion. After that, delete the script, the `notion_id` column and the Notion integration.

## Roadmap (do in this order)

1. Skeleton: Astro app, Supabase connection, Google sign-in for admins, deploy to Cloudflare *(Michiel)*
2. Database tables + RLS + photo storage in R2
3. Import the existing animals from Notion (see above)
4. Public: overview with filters + animal detail page
5. Admin: add/edit animal with photos, status switch
6. Portuguese: translations of the interface + auto-translation of `about`
7. Adopted page, donate page, other content pages
8. Design and polish *(only after everything above works with real data)*
9. Go-live: final Notion import, switch the domain, archive and unpublish Notion
10. Later: online donations and per-animal sponsorship (Stripe), once the association's paperwork is in order
