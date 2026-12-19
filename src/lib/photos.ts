// Animal photos live in Cloudflare R2, not in Supabase.
// The database (animal_photos.storage_path) only remembers where each file is.

/** Largest photo we accept. Photos are shrunk on the phone first, so they are usually 150–500 KB. */
export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;

/** Longest side of a photo after shrinking, in pixels. */
export const MAX_PHOTO_SIDE = 1600;

/** The public web address of a stored photo. */
export function photoUrl(storagePath: string): string {
  const base = (import.meta.env.PUBLIC_R2_PHOTOS_URL ?? '').replace(/\/+$/, '');
  return `${base}/${storagePath}`;
}

type PhotoKind = { contentType: 'image/webp' | 'image/jpeg'; extension: 'webp' | 'jpg' };

/**
 * Works out what kind of image the bytes really are, by looking at the file itself
 * rather than trusting its name. We only store WebP, plus JPEG for phones that can't make WebP.
 */
export function detectPhotoKind(bytes: Uint8Array): PhotoKind | null {
  const isWebp =
    bytes.length > 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
  if (isWebp) return { contentType: 'image/webp', extension: 'webp' };

  const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (isJpeg) return { contentType: 'image/jpeg', extension: 'jpg' };

  return null;
}

/** A new, unguessable place to store a photo of this animal. */
export function newPhotoPath(animalId: string, extension: string): string {
  return `animals/${animalId}/${crypto.randomUUID()}.${extension}`;
}

/** Photos never change once stored (a new photo gets a new name), so browsers may keep them for a year. */
export const PHOTO_CACHE_CONTROL = 'public, max-age=31536000, immutable';
