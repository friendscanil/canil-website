import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createSupabase } from '../../../../../lib/supabase';
import { fail, isSameOrigin, json } from '../../../../../lib/api';
import { MAX_PHOTO_BYTES, PHOTO_CACHE_CONTROL, detectPhotoKind, photoUrl } from '../../../../../lib/photos';
import { isTextKey, newTextPhotoPath } from '../../../../../lib/site-texts';

export const prerender = false;

/** Set or replace the photo of a site text. Send a form with `photo` (already shrunk on the phone). */
export const POST: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const key = params.key;
  if (!isTextKey(key)) return fail('This text was not found.', 404);

  const form = await request.formData().catch(() => null);
  const photo = form?.get('photo');
  if (!(photo instanceof File) || photo.size === 0) return fail('No photo was sent.');
  if (photo.size > MAX_PHOTO_BYTES) return fail('This photo is too big. Please try another one.', 413);
  const bytes = new Uint8Array(await photo.arrayBuffer());
  const kind = detectPhotoKind(bytes);
  if (!kind) return fail('This file is not a photo we can use (WebP or JPEG).', 415);

  const supabase = createSupabase(request, cookies);
  const { data: before } = await supabase.from('site_texts').select('photo_path').eq('key', key).maybeSingle();
  if (!before) return fail('This text was not found.', 404);

  const path = newTextPhotoPath(key, kind.extension);
  await env.PHOTOS.put(path, bytes, { httpMetadata: { contentType: kind.contentType, cacheControl: PHOTO_CACHE_CONTROL } });
  const { data, error } = await supabase.from('site_texts').update({ photo_path: path }).eq('key', key).select('key');
  if (error || !data?.length) {
    await env.PHOTOS.delete(path); // don't leave a file behind that nothing points to
    return fail('Could not save the photo. Please try again.', 500);
  }
  if (before.photo_path) await env.PHOTOS.delete(before.photo_path);
  return json({ url: photoUrl(path) }, 201);
};

/** Remove the photo of a site text. */
export const DELETE: APIRoute = async ({ request, cookies, url, params }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);
  const key = params.key;
  if (!isTextKey(key)) return fail('This text was not found.', 404);

  const supabase = createSupabase(request, cookies);
  const { data: before } = await supabase.from('site_texts').select('photo_path').eq('key', key).maybeSingle();
  if (!before) return fail('This text was not found.', 404);
  const { data, error } = await supabase.from('site_texts').update({ photo_path: null }).eq('key', key).select('key');
  if (error || !data?.length) return fail('Could not remove the photo. Please try again.', 500);
  if (before.photo_path) await env.PHOTOS.delete(before.photo_path);
  return json({ removed: true });
};
