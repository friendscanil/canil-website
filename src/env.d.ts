/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Address of the Supabase project, e.g. https://xxxx.supabase.co (public). */
  readonly PUBLIC_SUPABASE_URL: string;
  /** Supabase publishable key, starts with sb_publishable_ (public, safe in the browser). */
  readonly PUBLIC_SUPABASE_PUBLISHABLE_KEY: string;
  /** Public web address of the photo bucket, e.g. https://pub-xxxx.r2.dev (no slash at the end). */
  readonly PUBLIC_R2_PHOTOS_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    /** The signed-in admin, set by src/middleware.ts on /admin pages. */
    admin?: { email: string; name?: string };
  }
}
