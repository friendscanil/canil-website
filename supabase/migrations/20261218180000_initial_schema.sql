-- Roadmap step 2: tables, privacy rules (Row Level Security) and helpers.
-- Applied to the DEV project from this repo; production gets it through the
-- automatic migration run when Michiel merges.

create extension if not exists unaccent with schema extensions;

-- ---------------------------------------------------------------------------
-- Choice lists
-- ---------------------------------------------------------------------------
create type public.species        as enum ('dog', 'cat');
create type public.sex            as enum ('male', 'female', 'unknown');
create type public.animal_status  as enum ('draft', 'available', 'reserved', 'fostered', 'adopted', 'deceased');
create type public.animal_size    as enum ('small', 'medium', 'large');
create type public.age_group      as enum ('baby', 'young', 'adult', 'senior');
create type public.yes_no_unknown as enum ('yes', 'no', 'unknown');

-- ---------------------------------------------------------------------------
-- Admins: which Google accounts may use /admin. Every admin can do everything.
-- Rows are added in the Supabase dashboard, never in this (public) repo.
-- ---------------------------------------------------------------------------
create table public.admins (
  email      text primary key check (email = lower(email) and email like '%@%'),
  name       text,
  created_at timestamptz not null default now()
);

-- True when the signed-in user's email is on the admins list.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Which statuses the public may see. Change this list to change what's public.
create function public.is_public_status(s public.animal_status)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select s in ('available', 'reserved', 'fostered', 'adopted');
$$;

-- Turns "João Pequeno!" into "joao-pequeno".
create function public.slugify(value text)
returns text
language sql
immutable
set search_path = ''
as $$
  select trim(both '-' from regexp_replace(lower(extensions.unaccent(coalesce(value, ''))), '[^a-z0-9]+', '-', 'g'));
$$;

-- ---------------------------------------------------------------------------
-- Animals (everything here may be public once the animal is published)
-- ---------------------------------------------------------------------------
create table public.animals (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name               text not null check (length(trim(name)) > 0),
  species            public.species not null,
  sex                public.sex not null default 'unknown',
  status             public.animal_status not null default 'draft',
  size               public.animal_size,
  age_group          public.age_group,
  birth_date         date,
  weight_kg          numeric(4, 1) check (weight_kg > 0 and weight_kg < 150),
  good_with_dogs     public.yes_no_unknown not null default 'unknown',
  good_with_cats     public.yes_no_unknown not null default 'unknown',
  good_with_kids     public.yes_no_unknown not null default 'unknown',
  neutered           boolean,   -- empty means "don't know yet"
  vaccinated         boolean,
  microchipped       boolean,
  special_needs      text,
  about_en           text,
  about_pt           text,
  about_pt_reviewed  boolean not null default false,
  date_in            date,
  adopted_date       date,
  featured           boolean not null default false,
  notion_id          text unique,  -- temporary: only for the one-time Notion import
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  updated_by         uuid references auth.users (id) on delete set null default auth.uid()
);

create index animals_public_list_idx on public.animals (species, status);

comment on column public.animals.notion_id is 'Temporary. Remove after the final Notion import at go-live.';

-- Internal fields: admins only. Kept in their own table because privacy rules
-- work per row, not per column.
create table public.animal_internal (
  animal_id        uuid primary key references public.animals (id) on delete cascade,
  canil_ref        text,
  kennel_location  text,
  updated_at       timestamptz not null default now(),
  updated_by       uuid references auth.users (id) on delete set null default auth.uid()
);

create table public.animal_photos (
  id            uuid primary key default gen_random_uuid(),
  animal_id     uuid not null references public.animals (id) on delete cascade,
  storage_path  text not null unique,  -- path of the file in R2
  position      integer not null default 0,
  is_cover      boolean not null default false,
  created_at    timestamptz not null default now()
);

create index animal_photos_animal_idx on public.animal_photos (animal_id, position);
create unique index animal_photos_one_cover_idx on public.animal_photos (animal_id) where is_cover;

-- Shared texts that appear on many pages, in both languages.
create table public.site_texts (
  key               text primary key check (key ~ '^[a-z0-9_]+$'),
  text_en           text not null default '',
  text_pt           text not null default '',
  text_pt_reviewed  boolean not null default false,
  updated_at        timestamptz not null default now(),
  updated_by        uuid references auth.users (id) on delete set null default auth.uid()
);

insert into public.site_texts (key) values
  ('mission'), ('how_to_adopt'), ('visit_us'), ('volunteering'), ('donate');

-- ---------------------------------------------------------------------------
-- Automatic housekeeping
-- ---------------------------------------------------------------------------

-- Stamp every change with when and by whom.
create function public.stamp_updated()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  return new;
end;
$$;

