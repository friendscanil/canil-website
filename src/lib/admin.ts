// Shared bits for the admin pages.
import type { Database } from './database.types';

export type Status = Database['public']['Enums']['animal_status'];
export const STATUSES: Status[] = ['draft', 'available', 'reserved', 'fostered', 'adopted', 'deceased'];

/** How each status is shown to volunteers. */
export const STATUS_LABEL: Record<Status, string> = {
  draft: 'Draft',
  available: 'Available',
  reserved: 'Reserved',
  fostered: 'In foster care',
  adopted: 'Adopted 🎉',
  deceased: 'Passed away',
};

export const STATUS_STYLE: Record<Status, string> = {
  draft: 'bg-white text-black/70 ring-1 ring-black/15',
  available: 'bg-green-100 text-green-900',
  reserved: 'bg-amber-100 text-amber-900',
  fostered: 'bg-sky-100 text-sky-900',
  adopted: 'bg-red text-white',
  deceased: 'bg-black/10 text-black/60',
};

/** The tabs of the admin list, and which statuses each one shows. */
export const TABS = {
  site: { label: 'On the site', statuses: ['available', 'reserved', 'fostered'] },
  drafts: { label: 'Drafts', statuses: ['draft'] },
  adopted: { label: 'Adopted', statuses: ['adopted'] },
  other: { label: 'Passed away', statuses: ['deceased'] },
} as const satisfies Record<string, { label: string; statuses: Status[] }>;
export type Tab = keyof typeof TABS;

// ---------------------------------------------------------------- the dog details form

type Enums = Database['public']['Enums'];
type AnimalUpdate = Database['public']['Tables']['animals']['Update'];

export const SIZES: Enums['animal_size'][] = ['small', 'medium', 'large'];
export const AGE_GROUPS: Enums['age_group'][] = ['baby', 'young', 'adult', 'senior'];
export const AGE_LABEL: Record<Enums['age_group'], string> = { baby: 'Puppy', young: 'Young', adult: 'Adult', senior: 'Senior' };

/** The internal fields, only ever shown to signed-in volunteers. */
export interface InternalFields {
  canil_ref: string | null;
  kennel_location: string | null;
}

/**
 * Reads the details form (sent as JSON with the form's field names) into database values.
 * Every field is optional except the name. Returns a plain-English error when something is off.
 */
export function parseDogForm(body: Record<string, unknown> | null):
  | { ok: true; animal: AnimalUpdate & { name: string }; internal: InternalFields }
  | { ok: false; error: string } {
  const text = (key: string, max: number) => {
    const v = typeof body?.[key] === 'string' ? (body[key] as string).trim() : '';
    return v ? v.slice(0, max) : null;
  };
  const oneOf = <T extends string>(key: string, allowed: readonly T[]): T | null =>
    (allowed as readonly string[]).includes(body?.[key] as string) ? (body![key] as T) : null;
  const yesNo = (key: string) => oneOf(key, ['yes', 'no'] as const) ?? 'unknown';
  const bool = (key: string) => (body?.[key] === 'yes' ? true : body?.[key] === 'no' ? false : null);
  const date = (key: string) => {
    const v = text(key, 10);
    return v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : null;
  };

  const name = text('name', 60)?.replace(/\s+/g, ' ');
  if (!name) return { ok: false, error: 'Please fill in a name.' };

  let weight: number | null = null;
  const weightText = text('weight_kg', 10);
  if (weightText) {
    weight = Math.round(Number(weightText.replace(',', '.')) * 10) / 10;
    if (!(weight > 0 && weight < 150)) return { ok: false, error: 'The weight should be a number of kilos, like 12 or 12.5.' };
  }
  const birth = date('birth_date');
  if (birth && birth > new Date().toISOString().slice(0, 10)) return { ok: false, error: 'The date of birth is in the future.' };

  return {
    ok: true,
    animal: {
      name,
      sex: oneOf('sex', ['male', 'female'] as const) ?? 'unknown',
      size: oneOf('size', SIZES),
      age_group: oneOf('age_group', AGE_GROUPS),
      birth_date: birth,
      weight_kg: weight,
      good_with_dogs: yesNo('good_with_dogs'),
      good_with_cats: yesNo('good_with_cats'),
      good_with_kids: yesNo('good_with_kids'),
      neutered: bool('neutered'),
      vaccinated: bool('vaccinated'),
      microchipped: bool('microchipped'),
      special_needs: text('special_needs', 300),
      about_en: text('about_en', 5000),
      date_in: date('date_in'),
      featured: body?.featured === 'on' || body?.featured === true,
    },
    internal: { canil_ref: text('canil_ref', 50), kennel_location: text('kennel_location', 100) },
  };
}
