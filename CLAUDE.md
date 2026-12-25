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

- Roughly 120 dogs and 50 cats are at the kennel at a time, with 10–15 animals coming in or leaving each week.
- **Dogs only, for now** (decided 2026-12-20): the cat team doesn't keep its animals up to date, so the site starts with **dogs only** in the database pages. The **Cats** page is a plain content page: the cat team's text, visiting times (weekdays 14:00–16:00), how to get in touch, and a few general cat photos. No cat cards, no cat filters, no cats on the Adopted page. Cat records imported from Notion stay in the database but are not shown. When someone is found to keep the cats up to date (open question #14), the Cats page becomes a list like Dogs.
- **Two audiences:**
  1. **Visitors** (adopters and donors) browse the animals, filter them, read their stories, share them, and get in touch or donate.
  2. **Volunteers** (admins) add and update animals, mostly **on a phone at the kennel**. Speed matters most here: adding an animal with photos should take about a minute, and marking it adopted should take one tap.
- **Languages:** English and European Portuguese (pt-PT). Admins write in English, and the Portuguese text is machine-translated on save. Admins can correct the translation.

## Scope: the whole site is rebuilt

This is a **complete replacement** of friendscanilportimao.com, not just an animal database bolted onto the old site.
- **Every page of the current Canva site** gets a new version on this site, with its content carried over **in its original wording**. Nothing stays on Canva. The page list below is the starting point, and it is checked against the live Canva site in the content inventory step.
- The **animal pages** (overview, detail, adopted) replace the Notion pages and get a new design, not a copy of Notion's look.
- **One design for everything**: home, animal pages, content pages and the admin screens share the same colours, fonts, components and tone. It must look good and work fast on a phone first, because most visitors arrive from a link shared on social media.
- Design happens in two moments: a **design direction** (logo use, colours, fonts, the look of an animal card) agreed before the public pages are built, and **polish** at the end. Until the direction is agreed, keep pages plain and functional.

## Current site (content inventory, in progress)

**Home page of the Canva site, top to bottom:**
1. Menu: Adopt · Donate · Contact
2. Hero: full-width photo with the logo (line drawing of a dog and a cat + "Friends of Canil de Portimão")
3. Six photo tiles linking to: Adoption process · Dogs for adoption · Meet the cats (weekdays 14:00–16:00) · Get involved · Donate · Foster
4. About: "Friends of Canil de Portimão (FCP) is the registered non-profit organisation of volunteers who take care of the Canil de Portimão's dogs and cats and help find them suitable homes." Plus a call for volunteers, fosters and donations, and a button "Cats + dogs ready for homes"
5. **Dogs of the moment**: 3 featured dogs as polaroid cards. On the new site this comes from `featured` animals, so it is never out of date.
6. **The cat team welcomes you**: 30–50 cats at the canil and in foster care. Visit on weekdays 14:00–16:00 and someone from the cat team helps you find a match.
7. **Volunteer spotlight**: one or two volunteers celebrated each month (photo + text) → an editable "spotlight" block in the admin.
8. Connect with us (Facebook + Instagram) and **Volunteer with us** (Learn more)
9. Footer: Get social (Facebook, Instagram)

**All texts of the old site are in `content/current-site.md`.** **Keep the original wording** (Holly, 2026-12-20): a lot of thought went into these texts, so don't rewrite, shorten or "tidy" them, and keep their style (e.g. "9am", not "9:00"). Only fix a clear typo, and say so. If a text needs to change to fit the new site, ask Holly. The old site has only three pages (Home, What can you do, Contact) plus the Notion dog and cat views. The new site splits the long "What can you do" page into clear pages: How to adopt (4 steps), Get involved (dog walking, Puppyland, foster), and Donate.

**Key facts that must appear on the new site:** dog walking mornings Tuesday and Thursday (9:00 in summer, 9:30 in the cooler months); cat visits weekdays 14:00–16:00. **Dog visitors are always sent to the walking mornings**: they're the best way to meet the dogs, while weekday-afternoon visitors for dogs rarely adopt and take the team's time (Holly, 2026-12-20). So the site never invites people to visit the dogs on weekday afternoons; Puppyland (puppy socialisation in Lagoa, daily shifts); Facebook and Instagram links; donation details.

**Look and feel: keep it.** The new site keeps roughly the same look and feel as the Canva site: the line-drawing dog and cat logo and illustrations, the rounded bubbly display font for headings, warm beige/cream backgrounds, bright red accents, black text and photo cards with rounded corners. It is a refresh, not a new brand.

**Design direction (decided 2026-12-20):**
- **Menu: option A**, light: a beige bar (slightly see-through) with the logo in black, menu links in the accent font, the red **Donate** pill on the right. On a phone: logo, Donate and a round menu button that opens two big near-black **DOGS** and **CATS** tiles and then the other links. It stays at the top while scrolling.
- **Animal card: option C**, a cream card with rounded corners, a square rounded photo, the name in the heading font (capitals), small white pills with the facts (Boy/Girl, age, weight; empty ones left out), and a red "Meet <name> →" link. Two per row on a phone, four on a wide screen.
- Home page: a near-black block with rounded corners holding the hero photo, the white logo and white pill buttons (on a phone the photo on top, fading into the logo and buttons; on a wide screen side by side, so no faces are cut off).
- Buttons are rounded pills: red for Donate, near-black for main actions, a black outline for secondary ones. Sections sit on cream blocks with large rounded corners on the beige page. The footer is near-black with the white logo.

**What must get better:**
1. **Navigation.** The old site only had Adopt · Donate · Contact, and visitors had to dig. The new menu:
   - **Dogs · Cats · How to adopt · Get involved** (volunteer, foster, walking mornings) **· Contact**
   - a **Donate** button that always stands out (red)
   - an **EN / PT** switch
   - It stays visible while scrolling. On a phone it becomes a clear menu button, with Dogs, Cats and Donate always reachable in one tap.
   - The footer repeats the key information: visiting times, address and map link, social links, donate.
   - Every animal page has a clear way back to the list it came from, with the filters kept.
2. **The animal list and animal pages use the same style as the rest of the site**: same fonts, colours, rounded photo cards and illustrations. They must not look like a separate tool (as the Notion pages do now). The polaroid cards of "Dogs of the moment" are a good starting point for the animal cards.

## Brand: colours, fonts, logo

**Colours** (measured on the old site; use these exact values, as Tailwind theme colours):

| Name | Hex | Use |
|---|---|---|
| beige | `#DFD9CE` | main background |
| cream | `#F2F1EB` | light sections |
| red | `#FA373C` | accents and buttons (Donate) |
| near-black | `#0F1015` | dark sections |
| black | `#000000` | text |
| white | `#FFFFFF` | text on dark sections and on red |

**Fonts** (decided 2026-12-19, open questions #9 and #11):
- **Headings: Super Plants**, the logo font. It is part of the brand (logo, t-shirts, print), so we keep it. It is self-hosted as `public/fonts/super-plants.woff2`, with its licence status in `public/fonts/super-plants-LICENSE.md`. **We assume it is licensed for web use; Michiel confirms that before go-live** (open question #11). Never load it from a third-party site.
- **Menu/accents: Black Mango. Body text: Agrandir.** Both are paid fonts, and a Canva licence doesn't cover a website, so until Michiel buys web licences (open question #12) we use free stand-ins: **Fraunces** (menu/accents) and **DM Sans** (body). All fonts are self-hosted in `public/fonts/` (see the README there) and set up in `src/styles/global.css` as Tailwind fonts: `font-heading` (Super Plants), `font-accent` (Fraunces) and `font-sans` (DM Sans, the default). Never load fonts from Google or another third party. Super Plants has **capital letters only**: use it for short headings.

The brand colours are Tailwind colours too: `beige`, `cream`, `red`, `near-black` (e.g. `bg-beige`, `text-red`).

**Logo and illustrations** are in `public/brand/`, as PNGs for now: `logo-white.png` (dog + cat + name, white, for dark or photo backgrounds), `logo-heart-red.png` (heart with a cat and dog profile; has empty space below, crop before use) and `illustration-cat-on-back.png` (black line drawing). Each also has an **SVG** next to it (same name, `.svg`), single colour with `fill="currentColor"`, so it can be shown in white, black or red: inline it, or use it as a CSS mask. `logo-white.svg`, `illustration-cat-on-back.svg` and `illustration-dog-sitting.svg` are made from Holly's Canva PDF of the logo (sharp vectors, 2026-12-21); `logo-heart-red.svg` is still a tracing of a picture. The PNGs are the untouched originals. Photos from the old site are in `content/photos/` (see the README there).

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

## Open questions

Decisions that still have to be made are in `content/open-questions.md`. Check it before building something that depends on one. Never guess an answer: use a placeholder and remind Michiel or Holly.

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
- To **publish** an animal (set it to `available`, `reserved` or `fostered`) it also needs **at least one photo**. A story (`about_en`) is optional. The admin form shows clearly what is still missing.
- Public pages hide empty fields gracefully. They never show "unknown" or "null". Filters treat `unknown` as its own option, or ignore it.

## Pages

Public:
- Home
- Dogs overview with filters: sex, size, age group, good with cats/dogs/kids
- Cats: a content page for now (see "Dogs only, for now" above)
- Animal detail page with photos, story, facts, the shared "how to adopt" text, a share button, and contact/donate buttons
- **Adopted!** page (success stories)
- How to adopt / Visit us (walking mornings: Tuesday and Thursday)
- Donate: a button to an external online payment link (Stripe Payment Link or similar, see open question #6), bank details with a copy button, and donating goods. We never handle card data on our own site.
- Volunteer, Contact

Admin (`/admin`, mobile-first):
- List of animals with a quick status switch
- Add/edit an animal: take or upload photos, fill a short form, save
- Edit the shared site texts

Every animal page needs good **Open Graph tags** (photo, name, first line of the story) so links shared on WhatsApp, Facebook and Instagram look good. This matters a lot for adoptions.

## Moving away from Notion (one-time migration)

The animals currently live in a public Notion database. **Notion will not be used after go-live.** The import from Notion is a temporary migration tool, not a sync:
- A script in `scripts/import-notion/` reads the Notion database from its **public page** (catwalk.notion.site, the same data anyone sees in a browser), so it needs no Notion login or token. Run `npm run import:notion` for a practice report, add `-- --write` to import. Reports go to `scripts/import-notion/reports/` (not committed: they contain kennel locations). It downloads every photo straight away, because Notion file links expire, and uploads them to R2.
- It matches animals on their Notion page ID (`notion_id`, a temporary column), so it can be run again without creating duplicates.
- Field mapping: Title → name, Type → species, Sex → sex, Image/Image2 → photos, About → about_en, Weight → weight_kg, DOB → birth_date, Location → kennel_location, Date In → date_in, AdoptedDate → adopted_date. Status PUBLISHED → available (draft if it has no photo). Status "PUBLISHED | adopted 🎉" (the "Adopted!" view) → adopted. Location "deceased" → deceased (hidden). Anything else → draft. A weight of 0 means empty.
- Run it now to fill the site with real data. Run it once more at go-live, after the volunteers stop editing Notion. After that, delete the script, the `notion_id` column and the Notion integration.

## Roadmap (do in this order)

1. Skeleton: Astro app, Supabase connection, Google sign-in for admins, deploy to Cloudflare *(Michiel)*
2. Database tables + RLS + photo storage in R2
3. Import the existing animals from Notion (see above)
4. Content inventory + design direction: list every page and text on the current Canva site (Michiel/Holly provide them), and agree the look of the site with Michiel and Holly
5. Public: overview with filters + animal detail page
6. Admin: add/edit animal with photos, status switch
7. Portuguese: translations of the interface + auto-translation of `about`
8. Adopted page, donate page and all other pages from the content inventory
9. Design polish *(only after everything above works with real data)*
10. Go-live (planned early January 2027): final Notion import, **copy the volunteers' text changes (`site_texts`, incl. the spotlight and its photo) from DEV to production** (promised to the testers) and the `admins` list, **switch automatic translation back on** (`AUTO_TRANSLATE` in `src/lib/translate.ts`, off since 2026-12-25 to save DeepL characters while texts are rewritten) and translate everything changed in the meantime (dog stories: `npm run translate:stories`; page texts and the spotlight: rows in `site_texts` with an empty `text_pt`, needs a small addition to that script), switch the domain, archive and unpublish Notion
11. Later: online donations and per-animal sponsorship (Stripe), once the association's paperwork is in order
