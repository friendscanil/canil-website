// Reading animals for the PUBLIC pages. Only public columns are selected (never canil_ref or
// kennel_location, which live in animal_internal), and the connection never uses a visitor's
// sign-in, so a signed-in volunteer sees exactly what everyone else sees.
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';
import { photoUrl } from './photos';
import type { Lang, UiKey } from '../i18n/ui';

type Enums = Database['public']['Enums'];
export type Sex = Enums['sex'];
export type Size = Enums['animal_size'];
export type AgeGroup = Enums['age_group'];
export type YesNo = Enums['yes_no_unknown'];

/** Statuses shown on the Dogs page. Adopted dogs go to Happy endings. */
export const LISTED_STATUSES = ['available', 'reserved', 'fostered'] as const;

const PUBLIC_COLUMNS =
  'id, slug, name, species, sex, status, size, age_group, birth_date, weight_kg, ' +
  'good_with_dogs, good_with_cats, good_with_kids, neutered, vaccinated, microchipped, special_needs, ' +
  'about_en, about_pt, date_in, animal_photos(storage_path, position, is_cover)';

export function publicSupabase() {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Supabase is not configured.');
  return createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export interface Animal {
  id: string;
  slug: string;
  name: string;
  sex: Sex;
  status: Enums['animal_status'];
  /** Filled in by a volunteer, or worked out from the weight. */
  size: Size | null;
  /** Filled in by a volunteer, or worked out from the date of birth. */
  ageGroup: AgeGroup | null;
  ageMonths: number | null;
  weightKg: number | null;
  goodWith: { dogs: YesNo; cats: YesNo; kids: YesNo };
  neutered: boolean | null;
  vaccinated: boolean | null;
  microchipped: boolean | null;
  specialNeeds: string | null;
  aboutEn: string | null;
  aboutPt: string | null;
  dateIn: string | null;
  photos: string[]; // public addresses, cover first
}

/** Months since the date of birth, or null when it isn't known (or is in the future). */
function monthsOld(birthDate: string | null): number | null {
  if (!birthDate) return null;
  const born = new Date(birthDate);
  const now = new Date();
  const months = (now.getFullYear() - born.getFullYear()) * 12 + (now.getMonth() - born.getMonth()) - (now.getDate() < born.getDate() ? 1 : 0);
  return months >= 0 ? months : null;
}

/** Dog age groups: puppy under 1, young under 3, adult under 8, senior from 8 years. */
function dogAgeGroup(months: number | null): AgeGroup | null {
  if (months === null) return null;
  if (months < 12) return 'baby';
  if (months < 36) return 'young';
  if (months < 96) return 'adult';
  return 'senior';
}

/** Dog sizes by weight: small under 10 kg, medium under 25 kg, large from 25 kg. */
function dogSize(weightKg: number | null): Size | null {
  if (!weightKg) return null;
  if (weightKg < 10) return 'small';
  if (weightKg < 25) return 'medium';
  return 'large';
}

function toAnimal(row: any): Animal {
  const photos = [...(row.animal_photos ?? [])]
    .sort((a, b) => Number(b.is_cover) - Number(a.is_cover) || a.position - b.position)
    .map((p) => photoUrl(p.storage_path));
  const weightKg = row.weight_kg === null ? null : Number(row.weight_kg);
  const ageMonths = monthsOld(row.birth_date);
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    sex: row.sex,
    status: row.status,
    size: row.size ?? dogSize(weightKg),
    ageGroup: row.age_group ?? dogAgeGroup(ageMonths),
    ageMonths,
    weightKg,
    goodWith: { dogs: row.good_with_dogs, cats: row.good_with_cats, kids: row.good_with_kids },
    neutered: row.neutered,
    vaccinated: row.vaccinated,
    microchipped: row.microchipped,
    specialNeeds: row.special_needs,
    aboutEn: row.about_en,
    aboutPt: row.about_pt,
    dateIn: row.date_in,
    photos,
  };
}

/** All dogs on the Dogs page, newest arrivals first. */
export async function listedDogs(): Promise<Animal[]> {
  const { data, error } = await publicSupabase()
    .from('animals')
    .select(PUBLIC_COLUMNS)
    .eq('species', 'dog')
    .in('status', LISTED_STATUSES)
    .order('date_in', { ascending: false, nullsFirst: false })
    .order('name');
  if (error) throw new Error(`Could not read the dogs: ${error.message}`);
  // A listed dog always has a photo (the database checks this), but be safe.
  return (data ?? []).map(toAnimal).filter((a) => a.photos.length > 0);
}

/** "Dogs of the moment" on the home page: the dogs volunteers marked, or else the ones waiting longest. */
export async function dogsOfTheMoment(count = 3): Promise<Animal[]> {
  const base = () => publicSupabase().from('animals').select(PUBLIC_COLUMNS).eq('species', 'dog').in('status', LISTED_STATUSES);
  const { data: featured, error } = await base().eq('featured', true).order('updated_at', { ascending: false }).limit(count);
  if (error) throw new Error(`Could not read the dogs: ${error.message}`);
  if (featured && featured.length > 0) return featured.map(toAnimal).filter((a) => a.photos.length > 0);
  const { data: waiting } = await base().order('date_in', { ascending: true, nullsFirst: false }).limit(count);
  return (waiting ?? []).map(toAnimal).filter((a) => a.photos.length > 0);
}

