import type { APIRoute } from 'astro';
import { createSupabase } from '../../lib/supabase';
import { ADMIN_HOME, LOGIN_PATH, isAllowedAdminEmail } from '../../lib/auth';

export const prerender = false;

// Google sends the visitor back here after they sign in.
export const GET: APIRoute = async ({ request, cookies, redirect, url }) => {
  const code = url.searchParams.get('code');
  if (!code) return redirect(`${LOGIN_PATH}?error=failed`);

  const supabase = createSupabase(request, cookies);
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return redirect(`${LOGIN_PATH}?error=failed`);

  if (!isAllowedAdminEmail(data.user.email)) {
    // Signed in with Google, but not one of our addresses: sign them straight out again.
    await supabase.auth.signOut({ scope: 'local' });
    return redirect(`${LOGIN_PATH}?error=domain`);
  }

  const { data: isAdmin } = await supabase.rpc('is_admin');
  if (isAdmin !== true) {
    // Right domain, but not on the admins list.
    await supabase.auth.signOut({ scope: 'local' });
    return redirect(`${LOGIN_PATH}?error=not_admin`);
  }

  return redirect(ADMIN_HOME);
};
