// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Two languages, always in the address: /en/... and /pt/...
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    // We handle language routing ourselves: public pages live in src/pages/[lang]/,
    // "/" picks a language (src/pages/index.astro), and /admin is English-only.
    routing: 'manual',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // No server-side sessions for now (sign-in will use Supabase), so no extra Cloudflare storage.
  session: false,

  adapter: cloudflare({
    // Photos are resized when they are uploaded, so we don't use Cloudflare's paid-beyond-free image resizer.
    imageService: 'passthrough',
  }),
});
