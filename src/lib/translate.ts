// Machine translation of dog stories into European Portuguese, with DeepL's free API.
// The key (DEEPL_API_KEY) is a Cloudflare secret. Without it, nothing is translated and
// the Portuguese pages show the English story.
import { env } from 'cloudflare:workers';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const deeplKey = () => ((env as unknown as Record<string, string | undefined>).DEEPL_API_KEY ?? '').trim();

/** True when automatic translation is switched on (the DeepL key is set). */
export const canTranslate = () => deeplKey() !== '';

/** English → European Portuguese. Returns null when it can't (no key, DeepL down, limit reached). */
export async function toPortuguese(text: string): Promise<string | null> {
  const key = deeplKey();
  if (!key || !text.trim()) return null;
  // Free keys end in ":fx" and use their own address.
  const host = key.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
  try {
    const response = await fetch(`https://${host}/v2/translate`, {
      method: 'POST',
      headers: { authorization: `DeepL-Auth-Key ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ text: [text], source_lang: 'EN', target_lang: 'PT-PT', preserve_formatting: true }),
    });
    if (!response.ok) {
      console.error(`DeepL said ${response.status}`); // 456 = monthly limit reached
      return null;
    }
    const body = (await response.json()) as { translations?: { text: string }[] };
    return body.translations?.[0]?.text ?? null;
  } catch (error) {
    console.error('DeepL could not be reached', error);
    return null;
  }
}

/**
 * Translates a dog's story and saves it, unless a volunteer corrected the Portuguese by hand
 * or the English story changed again in the meantime.
 */
export async function translateStory(supabase: SupabaseClient<Database>, id: string, english: string) {
  const portuguese = await toPortuguese(english);
  if (!portuguese) return false;
  const { data } = await supabase
    .from('animals')
    .update({ about_pt: portuguese })
    .eq('id', id)
    .eq('about_en', english)
    .eq('about_pt_reviewed', false)
    .select('id');
  return (data?.length ?? 0) > 0;
}

/** Runs work after the answer is sent, so the volunteer doesn't wait for it. */
export function inBackground(locals: App.Locals, work: Promise<unknown>) {
  const context = (locals as { cfContext?: { waitUntil(p: Promise<unknown>): void } }).cfContext;
  if (context) context.waitUntil(work);
  else work.catch(() => {});
}
