// Texts that volunteers edit on the admin "Texts" page (table site_texts).
// For now only the volunteer spotlight on the home page; other texts can be added here later.
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';
import { publicSupabase } from './animals';
import { photoUrl } from './photos';
import { toPortuguese, toPortugueseMany } from './translate';
import { useTranslations, type Lang } from '../i18n/ui';
import { applyChanges, type StoredText } from '../content/editable';

/** The texts that can be edited, by their key in site_texts. */
export const EDITABLE_TEXTS = ['spotlight'] as const;
export type TextKey = (typeof EDITABLE_TEXTS)[number];
export const isTextKey = (key: unknown): key is TextKey => EDITABLE_TEXTS.includes(key as TextKey);

export const MAX_TEXT = 2000;

/** A new, unguessable place to store a photo for a text. */
export function newTextPhotoPath(key: TextKey, extension: string): string {
  return `texts/${key}/${crypto.randomUUID()}.${extension}`;
}

/** The volunteer spotlight for the home page, or null when there is nothing to show. */
export async function spotlight(lang: Lang): Promise<{ text: string; photo: string | null } | null> {
  const { data } = await publicSupabase()
    .from('site_texts')
    .select('text_en, text_pt, photo_path')
    .eq('key', 'spotlight')
    .maybeSingle();
  const english = data?.text_en.trim() ?? '';
  if (!english) return null;
  const text = lang === 'pt' && data!.text_pt.trim() ? data!.text_pt : english;
  return { text, photo: data!.photo_path ? photoUrl(data!.photo_path) : null };
}

/**
 * Translates a text and saves it, unless a volunteer corrected the Portuguese by hand
 * or the English changed again in the meantime.
 */
export async function translateText(supabase: SupabaseClient<Database>, key: TextKey, english: string) {
  const portuguese = await toPortuguese(english);
  if (!portuguese) return false;
  const { data } = await supabase
    .from('site_texts')
    .update({ text_pt: portuguese })
    .eq('key', key)
    .eq('text_en', english)
    .eq('text_pt_reviewed', false)
    .select('key');
  return (data?.length ?? 0) > 0;
}

// ---- Page texts changed by volunteers (see src/content/editable.ts) ----

const changedTexts = new WeakMap<Request, Promise<Map<string, StoredText>>>();

/** The changed texts, read once per page view (the menu, page and footer share one read). */
function loadChanges(request: Request): Promise<Map<string, StoredText>> {
  let changes = changedTexts.get(request);
  if (!changes) {
    changes = (async () => {
      try {
        const { data, error } = await publicSupabase()
          .from('site_texts')
          .select('key, text_en, text_pt, text_pt_reviewed')
          .neq('key', 'spotlight');
        if (error) throw error;
        return new Map((data ?? []).map((row) => [row.key, row]));
      } catch (error) {
        // The database can't be reached (or the page is being built): show the original texts.
        console.error('Could not read the site texts', error);
        return new Map<string, StoredText>();
      }
    })();
    changedTexts.set(request, changes);
  }
  return changes;
}

/**
 * The texts for a page: `p` (page texts, like pageTexts()) and `t` (interface texts, like useTranslations()),
 * both with the changes volunteers made on the admin Texts page.
 */
export async function siteTexts(request: Request, lang: Lang) {
  const { page, uiChanges } = applyChanges(await loadChanges(request), lang);
  return { p: page, t: useTranslations(lang, uiChanges) };
}

/**
 * Translates changed page texts in one go and saves them, unless a volunteer corrected the
 * Portuguese in the meantime or the English changed again.
 */
export async function translateTexts(supabase: SupabaseClient<Database>, items: { key: string; english: string }[]) {
  const portuguese = await toPortugueseMany(items.map((i) => i.english));
  if (!portuguese) return false;
  await Promise.all(
    items.map((item, i) =>
      supabase
        .from('site_texts')
        .update({ text_pt: portuguese[i] })
        .eq('key', item.key)
        .eq('text_en', item.english)
        .eq('text_pt_reviewed', false),
    ),
  );
  return true;
}
