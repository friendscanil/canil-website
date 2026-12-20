import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, json } from '../../../../lib/api';
import { canTranslate, inBackground } from '../../../../lib/translate';
import { MAX_TEXT, isTextKey, translateText } from '../../../../lib/site-texts';
import type { Database } from '../../../../lib/database.types';

export const prerender = false;

/**
 * Save a site text. Send JSON: { text_en, text_pt, text_pt_loaded }.
 * The Portuguese works like a dog's story: translated automatically unless a volunteer corrected it.
 */
export const PATCH: APIRoute = async ({ request, cookies, url, params, locals }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const key = params.key;
  if (!isTextKey(key)) return fail('This text was not found.', 404);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body.text_en !== 'string') return fail('Nothing to save.');
  const english = body.text_en.trim();
  if (english.length > MAX_TEXT) return fail(`The text is too long (at most ${MAX_TEXT} characters).`);

  const supabase = createSupabase(request, cookies);
  const { data: before } = await supabase.from('site_texts').select('text_en, text_pt, text_pt_reviewed').eq('key', key).maybeSingle();
  if (!before) return fail('This text was not found.', 404);

  const changes: Database['public']['Tables']['site_texts']['Update'] = { text_en: english };
  let reviewed = before.text_pt_reviewed;
  let portuguese = before.text_pt;
  // Only count the Portuguese as edited if it differs from what the page showed.
  if (typeof body.text_pt === 'string' && body.text_pt.trim() !== String(body.text_pt_loaded ?? '').trim()) {
    portuguese = body.text_pt.trim().slice(0, MAX_TEXT + 500);
    reviewed = portuguese !== ''; // emptied → translate again automatically
    changes.text_pt = portuguese;
    changes.text_pt_reviewed = reviewed;
  }
  const englishChanged = english !== before.text_en;
  let translate = false;
  let ptKeptByHand = false;
  if (!english && !reviewed) changes.text_pt = '';
  else if (english && !reviewed && (englishChanged || !portuguese)) {
    if (englishChanged) changes.text_pt = ''; // never show an old translation of a new text
    translate = true;
  } else if (english && reviewed && englishChanged && changes.text_pt === undefined) ptKeptByHand = true;

  const { error } = await supabase.from('site_texts').update(changes).eq('key', key);
  if (error) return fail('Could not save. Please try again.', 500);

  if (translate) inBackground(locals, translateText(supabase, key, english));
  return json({ key, translating: translate && canTranslate(), ptKeptByHand });
};
