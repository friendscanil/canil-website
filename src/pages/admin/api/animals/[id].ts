import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../lib/api';
import { STATUSES, parseDogForm, type Status } from '../../../../lib/admin';
import { canTranslate, inBackground, translateStory } from '../../../../lib/translate';
import type { Database } from '../../../../lib/database.types';

type AnimalUpdate = Database['public']['Tables']['animals']['Update'];

export const prerender = false;

/**
 * Change a dog. Send JSON: { status } to change only the status, or the whole details
 * form (with or without a status) to save the details.
 */
export const PATCH: APIRoute = async ({ request, cookies, url, params, locals }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This dog was not found.', 404);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail('Nothing to change.');

  let status: Status | undefined;
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status as Status)) return fail('Unknown status.');
    status = body.status as Status;
  }
  const onlyStatus = Object.keys(body).length === 1 && status !== undefined;
  const parsed = onlyStatus ? null : parseDogForm(body);
  if (parsed && !parsed.ok) return fail(parsed.error);

  const supabase = createSupabase(request, cookies);
  const changes: AnimalUpdate = { ...(parsed?.ok ? parsed.animal : {}), ...(status ? { status } : {}) };

  // The Portuguese story: corrected by hand, translated automatically, or left alone.
  let translate: string | null = null;
  let ptKeptByHand = false;
  if (parsed?.ok) {
    const { data: before } = await supabase.from('animals').select('about_en, about_pt, about_pt_reviewed').eq('id', params.id).maybeSingle();
    if (!before) return fail('This dog was not found.', 404);
    const english = parsed.animal.about_en ?? null;
    let reviewed = before.about_pt_reviewed;
    let portuguese = before.about_pt;
    // Only count the Portuguese as edited if it differs from what the page showed.
    if (typeof body.about_pt === 'string' && body.about_pt.trim() !== String(body.about_pt_loaded ?? '').trim()) {
      portuguese = body.about_pt.trim().slice(0, 6000) || null;
      reviewed = portuguese !== null; // emptied → translate again automatically
      changes.about_pt = portuguese;
      changes.about_pt_reviewed = reviewed;
    }
    const englishChanged = (english ?? '') !== (before.about_en ?? '');
    if (!english && !reviewed) changes.about_pt = null;
    else if (english && !reviewed && (englishChanged || !portuguese)) {
      if (englishChanged) changes.about_pt = null; // never show an old translation of a new story
      translate = english;
    } else if (english && reviewed && englishChanged && changes.about_pt === undefined) ptKeptByHand = true;
  }

  const { data, error } = await supabase.from('animals').update(changes).eq('id', params.id).select('id, name, status').maybeSingle();
  if (error?.code === '23514') return fail('Add at least one photo before putting this dog on the site.');
  if (error) return fail('Could not save. Please try again.', 500);
  if (!data) return fail('This dog was not found.', 404);

  if (parsed?.ok) {
    const { error: internalError } = await supabase
      .from('animal_internal')
      .upsert({ animal_id: data.id, ...parsed.internal });
    if (internalError) return fail('The details were saved, but not the volunteer-only fields. Please try again.', 500);
  }
  if (translate) inBackground(locals, translateStory(supabase, data.id, translate));
  return json({ ...data, translating: !!translate && canTranslate(), ptKeptByHand });
};

/** Delete a dog, with its photos (database and files). */
export const DELETE: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This dog was not found.', 404);

  const supabase = createSupabase(request, cookies);
  const { data: photos } = await supabase.from('animal_photos').select('storage_path').eq('animal_id', params.id);
  const { data, error } = await supabase.from('animals').delete().eq('id', params.id).select('name').maybeSingle();
  if (error) return fail('Could not delete this dog. Please try again.', 500);
  if (!data) return fail('This dog was not found.', 404);

  // The database rows are gone (photos and internal details go with the dog); now the files.
  const paths = (photos ?? []).map((p) => p.storage_path);
  if (paths.length) await env.PHOTOS.delete(paths);
  return json({ deleted: params.id, name: data.name });
};
