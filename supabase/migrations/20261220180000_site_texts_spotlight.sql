-- Volunteer spotlight on the home page, edited on the admin "Texts" page.
-- It is a site text with an optional photo. Empty text means the spotlight is hidden.

alter table public.site_texts
  add column photo_path text check (photo_path ~ '^texts/[a-z0-9_]+/[0-9a-f-]{36}\.(webp|jpg)$');

insert into public.site_texts (key) values ('spotlight')
  on conflict (key) do nothing;
