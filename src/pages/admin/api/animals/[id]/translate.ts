import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../../lib/api';
import { canTranslate, toPortuguese } from '../../../../../lib/translate';

export const prerender = false;

/** "Translate again": replace the Portuguese story with a fresh automatic translation. */
export const POST: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This dog was not found.', 404);
  if (!canTranslate()) return fail('Automatic translation is paused until the new site goes live.', 503);

  const supabase = createSupabase(request, cookies);
  const { data: dog } = await supabase.from('animals').select('about_en').eq('id', params.id).maybeSingle();
  if (!dog) return fail('This dog was not found.', 404);
  if (!dog.about_en) return fail('There is no English story to translate.');

  const portuguese = await toPortuguese(dog.about_en);
  if (!portuguese) return fail('The translation service did not answer. Please try again later.', 502);
  const { error } = await supabase.from('animals').update({ about_pt: portuguese, about_pt_reviewed: false }).eq('id', params.id);
  if (error) return fail('Could not save the translation. Please try again.', 500);
  return json({ about_pt: portuguese });
};
