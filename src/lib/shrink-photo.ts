// Runs in the browser (on the volunteer's phone), never on the server.
// Phone photos are often 3–10 MB. We shrink them before uploading, so uploads at the
// kennel are quick, storage stays small and the server has almost no work to do.

import { MAX_PHOTO_SIDE } from './photos';

const QUALITY = 0.82;

/**
 * Shrinks a photo so its longest side is at most 1600px, and turns it into WebP.
 * Phones whose browser can't make WebP (some older iPhones) get a JPEG instead.
 */
export async function shrinkPhoto(file: File): Promise<Blob> {
  // 'from-image' turns the photo the right way up, like the phone's own gallery does.
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  try {
    const scale = Math.min(1, MAX_PHOTO_SIDE / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser cannot resize photos.');
    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, 0, 0, width, height);

    const webp = await toBlob(canvas, 'image/webp');
    if (webp?.type === 'image/webp') return webp;

    const jpeg = await toBlob(canvas, 'image/jpeg');
    if (jpeg?.type === 'image/jpeg') return jpeg;

    throw new Error('This browser cannot resize photos.');
  } finally {
    bitmap.close();
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, QUALITY));
}
