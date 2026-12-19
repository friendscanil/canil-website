import { defineMiddleware } from 'astro:middleware';
import { createSupabase } from './lib/supabase';
import { ADMIN_HOME, LOGIN_PATH, isAllowedAdminEmail } from './lib/auth';
import { fail } from './lib/api';

// Runs only for pages built on request (admin and sign-in pages).
// Public pages are pre-built and never pass through here.
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isAdmin = pathname === ADMIN_HOME || pathname.startsWith(`${ADMIN_HOME}/`);
  const isAuth = pathname.startsWith('/auth/');

  if (!isAdmin && !isAuth) return next();

  if (isAdmin && pathname !== LOGIN_PATH) {
    // The admin API answers in JSON instead of sending people to the login page.
    const isApi = pathname.startsWith(`${ADMIN_HOME}/api/`);
    const supabase = createSupabase(context.request, context.cookies);
    // getClaims checks the sign-in token's signature, and refreshes it if needed.
    const { data } = await supabase.auth.getClaims();
    const claims = data?.claims;

    if (!claims || !isAllowedAdminEmail(claims.email)) {
      return isApi ? fail('Please sign in again.', 401) : context.redirect(LOGIN_PATH);
    }

    // Must also be on the admins list in the database.
    const { data: isAdmin } = await supabase.rpc('is_admin');
    if (isAdmin !== true) {
      if (isApi) return fail('Your account is not on the volunteers list.', 403);
      return context.redirect(`${LOGIN_PATH}?error=not_admin`);
    }

    const meta = (claims.user_metadata ?? {}) as Record<string, unknown>;
    context.locals.admin = {
      email: claims.email as string,
      name: typeof meta.full_name === 'string' ? meta.full_name : undefined,
    };
  }

  const response = await next();
  // Signed-in pages must never be stored by a cache and shown to someone else.
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
});
