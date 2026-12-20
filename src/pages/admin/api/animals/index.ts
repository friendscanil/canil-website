import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, json } from '../../../../lib/api';
import { parseDogForm } from '../../../../lib/admin';
import { inBackground, translateStory } from '../../../../lib/translate';

export const prerender = false;

/**
 * Add a dog, as a draft. Send the details form as JSON (only the name is required).
 * Photos are added afterwards (POST /admin/api/photos), then it can be published (PATCH).
 */
export const POST: APIRoute = async ({ request, cookies, url, locals }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const parsed = parseDogForm((await request.json().catch(() => null)) as Record<string, unknown> | null);
  if (!parsed.ok) return fail(parsed.error);

  const supabase = createSupabase(request, cookies);
  const { data, error } = await supabase
    .from('animals')
    // An empty slug is filled in by the database, from the name (e.g. "bella-2").
    .insert({ ...parsed.animal, slug: '', species: 'dog', status: 'draft' })
    .select('id, name, slug')
    .single();
  if (error || !data) return fail('Could not save the dog. Please try again.', 500);

  if (parsed.internal.canil_ref || parsed.internal.kennel_location) {
    await supabase.from('animal_internal').insert({ animal_id: data.id, ...parsed.internal });
  }
  // The Portuguese story is made in the background, so the volunteer doesn't wait for it.
  if (parsed.animal.about_en) inBackground(locals, translateStory(supabase, data.id, parsed.animal.about_en));
  return json(data, 201);
};
