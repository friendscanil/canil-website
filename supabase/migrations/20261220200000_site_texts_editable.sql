-- All page texts can be edited on the admin "Texts" page.
-- The original texts stay in the code (src/content/pages.ts, src/i18n/ui.ts). A row in site_texts
-- exists only for a text a volunteer changed; "Back to the original" removes the row again.

grant insert, delete on public.site_texts to authenticated;

create policy "Admins can add site texts" on public.site_texts
  for insert to authenticated
  with check ((select public.is_admin()));

create policy "Admins can remove site texts" on public.site_texts
  for delete to authenticated
  using ((select public.is_admin()) and key <> 'spotlight');

-- Placeholders from the first migration, never used (all empty).
delete from public.site_texts
  where key in ('mission', 'how_to_adopt', 'visit_us', 'volunteering', 'donate')
    and text_en = '' and text_pt = '' and photo_path is null;
