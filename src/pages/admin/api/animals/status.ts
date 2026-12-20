import type { APIRoute } from 'astro';
import { createSupabase } from '../../../../lib/supabase';
import { isSameOrigin, isUuid } from '../../../../lib/api';
import { STATUSES, type Status } from '../../../../lib/admin';

export const prerender = false;

/**
 * Change an animal's status from the admin list (a plain form, so it also works on a slow phone).
 * Sends the admin back to the list with a message, and an Undo for the previous status.
 */
export const POST: APIRoute = async ({ request, cookies, url, redirect }) => {
  if (!isSameOrigin(request, url)) return new Response('Not allowed.', { status: 403 });

  const form = await request.formData().catch(() => null);
  const id = form?.get('id');
  const status = form?.get('status');
  const back = safeBack(form?.get('back'));
  const go = (params: Record<string, string>) => {
    const target = new URL(back, url);
    for (const [k, v] of Object.entries(params)) target.searchParams.set(k, v);
    return redirect(target.pathname + target.search, 303);
  };

  if (!isUuid(id) || !STATUSES.includes(status as Status)) return go({ error: 'Something went wrong. Please try again.' });

  const supabase = createSupabase(request, cookies);
  const { data: before } = await supabase.from('animals').select('name, status').eq('id', id).maybeSingle();
  if (!before) return go({ error: 'This dog was not found.' });

  const { error } = await supabase.from('animals').update({ status: status as Status }).eq('id', id);
  if (error) {
    const message = error.code === '23514' ? `Add a photo of ${before.name} before putting them on the site.` : 'Could not save. Please try again.';
    return go({ error: message });
  }
  return go({ done: id, from: before.status, to: status as string });
};

/** Only ever send people back to an admin page. */
function safeBack(value: unknown): string {
  return typeof value === 'string' && value.startsWith('/admin') && !value.startsWith('//') ? value : '/admin';
}
