# Open questions

Decisions that Michiel and Holly still have to make. Claude Code: when a task depends on one of these, **don't guess**. Use a clear placeholder (e.g. `TODO: donate link to be added`) and remind Michiel or Holly. When a question is answered, move it to "Decided" with the answer and the date.

## Open

| # | Question | Who | Needed by |
|---|---|---|---|
| 6 | Online donations (Stripe Payment Link or similar): **a separate project**, done later by other people once the paperwork is in order. The site does not wait for it: the Donate page shows the bank details. When the link exists, add a red "Donate online" button on the Donate page. | Separate project | Later (roadmap step 11) |
| 3 | Check who has access to the Canva design (Holly has access, confirm who else). | Holly | Before go-live |
| 12 | Buy web licences for **Black Mango** (Creativemedialab, e.g. MyFonts or Design Cuts) and **Agrandir** (Pangram Pangram). Paid once, roughly €50–60 together; check that each licence covers a website and its page views. Put the `.woff2` files and licences in `public/fonts/`; until then the free stand-ins Fraunces and DM Sans are used. | Michiel | Before go-live |
| 11 | Super Plants licence for web use. **We assume it's licensed and already use it** (decided 2026-12-19; it's on the old site too), but it must be confirmed before go-live. What we found is in `public/fonts/super-plants-LICENSE.md`: the designer's FontSpace page says "Free for personal use & commercial use", but nothing explicit about websites, and the designer's own site is gone. Get written confirmation from the designer (FontSpace Contact link) or buy a licence, and put it in that file. | Michiel | **Before go-live** |
| 14 | Find a volunteer who keeps the **cats** up to date in the admin. Until then the Cats page is a plain content page (dogs only in the database pages). | Holly | Whenever someone is found |

## Decided

| # | Question | Answer | Date |
|---|---|---|---|
| 1 | Is the IBAN on the old site correct? | Yes. Show it as: PT50 0010 0000 4780 9000 0010 8, BIC BBPIPTPL, BPI Lagoa, Associação dos Amigos do Canil de Portimão. | 2026-12-19 |
| 2, 7 | Email address | info@friendscanilportimao.com for everything (dogs, cats, donations, volunteering). Not Mandy's address or the old Gmail address. | 2026-12-20 |
| 5 | When does Notion stop? | When the new site is finished: final import, then go-live. | 2026-12-19 |
| 4 | Menu and page structure | Go with the proposal below for now. It can still change later. | 2026-12-19 |
| 8 | Online donations wanted? | Yes: a Donate button that opens an online payment link (Stripe or similar), next to the bank details. No payment code on our own site: an external hosted link only. | 2026-12-19 |
| 9a | Fonts | Keep **Super Plants** for headings (the logo font, part of the brand). Self-hosted now, assuming it's licensed; Michiel confirms the licence before go-live (#11). Replace Black Mango (menu) and Agrandir (body) with free Google Fonts that fit next to it; the pairing is chosen in #9. | 2026-12-19 |
| 9 | Font pairing for menu and body | Use the original Canva fonts (Black Mango, Agrandir) once licensed (#12). Until then, free stand-ins: Fraunces (menu/accents) and DM Sans (body). | 2026-12-19 |
| 13 | The kennel's address and map link | R. do Bairro Coca Maravilhas, 8500-480 Portimão, Portugal, with a Google Maps link. In the footer, on Contact and on Cats. | 2026-12-20 |
| 10 | Logo and drawings as SVG | Made from Holly's Canva export of the logo ("FCP WEBSITE LOGO FINAL", PDF): sharp vector logo, cat on its back and sitting dog in `public/brand/`. The red heart is only a picture (not used on the site yet). | 2026-12-21 |
| 15 | Design direction | Menu **A** (light beige bar). Animal card **C** (cream card, rounded photo, fact pills). Cats: a content page with text and photos, no database cards, until someone keeps the cat data up to date (#14). Details in CLAUDE.md. | 2026-12-20 |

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
