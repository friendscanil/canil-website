import type { APIRoute } from 'astro';
import { createSupabase } from '../../lib/supabase';
import { LOGIN_PATH } from '../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const supabase = createSupabase(request, cookies);
  await supabase.auth.signOut({ scope: 'local' });
  return redirect(`${LOGIN_PATH}?signed_out=1`);
};
