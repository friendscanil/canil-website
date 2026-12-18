import type { APIRoute } from 'astro';
import { createSupabase } from '../../lib/supabase';
import { ADMIN_EMAIL_DOMAIN, LOGIN_PATH } from '../../lib/auth';

export const prerender = false;

// "Sign in with Google" button: send the visitor to Google's sign-in screen.
export const POST: APIRoute = async ({ request, cookies, redirect, url }) => {
  const supabase = createSupabase(request, cookies);
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: new URL('/auth/callback', url.origin).toString(),
      // Ask Google to suggest accounts from our domain and let the user pick one.
      queryParams: { hd: ADMIN_EMAIL_DOMAIN, prompt: 'select_account' },
    },
  });

  if (error || !data.url) return redirect(`${LOGIN_PATH}?error=failed`);
  return redirect(data.url);
};
