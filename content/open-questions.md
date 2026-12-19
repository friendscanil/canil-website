# Open questions

Decisions that Michiel and Holly still have to make. Claude Code: when a task depends on one of these, **don't guess**. Use a clear placeholder (e.g. `TODO: donate link to be added`) and remind Michiel or Holly. When a question is answered, move it to "Decided" with the answer and the date.

## Open

| # | Question | Who | Needed by |
|---|---|---|---|
| 6 | Online donations: which provider (Stripe Payment Link preferred) and the link itself. Michiel sets up the account. Until then the Donate button shows a placeholder and the bank details work as they do now. | Michiel | Donate page (step 8) |
| 7 | A shared email address for cat enquiries, after talking to Mandy. Until then, use Mandy's current address from the old site. | Michiel, with Mandy | Before go-live |
| 3 | Check who has access to the Canva design (Holly has access, confirm who else). | Holly | Before go-live |
| 9 | Fonts: pick the menu/body pairing (free Google Fonts) to go with Super Plants. Compare them on `/design/fonts`. | Michiel and Holly | Design direction (step 4) |
| 11 | Super Plants licence for web use. Checked 2026-12-19: the designer's site (allsuperfont.com) is gone. The FontSpace download has no licence from the designer: only FontSpace's own note "license: Freeware", and the font file itself has no copyright or licence fields (its embedding flag allows embedding, but that is a technical setting, not a licence). The only statement from the designer is on their FontSpace page: "Free for personal use & commercial use", which doesn't mention websites. Michiel decides: rely on that statement (keep a dated screenshot of the page in `public/fonts/`), ask the designer in writing via FontSpace's Contact link, or buy a licence. Don't self-host it before this is settled. | Michiel | Before Super Plants goes on the site |
| 10 | Logo and illustrations as SVG: check the traced SVGs on `/design/logos`, and export proper SVGs from Canva if they're not good enough. | Holly | Design direction (step 4) |

## Decided

| # | Question | Answer | Date |
|---|---|---|---|
| 1 | Is the IBAN on the old site correct? | Yes. Show it as: PT50 0010 0000 4780 9000 0010 8, BIC BBPIPTPL, BPI Lagoa, Associação dos Amigos do Canil de Portimão. | 2026-12-19 |
| 2 | Email for cat enquiries | For now Mandy's current address (as on the old site). Later a separate association address (see #7). | 2026-12-19 |
| 5 | When does Notion stop? | When the new site is finished: final import, then go-live. | 2026-12-19 |
| 4 | Menu and page structure | Go with the proposal below for now. It can still change later. | 2026-12-19 |
| 8 | Online donations wanted? | Yes: a Donate button that opens an online payment link (Stripe or similar), next to the bank details. No payment code on our own site: an external hosted link only. | 2026-12-19 |
| 9a | Fonts | Keep **Super Plants** for headings (the logo font, part of the brand), self-hosted once its licence is confirmed (#11). Replace Black Mango (menu) and Agrandir (body) with free Google Fonts that fit next to it; the pairing is chosen in #9. | 2026-12-19 |

## Menu and pages (decision #4, can still change)

**Menu (desktop):** Logo (→ home) · Dogs · Cats · Adopt ▾ (How to adopt, Happy endings) · Get involved ▾ (Dog walking, Puppyland, Foster) · Contact · EN/PT · **[Donate]** (red button)

**Menu (phone):** a sticky bar with the logo, the red **Donate** button and a menu button. The menu opens with two big tiles at the top (Dogs, Cats), then the other links.

**Pages (each in /en and /pt):**
- `/`: Home
- `/dogs`, `/dogs/[name]`: dogs with filters, and the page for each dog
- `/cats`, `/cats/[name]`: the same for cats
- `/adopt`: How to adopt (4 steps, costs, the "dangerous dogs" rules, FAQ)
- `/happy-endings`: adopted animals
- `/get-involved`: dog walking, Puppyland and foster (one page with sections, each reachable directly)
- `/donate`: online button, bank details with a copy button, donating goods
- `/contact`: dogs, cats, social media, visiting times
- `/privacy`: privacy policy (needed for the Google sign-in and the contact details)

**Footer on every page:** visiting times (dog walks Tue/Thu 9:00 summer / 9:30 winter; canil weekdays 14:00–16:00), the email addresses, Instagram and Facebook, a Donate link, Happy endings, Privacy, and a small "Volunteer login" link to /admin.
