// Which texts volunteers can change on the admin "Texts" page, grouped by page.
// The original wording stays in src/content/pages.ts and src/i18n/ui.ts. A changed text is stored
// in site_texts under its key; "Back to the original" deletes that row.
// Menu and button labels are left out on purpose: they rarely change.
import { pageTexts, type PageTexts } from './pages';
import { ui, type Lang, type UiKey } from '../i18n/ui';

/** Where a text appears: `page:<path in pages.ts>` or `ui:<key in ui.ts>`. */
type Target = `page:${string}` | `ui:${UiKey}`;

export interface EditableText {
  /** Key in site_texts (a–z, 0–9, _). */
  key: string;
  label: string;
  /** Short note, e.g. where else the text appears. */
  note?: string;
  /** Headings are short: one line. */
  short?: boolean;
  /** All places that show this text. The first one holds the original wording. */
  targets: Target[];
}

export interface TextGroup {
  slug: string;
  title: string;
  /** Public page to look at, without the language (e.g. "adopt/"). */
  path: string;
  texts: EditableText[];
}

const ALSO_FOOTER = 'Also in the footer of every page.';

export const TEXT_GROUPS: TextGroup[] = [
  {
    slug: 'home',
    title: 'Home',
    path: '',
    texts: [
      { key: 'home_about', label: 'About', targets: ['page:home.about'] },
      { key: 'home_dogs_title', label: 'Dogs of the moment: heading', short: true, targets: ['page:home.dogsTitle'] },
      { key: 'home_dogs_text', label: 'Dogs of the moment: text', targets: ['page:home.dogsText'] },
      { key: 'home_spotlight_title', label: 'Volunteer spotlight: heading', short: true, targets: ['page:home.spotlightTitle'] },
      { key: 'home_spotlight_intro', label: 'Volunteer spotlight: intro', note: 'The text about this month’s volunteer is under Volunteer spotlight.', targets: ['page:home.spotlightIntro'] },
      { key: 'home_connect', label: 'Connect with us: heading', short: true, targets: ['page:home.connect'] },
      { key: 'home_volunteer', label: 'Volunteer with us: heading', short: true, targets: ['page:home.volunteer'] },
    ],
  },
  {
    slug: 'adopt',
    title: 'How to adopt',
    path: 'adopt/',
    texts: [
      { key: 'adopt_title', label: 'Page heading', short: true, targets: ['page:adopt.title'] },
      ...[1, 2, 3, 4].flatMap((n) => [
        { key: `adopt_step${n}_title`, label: `Step ${n}: heading`, short: true, targets: [`page:adopt.steps.${n - 1}.title`] as Target[] },
        { key: `adopt_step${n}_text`, label: `Step ${n}: text`, targets: [`page:adopt.steps.${n - 1}.text`] as Target[] },
      ]),
      { key: 'adopt_stay_in_touch', label: 'Stay in touch', note: 'Also at the top of Happy endings.', targets: ['page:adopt.stayInTouch', 'page:adopted.intro'] },
    ],
  },
  {
    slug: 'get-involved',
    title: 'Get involved',
    path: 'get-involved/',
    texts: [
      { key: 'involved_title', label: 'Page heading', short: true, targets: ['page:involved.title'] },
      { key: 'walking_title', label: 'Dog walking: heading', short: true, targets: ['page:involved.walking.title'] },
      ...[1, 2, 3].map((n) => ({ key: `walking_text${n}`, label: `Dog walking: paragraph ${n}`, targets: [`page:involved.walking.text.${n - 1}`] as Target[] })),
      { key: 'puppyland_title', label: 'Puppyland: heading', short: true, targets: ['page:involved.puppyland.title'] },
      { key: 'puppyland_text', label: 'Puppyland: text', targets: ['page:involved.puppyland.text'] },
      { key: 'foster_title', label: 'Foster: heading', short: true, targets: ['page:involved.foster.title'] },
      ...[1, 2, 3].map((n) => ({ key: `foster_text${n}`, label: `Foster: paragraph ${n}`, targets: [`page:involved.foster.text.${n - 1}`] as Target[] })),
    ],
  },
  {
    slug: 'cats',
    title: 'Cats',
    path: 'cats/',
    texts: [
      { key: 'cats_title', label: 'Heading', short: true, note: 'Also on the home page.', targets: ['page:cats.title'] },
      { key: 'cats_text', label: 'Text', note: 'Also on the home page.', targets: ['page:cats.text'] },
      { key: 'cats_when', label: 'Visiting times', short: true, note: 'Also on the home page photo tile.', targets: ['page:cats.when', 'page:home.tiles.cats'] },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact',
    path: 'contact/',
    texts: [
      { key: 'contact_title', label: 'Page heading', short: true, targets: ['page:contact.title'] },
      { key: 'contact_intro', label: 'Intro', targets: ['page:contact.intro'] },
      { key: 'contact_dogs', label: 'Dogs: heading', short: true, note: ALSO_FOOTER, targets: ['page:contact.dogs', 'ui:footer.walks'] },
      { key: 'walking_times', label: 'Dogs: walking mornings', note: 'Also in the footer and in the About block on the home page.', targets: ['page:contact.dogsWhen', 'ui:footer.walksWhen'] },
      { key: 'contact_dogs_email', label: 'Dogs: line above the email address', short: true, targets: ['page:contact.dogsEmail'] },
      { key: 'contact_cats', label: 'Cats: heading', short: true, note: ALSO_FOOTER, targets: ['page:contact.cats', 'ui:footer.canil'] },
      { key: 'cats_visiting', label: 'Cats: visiting times', note: ALSO_FOOTER, targets: ['page:contact.catsWhen', 'ui:footer.canilWhen'] },
      { key: 'contact_cats_email', label: 'Cats: line above the email address', short: true, note: 'Also on the Cats page.', targets: ['page:contact.catsEmail'] },
      { key: 'contact_address', label: 'Address: heading', short: true, targets: ['page:contact.address'] },
    ],
  },
  {
    slug: 'donate',
    title: 'Donate',
    path: 'donate/',
    texts: [
      { key: 'donate_title', label: 'Page heading', short: true, targets: ['page:donate.title'] },
      { key: 'donate_text', label: 'Text', targets: ['page:donate.text'] },
      { key: 'donate_bank_title', label: 'Bank transfer: heading', short: true, note: 'The bank details themselves can’t be changed here, so a typo can never send donations to the wrong account.', targets: ['page:donate.bankTitle'] },
      { key: 'donate_goods_title', label: 'Donating items: heading', short: true, targets: ['page:donate.goodsTitle'] },
      { key: 'donate_goods', label: 'Donating items: text', targets: ['page:donate.goods'] },
      { key: 'donate_closing', label: 'Closing line', targets: ['page:donate.closing'] },
    ],
  },
  {
    slug: 'happy-endings',
    title: 'Happy endings',
    path: 'happy-endings/',
    texts: [
      { key: 'adopted_title', label: 'Page heading', short: true, targets: ['page:adopted.title'] },
    ],
  },
  {
    slug: 'dog-pages',
    title: 'Dog pages',
    path: 'dogs/',
    texts: [
      { key: 'mission_title', label: 'Our mission: heading', short: true, note: 'On every dog page and under the list of dogs.', targets: ['ui:mission.title'] },
      { key: 'mission_text', label: 'Our mission: text', targets: ['ui:mission.text'] },
      { key: 'walk_title', label: 'Would you like to volunteer?: heading', short: true, targets: ['ui:walk.title'] },
      { key: 'walk_text', label: 'Would you like to volunteer?: text', targets: ['ui:walk.text'] },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy',
    path: 'privacy/',
    texts: [
      { key: 'privacy_title', label: 'Page heading', short: true, targets: ['page:privacy.title'] },
      { key: 'privacy_intro', label: 'Intro', targets: ['page:privacy.intro'] },
      ...[1, 2, 3, 4, 5].flatMap((n) => [
        { key: `privacy_${n}_title`, label: `Part ${n}: heading`, short: true, targets: [`page:privacy.sections.${n - 1}.title`] as Target[] },
        { key: `privacy_${n}_text`, label: `Part ${n}: text`, targets: [`page:privacy.sections.${n - 1}.text`] as Target[] },
      ]),
      { key: 'privacy_updated', label: 'Last updated', short: true, note: 'Change the date when you change this page.', targets: ['page:privacy.updated'] },
    ],
  },
];

export const ALL_TEXTS = TEXT_GROUPS.flatMap((g) => g.texts);
export const textByKey = new Map(ALL_TEXTS.map((t) => [t.key, t]));

// ---- Reading and writing texts by their place ----

function getPath(object: unknown, path: string): string {
  return path.split('.').reduce<any>((o, part) => o?.[part], object) as string;
}
function setPath(object: unknown, path: string, value: string) {
  const parts = path.split('.');
  const last = parts.pop()!;
  const parent = parts.reduce<any>((o, part) => o[part], object);
  parent[last] = value;
}

/** The original wording of a text, as in the code. */
export function originalText(text: EditableText, lang: Lang): string {
  const [kind, path] = text.targets[0].split(/:(.*)/s) as ['page' | 'ui', string];
  return kind === 'page' ? getPath(pageTexts(lang), path) : ui[lang][path as UiKey];
}

/** A changed text, as stored in site_texts. */
export interface StoredText {
  text_en: string;
  text_pt: string;
  text_pt_reviewed: boolean;
}

/** What a changed text shows in a language (null: the original). */
export function shownText(text: EditableText, stored: StoredText | undefined, lang: Lang): string {
  const original = originalText(text, lang);
  if (!stored) return original;
  if (lang === 'en') return stored.text_en || original;
  if (stored.text_pt_reviewed && stored.text_pt) return stored.text_pt; // corrected by a volunteer
  if (stored.text_en === originalText(text, 'en')) return original; // English unchanged
  return stored.text_pt || stored.text_en; // translated, or English until the translation is ready
}

/** All page texts and interface texts of a language, with the changes volunteers made. */
export function applyChanges(stored: Map<string, StoredText>, lang: Lang) {
  const page: PageTexts = structuredClone(pageTexts(lang));
  const uiChanges: Partial<Record<UiKey, string>> = {};
  for (const text of ALL_TEXTS) {
    const row = stored.get(text.key);
    if (!row) continue;
    const value = shownText(text, row, lang);
    for (const target of text.targets) {
      const [kind, path] = target.split(/:(.*)/s) as ['page' | 'ui', string];
      if (kind === 'page') setPath(page, path, value);
      else uiChanges[path as UiKey] = value;
    }
  }
  return { page, uiChanges };
}
