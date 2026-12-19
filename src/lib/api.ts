// Small helpers for the admin API (src/pages/admin/api/).
// Sign-in and the admins-list check already happen in src/middleware.ts.

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

/** A plain-English error the admin pages can show as it is. */
export function fail(message: string, status = 400): Response {
  return json({ error: message }, status);
}

/** Only accept changes sent from our own pages, never from another website. */
export function isSameOrigin(request: Request, url: URL): boolean {
  return request.headers.get('origin') === url.origin;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID.test(value);
}
