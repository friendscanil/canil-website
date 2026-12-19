import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createSupabase } from '../../../../lib/supabase';
import { fail, isSameOrigin, isUuid, json } from '../../../../lib/api';
import {
  MAX_PHOTO_BYTES,
  PHOTO_CACHE_CONTROL,
  detectPhotoKind,
  newPhotoPath,
  photoUrl,
} from '../../../../lib/photos';

export const prerender = false;

/**
 * Add a photo to an animal. Admins only (checked in src/middleware.ts and again by the database).
 * Send a form with `animal_id` and `photo` (already shrunk on the phone, see src/lib/shrink-photo.ts).
 */
export const POST: APIRoute = async ({ request, cookies, url }) => {
  if (!isSameOrigin(request, url)) return fail('Not allowed.', 403);

  const form = await request.formData().catch(() => null);
  const animalId = form?.get('animal_id');
  const photo = form?.get('photo');
  if (!isUuid(animalId)) return fail('Which animal is this photo for?');
  if (!(photo instanceof File) || photo.size === 0) return fail('No photo was sent.');
  if (photo.size > MAX_PHOTO_BYTES) return fail('This photo is too big. Please try another one.', 413);

  const bytes = new Uint8Array(await photo.arrayBuffer());
  const kind = detectPhotoKind(bytes);
  if (!kind) return fail('This file is not a photo we can use (WebP or JPEG).', 415);

  const supabase = createSupabase(request, cookies);

  // Does the animal exist, and does it already have photos?
  const { data: animal } = await supabase.from('animals').select('id').eq('id', animalId).maybeSingle();
  if (!animal) return fail('This animal was not found.', 404);

  const { data: existing, error: listError } = await supabase
    .from('animal_photos')
    .select('position')
    .eq('animal_id', animalId)
    .order('position', { ascending: false })
    .limit(1);
  if (listError) return fail('Could not save the photo. Please try again.', 500);

  // 1. Store the file.
  const storagePath = newPhotoPath(animalId, kind.extension);
  await env.PHOTOS.put(storagePath, bytes, {
    httpMetadata: { contentType: kind.contentType, cacheControl: PHOTO_CACHE_CONTROL },
  });

  // 2. Remember it in the database. The first photo becomes the cover photo.
  const { data: row, error } = await supabase
    .from('animal_photos')
    .insert({
      animal_id: animalId,
      storage_path: storagePath,
      position: existing.length ? existing[0].position + 1 : 0,
      is_cover: existing.length === 0,
    })
    .select('id, position, is_cover, storage_path')
    .single();

  if (error || !row) {
    // Don't leave a file behind that nothing points to.
    await env.PHOTOS.delete(storagePath);
    return fail('Could not save the photo. Please try again.', 500);
  }

  return json({ ...row, url: photoUrl(row.storage_path) }, 201);
};
