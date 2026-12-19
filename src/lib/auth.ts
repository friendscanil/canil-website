// Who may sign in to /admin.
// Google already limits sign-in to our Google Workspace ("Internal" app), but that Workspace
// also holds other domains. So we check the email domain here as well.
// On top of that, the email must be on the `admins` list in the database (checked in
// src/middleware.ts and src/pages/auth/callback.ts with the is_admin() database function).
export const ADMIN_EMAIL_DOMAIN = 'friendscanilportimao.com';

export function isAllowedAdminEmail(email: unknown): email is string {
  return (
    typeof email === 'string' && email.toLowerCase().endsWith(`@${ADMIN_EMAIL_DOMAIN}`)
  );
}

export const LOGIN_PATH = '/admin/login';
export const ADMIN_HOME = '/admin';