/** Adopted dogs with a photo, most recently adopted first, for Happy endings. */
export async function adoptedDogs(limit: number): Promise<{ dogs: (Animal & { adoptedDate: string | null })[]; total: number }> {
  const { data, error, count } = await publicSupabase()
    .from('animals')
    // "!inner": only dogs that have at least one photo.
    .select(PUBLIC_COLUMNS.replace('animal_photos(', 'adopted_date, animal_photos!inner('), { count: 'exact' })
    .eq('species', 'dog')
    .eq('status', 'adopted')
    .order('adopted_date', { ascending: false, nullsFirst: false })
    .order('updated_at', { ascending: false })
    .range(0, limit - 1);
  if (error) throw new Error(`Could not read the adopted dogs: ${error.message}`);
  return {
    dogs: (data ?? []).map((row: any) => ({ ...toAnimal(row), adoptedDate: row.adopted_date ?? null })),
    total: count ?? 0,
  };
}

/** How many dogs have been adopted in all, also those without a photo (they aren't shown). */
export async function adoptedDogCount(): Promise<number> {
  const { count, error } = await publicSupabase()
    .from('animals')
    .select('id', { count: 'exact', head: true })
    .eq('species', 'dog')
    .eq('status', 'adopted');
  if (error) throw new Error(`Could not count the adopted dogs: ${error.message}`);
  return count ?? 0;
}

/** One listed dog by its address name, or null. */
export async function listedDog(slug: string): Promise<Animal | null> {
  const { data, error } = await publicSupabase()
    .from('animals')
    .select(PUBLIC_COLUMNS)
    .eq('species', 'dog')
    .eq('slug', slug)
    .in('status', LISTED_STATUSES)
    .maybeSingle();
  if (error) throw new Error(`Could not read the dog: ${error.message}`);
  return data ? toAnimal(data) : null;
}

// ---------------------------------------------------------------- filters

export const FILTERS = {
  sex: ['female', 'male'],
  size: ['small', 'medium', 'large'],
  age: ['baby', 'young', 'adult', 'senior'],
  good: ['dogs', 'cats', 'kids'],
} as const;

export type Filters = {
  sex?: Sex;
  size: Size[];
  age: AgeGroup[];
  good: ('dogs' | 'cats' | 'kids')[];
};

/** Reads the filters from the address, ignoring anything unexpected. */
export function readFilters(params: URLSearchParams): Filters {
  const pick = <T extends string>(name: string, allowed: readonly T[]) =>
    params.getAll(name).filter((v): v is T => (allowed as readonly string[]).includes(v));
  return {
    sex: pick('sex', FILTERS.sex)[0],
    size: pick('size', FILTERS.size),
    age: pick('age', FILTERS.age),
    good: pick('good', FILTERS.good),
  };
}

/** Dogs whose details are not known are left out once that filter is used. */
export function applyFilters(animals: Animal[], f: Filters): Animal[] {
  return animals.filter(
    (a) =>
      (!f.sex || a.sex === f.sex) &&
      (f.size.length === 0 || (a.size !== null && f.size.includes(a.size))) &&
      (f.age.length === 0 || (a.ageGroup !== null && f.age.includes(a.ageGroup))) &&
      f.good.every((g) => a.goodWith[g] === 'yes'),
  );
}

export const hasFilters = (f: Filters) => Boolean(f.sex || f.size.length || f.age.length || f.good.length);

// ---------------------------------------------------------------- display

type T = (key: UiKey, values?: Record<string, string | number>) => string;

export function ageText(t: T, months: number | null): string | null {
  if (months === null) return null;
  if (months < 1) return null;
  if (months < 12) return months === 1 ? t('age.month') : t('age.months', { n: months });
  const years = Math.floor(months / 12);
  return years === 1 ? t('age.year') : t('age.years', { n: years });
}

/** The short facts on a card: Boy/Girl, age, weight. Unknown ones are left out. */
export function cardFacts(t: T, a: Animal): string[] {
  return [
    a.sex === 'male' ? t('sex.male') : a.sex === 'female' ? t('sex.female') : null,
    ageText(t, a.ageMonths) ?? (a.ageGroup ? t(`age.${a.ageGroup}`) : null),
    a.weightKg ? t('fact.weight', { n: a.weightKg }) : null,
  ].filter((f): f is string => f !== null);
}

/** The story in the page's language. Portuguese falls back to English until it's translated (step 7). */
export const story = (a: Animal, lang: Lang) => (lang === 'pt' ? a.aboutPt || a.aboutEn : a.aboutEn) ?? null;

/** First sentence-ish of the story, for link previews. */
export function summary(text: string | null, max = 180): string | null {
  if (!text) return null;
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  return flat.slice(0, max).replace(/\s+\S*$/, '') + '…';
}
