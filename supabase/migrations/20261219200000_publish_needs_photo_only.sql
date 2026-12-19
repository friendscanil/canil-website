-- Publishing rule, relaxed: a listed animal (available / reserved / in foster)
-- needs a name and at least one photo. A story (about_en) is nice but optional.
-- (The function name needs_photo_and_story is kept so nothing else has to change.)

comment on function public.needs_photo_and_story(public.animal_status) is
  'True for statuses that are listed on the site; those need at least one photo.';

create or replace function public.check_publish_rules()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if public.needs_photo_and_story(new.status) then
    if not exists (select 1 from public.animal_photos p where p.animal_id = new.id) then
      raise exception 'Add at least one photo before publishing %', new.name
        using errcode = 'check_violation';
    end if;
  end if;
  return new;
end;
$$;
