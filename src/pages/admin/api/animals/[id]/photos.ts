import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../../lib/api';

export const prerender = false;

/** Put a dog's photos in a new order. Send JSON: { order: [photo ids] }. The first one is the cover. */
export const PUT: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This dog was not found.', 404);
  const body = (await request.json().catch(() => null)) as { order?: unknown } | null;
  const order = Array.isArray(body?.order) ? body.order.filter(isUuid) : [];

  const supabase = createSupabase(request, cookies);
  const { data: photos } = await supabase.from('animal_photos').select('id').eq('animal_id', params.id);
  const current = new Set((photos ?? []).map((p) => p.id));
  if (order.length === 0 || order.length !== current.size || !order.every((id) => current.has(id))) {
    return fail('The photos changed in the meantime. Please reload the page.', 409);
  }

  // Only one cover at a time: clear it first, then set the new one.
  const steps = [
    supabase.from('animal_photos').update({ is_cover: false }).eq('animal_id', params.id),
    ...order.map((id, position) => supabase.from('animal_photos').update({ position }).eq('id', id)),
  ];
  for (const step of steps) if ((await step).error) return fail('Could not change the order. Please try again.', 500);
  const { error } = await supabase.from('animal_photos').update({ is_cover: true }).eq('id', order[0]);
  if (error) return fail('Could not change the cover photo. Please try again.', 500);
  return json({ order });
};
