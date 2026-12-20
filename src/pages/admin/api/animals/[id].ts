import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../lib/api';
import { STATUSES, type Status } from '../../../../lib/admin';

export const prerender = false;

/** Change a dog. Send JSON with the fields to change. For now: { status }. */
export const PATCH: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This dog was not found.', 404);
  const body = (await request.json().catch(() => null)) as { status?: unknown } | null;

  const changes: { status?: Status } = {};
  if (body?.status !== undefined) {
    if (!STATUSES.includes(body.status as Status)) return fail('Unknown status.');
    changes.status = body.status as Status;
  }
  if (Object.keys(changes).length === 0) return fail('Nothing to change.');

  const supabase = createSupabase(request, cookies);
  const { data, error } = await supabase.from('animals').update(changes).eq('id', params.id).select('id, name, status').maybeSingle();
  if (error?.code === '23514') return fail('Add at least one photo before putting this dog on the site.');
  if (error) return fail('Could not save. Please try again.', 500);
  if (!data) return fail('This dog was not found.', 404);
  return json(data);
};
