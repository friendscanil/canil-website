// Who may sign in to /admin.
// Google already limits sign-in to our Google Workspace ("Internal" app), but that Workspace
// also holds other domains. So we check the email domain here as well.
// In roadmap step 2 this is narrowed further by the `admins` table.
export const ADMIN_EMAIL_DOMAIN = 'friendscanilportimao.com';

export function isAllowedAdminEmail(email: unknown): email is string {
  return (
    typeof email === 'string' && email.toLowerCase().endsWith(`@${ADMIN_EMAIL_DOMAIN}`)
  );
}

export const LOGIN_PATH = '/admin/login';
export const ADMIN_HOME = '/admin';
