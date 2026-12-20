import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../../lib/supabase';
import { fail, isSameOrigin, json } from '../../../../../lib/api';
import { canTranslate, inBackground } from '../../../../../lib/translate';
import { MAX_TEXT, translateTexts } from '../../../../../lib/site-texts';
import { TEXT_GROUPS, originalText, type StoredText } from '../../../../../content/editable';

export const prerender = false;

type Sent = { en?: unknown; en_loaded?: unknown; pt?: unknown; pt_loaded?: unknown };
const str = (v: unknown) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim() : '');

/**
 * Save the texts of one page. Send JSON: { texts: { <key>: { en, pt, pt_loaded } } }, only the texts that changed.
 * A text that is the same as the original is removed from the database ("Back to the original").
 * The Portuguese works like a dog's story: translated automatically unless a volunteer corrected it.
 */
export const PATCH: APIRoute = async ({ request, cookies, url, params, locals }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const group = TEXT_GROUPS.find((g) => g.slug === params.group);
  if (!group) return fail('This page was not found.', 404);
  const body = (await request.json().catch(() => null)) as { texts?: Record<string, Sent> } | null;
  const sent = body?.texts && typeof body.texts === 'object' ? body.texts : {};
  const texts = group.texts.filter((t) => sent[t.key]);
  if (!texts.length) return json({ changed: 0, translating: false, ptKept: [] });

  for (const text of texts) {
    const en = str(sent[text.key].en);
    if (!en) return fail(`“${text.label}” is empty. Write a text, or tap “Back to the original”.`);
    if (en.length > MAX_TEXT) return fail(`“${text.label}” is too long (at most ${MAX_TEXT} characters).`);
  }

  const supabase = createSupabase(request, cookies);
  const { data: rows, error: readError } = await supabase
    .from('site_texts')
    .select('key, text_en, text_pt, text_pt_reviewed')
    .in('key', texts.map((t) => t.key));
  if (readError) return fail('Could not save. Please try again.', 500);
  const stored = new Map<string, StoredText>((rows ?? []).map((r) => [r.key, r]));

  const upserts: (StoredText & { key: string })[] = [];
  const removals: string[] = [];
  const translate: { key: string; english: string }[] = [];
  const ptKept: string[] = [];

  for (const text of texts) {
    const row = stored.get(text.key);
    const original = originalText(text, 'en');
    const originalPt = originalText(text, 'pt');
    const en = str(sent[text.key].en);
    const pt = str(sent[text.key].pt).slice(0, MAX_TEXT + 500);
    const ptEdited = pt !== str(sent[text.key].pt_loaded);
    const englishChanged = en !== (row?.text_en ?? original);

    let reviewed = row?.text_pt_reviewed ?? false;
    let portuguese = row?.text_pt ?? '';
    if (ptEdited) {
      portuguese = pt;
      reviewed = pt !== ''; // emptied → translated automatically again
    }
    if (!reviewed) {
      if (en === original) portuguese = ''; // the original Portuguese is shown
      else if (englishChanged || !portuguese) {
        portuguese = '';
        translate.push({ key: text.key, english: en });
      }
    } else if (englishChanged && !ptEdited) ptKept.push(text.key);

    const isOriginal = en === original && (!reviewed || portuguese === originalPt);
    if (isOriginal) {
      if (row) removals.push(text.key);
    } else if (!row || row.text_en !== en || row.text_pt !== portuguese || row.text_pt_reviewed !== reviewed) {
      upserts.push({ key: text.key, text_en: en, text_pt: portuguese, text_pt_reviewed: reviewed });
    }
  }

  if (upserts.length) {
    const { error } = await supabase.from('site_texts').upsert(upserts);
    if (error) return fail('Could not save. Please try again.', 500);
  }
  if (removals.length) {
    const { error } = await supabase.from('site_texts').delete().in('key', removals);
    if (error) return fail('Could not save. Please try again.', 500);
  }
  if (translate.length) inBackground(locals, translateTexts(supabase, translate));
  return json({ changed: upserts.length + removals.length, translating: translate.length > 0 && canTranslate(), ptKept });
};