create trigger animals_stamp_updated before update on public.animals
  for each row execute function public.stamp_updated();
create trigger animal_internal_stamp_updated before update on public.animal_internal
  for each row execute function public.stamp_updated();
create trigger site_texts_stamp_updated before update on public.site_texts
  for each row execute function public.stamp_updated();

-- Animals: make a unique web address from the name, and fill in the adoption date.
create function public.animals_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  base text;
  candidate text;
  n integer := 1;
begin
  if new.slug is null or new.slug = '' then
    base := public.slugify(new.name);
    if base = '' then
      base := new.species::text;
    end if;
    candidate := base;
    while exists (select 1 from public.animals a where a.slug = candidate and a.id <> new.id) loop
      n := n + 1;
      candidate := base || '-' || n;
    end loop;
    new.slug := candidate;
  end if;

  if new.status = 'adopted' and new.adopted_date is null then
    new.adopted_date := current_date;
  end if;

  return new;
end;
$$;

create trigger animals_before_write before insert or update on public.animals
  for each row execute function public.animals_before_write();

-- Publishing rule: a listed animal (available / reserved / in foster) needs a
-- story and at least one photo. Adopted animals are exempt (old records).
create function public.needs_photo_and_story(s public.animal_status)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select s in ('available', 'reserved', 'fostered');
$$;

create function public.check_publish_rules()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if public.needs_photo_and_story(new.status) then
    if coalesce(trim(new.about_en), '') = '' then
      raise exception 'Add a story (about_en) before publishing %', new.name
        using errcode = 'check_violation';
    end if;
    if not exists (select 1 from public.animal_photos p where p.animal_id = new.id) then
      raise exception 'Add at least one photo before publishing %', new.name
        using errcode = 'check_violation';
    end if;
  end if;
  return new;
end;
$$;

create trigger animals_publish_rules before insert or update on public.animals
  for each row execute function public.check_publish_rules();

-- Don't let the last photo of a listed animal be removed.
create function public.keep_last_photo_of_listed_animal()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1 from public.animals a
    where a.id = old.animal_id
      and public.needs_photo_and_story(a.status)
      and not exists (select 1 from public.animal_photos p where p.animal_id = a.id)
  ) then
    raise exception 'A listed animal needs at least one photo. Set it to draft first.'
      using errcode = 'check_violation';
  end if;
  return null;
end;
$$;

create constraint trigger animal_photos_keep_last after delete on public.animal_photos
  deferrable initially deferred
  for each row execute function public.keep_last_photo_of_listed_animal();

-- ---------------------------------------------------------------------------
-- Privacy rules (Row Level Security). Visitors use the role "anon".
-- "authenticated" is anyone signed in; only those on the admins list may write.
-- ---------------------------------------------------------------------------
alter table public.admins          enable row level security;
alter table public.animals         enable row level security;
alter table public.animal_internal enable row level security;
alter table public.animal_photos   enable row level security;
alter table public.site_texts      enable row level security;

-- Start from nothing, then grant exactly what's needed.
revoke all on public.admins, public.animals, public.animal_internal,
              public.animal_photos, public.site_texts from anon, authenticated;

grant select on public.animals, public.animal_photos, public.site_texts to anon, authenticated;
grant insert, update, delete on public.animals, public.animal_photos to authenticated;
grant update on public.site_texts to authenticated;
grant select, insert, update, delete on public.animal_internal to authenticated;
grant select on public.admins to authenticated;

-- admins: admins can see the list; changes only via the dashboard.
create policy "Admins can read the admins list" on public.admins
  for select to authenticated using ((select public.is_admin()));

-- animals
create policy "Anyone can read published animals" on public.animals
  for select to anon, authenticated
  using (public.is_public_status(status) or (select public.is_admin()));
create policy "Admins can add animals" on public.animals
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit animals" on public.animals
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete animals" on public.animals
  for delete to authenticated using ((select public.is_admin()));

-- animal_internal: admins only, for everything.
create policy "Admins only" on public.animal_internal
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- animal_photos: public when the animal is public.
create policy "Anyone can read photos of published animals" on public.animal_photos
  for select to anon, authenticated
  using (
    (select public.is_admin())
    or exists (
      select 1 from public.animals a
      where a.id = animal_photos.animal_id and public.is_public_status(a.status)
    )
  );
create policy "Admins can add photos" on public.animal_photos
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit photos" on public.animal_photos
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete photos" on public.animal_photos
  for delete to authenticated using ((select public.is_admin()));

-- site_texts: public to read, admins to edit (the list of texts is fixed here).
create policy "Anyone can read site texts" on public.site_texts
  for select to anon, authenticated using (true);
create policy "Admins can edit site texts" on public.site_texts
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
