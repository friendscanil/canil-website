-- The adoption date was filled in with today's date on every save of an adopted animal without
-- a date, including the Notion import. That gave 145 old adoptions a wrong date (the import day).
-- Now: fill it in only at the moment an animal becomes adopted, and never during the Notion
-- import (which sets canil.importing = 'on' for its connection). Then remove the wrong dates.

create or replace function public.animals_before_write()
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

  if new.status = 'adopted' and new.adopted_date is null
     and (tg_op = 'INSERT' or old.status is distinct from 'adopted')
     and coalesce(current_setting('canil.importing', true), '') <> 'on' then
    new.adopted_date := current_date;
  end if;

  return new;
end;
$$;

-- Imported adoptions that got the import day as their date: no date is better than a wrong one.
update public.animals
set adopted_date = null
where notion_id is not null
  and status = 'adopted'
  and adopted_date = (created_at at time zone 'UTC')::date;
