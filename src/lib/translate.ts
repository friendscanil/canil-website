// Machine translation of dog stories into European Portuguese, with DeepL's free API.
// The key (DEEPL_API_KEY) is a Cloudflare secret. Without it, nothing is translated and
// the Portuguese pages show the English story.
import { env } from 'cloudflare:workers';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

/**
 * The on/off switch for all automatic translation. Off while the texts are being rewritten and
 * tested, to save DeepL characters (Michiel, 2026-12-25). Set to true at go-live, then translate
 * everything that was changed in the meantime (see the roadmap in CLAUDE.md, step 10).
 */
export const AUTO_TRANSLATE: boolean = false;

const deeplKey = () => ((env as unknown as Record<string, string | undefined>).DEEPL_API_KEY ?? '').trim();

/** True when automatic translation is switched on and the DeepL key is set. */
export const canTranslate = () => AUTO_TRANSLATE && deeplKey() !== '';

/** English → European Portuguese. Returns null when it can't (switched off, no key, DeepL down, limit reached). */
export async function toPortuguese(text: string): Promise<string | null> {
  if (!text.trim()) return null;
  return (await toPortugueseMany([text]))?.[0] ?? null;
}

/** Several texts in one request, in the same order. Returns null when it can't. */
export async function toPortugueseMany(texts: string[]): Promise<string[] | null> {
  if (!canTranslate() || texts.length === 0) return null;
  const key = deeplKey();
  // Free keys use their own address. Older free keys end in ":fx"; for other keys we try the
  // paid address first, and DeepL answers 403 there if the key belongs to the free one.
  const hosts = key.endsWith(':fx') ? ['api-free.deepl.com'] : ['api.deepl.com', 'api-free.deepl.com'];
  for (const [i, host] of hosts.entries()) {
    try {
      const response = await fetch(`https://${host}/v2/translate`, {
        method: 'POST',
        headers: { authorization: `DeepL-Auth-Key ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify({ text: texts, source_lang: 'EN', target_lang: 'PT-PT', preserve_formatting: true }),
      });
      if (response.status === 403 && i < hosts.length - 1) continue;
      if (!response.ok) {
        console.error(`DeepL said ${response.status}`); // 456 = the free allowance is used up
        return null;
      }
      const body = (await response.json()) as { translations?: { text: string }[] };
      const result = body.translations?.map((t) => t.text) ?? [];
      return result.length === texts.length ? result : null;
    } catch (error) {
      console.error('DeepL could not be reached', error);
      return null;
    }
  }
  return null;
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

/** Below this many characters left, the admin shows a warning (and the daily check posts a note on GitHub). */
export const LOW_CREDITS = 100_000;

/** How many DeepL characters are used and left. Null when unknown (no key, DeepL down). */
export async function translationCredits(): Promise<{ used: number; limit: number; left: number } | null> {
  const key = deeplKey();
  if (!key) return null;
  const hosts = key.endsWith(':fx') ? ['api-free.deepl.com'] : ['api.deepl.com', 'api-free.deepl.com'];
  for (const [i, host] of hosts.entries()) {
    try {
      const response = await fetch(`https://${host}/v2/usage`, { headers: { authorization: `DeepL-Auth-Key ${key}` } });
      if (response.status === 403 && i < hosts.length - 1) continue;
      if (!response.ok) return null;
      const body = (await response.json()) as { character_count?: number; character_limit?: number };
      const used = body.character_count ?? 0;
      const limit = body.character_limit ?? 0;
      return { used, limit, left: Math.max(0, limit - used) };
    } catch {
      return null;
    }
  }
  return null;
}
