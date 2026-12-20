import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, json } from '../../../../lib/api';

export const prerender = false;

/**
 * Add a dog, as a draft. Send JSON: { name, sex }. Photos are added afterwards
 * (POST /admin/api/photos), and then it can be published (PATCH /admin/api/animals/<id>).
 */
export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const body = (await request.json().catch(() => null)) as { name?: unknown; sex?: unknown } | null;

  const name = typeof body?.name === 'string' ? body.name.trim().replace(/\s+/g, ' ') : '';
  if (!name) return fail('Please fill in a name.');
  if (name.length > 60) return fail('That name is too long (60 letters at most).');
  const sex = body?.sex === 'male' || body?.sex === 'female' ? body.sex : 'unknown';

  const supabase = createSupabase(request, cookies);
  const { data, error } = await supabase
    .from('animals')
    // An empty slug is filled in by the database, from the name (e.g. "bella-2").
    .insert({ name, slug: '', species: 'dog', sex, status: 'draft', date_in: new Date().toISOString().slice(0, 10) })
    .select('id, name, slug')
    .single();
  if (error || !data) return fail('Could not save the dog. Please try again.', 500);
  return json(data, 201);
};
