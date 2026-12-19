import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../lib/api';

export const prerender = false;

/** Remove a photo: from the database first, then the file itself. Admins only. */
export const DELETE: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  if (!isUuid(params.id)) return fail('This photo was not found.', 404);

  const supabase = createSupabase(request, cookies);

  const { data: photo } = await supabase
    .from('animal_photos')
    .select('id, animal_id, storage_path, is_cover')
    .eq('id', params.id)
    .maybeSingle();
  if (!photo) return fail('This photo was not found.', 404);

  const { error } = await supabase.from('animal_photos').delete().eq('id', photo.id);
  if (error) {
    // The database refuses to remove the last photo of an animal that is listed on the site.
    if (error.message.includes('needs at least one photo')) {
      return fail(
        'This is the only photo of a listed animal. Add another photo first, or set the animal to draft.',
        409,
      );
    }
    return fail('Could not remove the photo. Please try again.', 500);
  }

  await env.PHOTOS.delete(photo.storage_path);

  // If we removed the cover photo, the next photo becomes the cover.
  if (photo.is_cover) {
    const { data: next } = await supabase
      .from('animal_photos')
      .select('id')
      .eq('animal_id', photo.animal_id)
      .order('position')
      .limit(1)
      .maybeSingle();
    if (next) await supabase.from('animal_photos').update({ is_cover: true }).eq('id', next.id);
  }

  return json({ deleted: photo.id });
};
