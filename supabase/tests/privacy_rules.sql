-- Checks the privacy rules as a visitor, a signed-in non-admin and an admin.
-- It is one block: test data is created, checked, and then thrown away again
-- (the inner block ends with a special error that rolls everything back).
-- A real failure stops with a message starting with "FAIL:".
-- Run: npm run db:test
do $test$
begin
  begin
    -- Test data, created as the database owner.
    insert into public.admins (email) values ('test-admin@friendscanilportimao.com');

    insert into public.animals (id, name, species, status, about_en)
    values
      ('00000000-0000-0000-0000-000000000001', 'Test Draft',  'dog', 'draft',    null),
      ('00000000-0000-0000-0000-000000000002', 'Test Listed', 'dog', 'draft',    'A lovely dog.'),
      ('00000000-0000-0000-0000-000000000003', 'Test Gone',   'cat', 'deceased', null);
    insert into public.animal_photos (animal_id, storage_path, is_cover)
    values ('00000000-0000-0000-0000-000000000002', 'test/listed.webp', true),
           ('00000000-0000-0000-0000-000000000001', 'test/draft.webp', true);
    update public.animals set status = 'available' where id = '00000000-0000-0000-0000-000000000002';
    insert into public.animal_internal (animal_id, canil_ref, kennel_location)
    values ('00000000-0000-0000-0000-000000000002', 'C-123', 'Box 4');

    -- Automatic web address
    if (select slug from public.animals where id = '00000000-0000-0000-0000-000000000002') <> 'test-listed' then
      raise exception 'FAIL: slug was not generated from the name';
    end if;

    -- Publishing rule: no photo -> refused (a story is optional)
    begin
      update public.animals set status = 'available' where id = '00000000-0000-0000-0000-000000000003';
      raise exception 'FAIL: published an animal without a photo';
    exception when check_violation then null;
    end;

    -- ---------------- Visitor (anon) ----------------
    set local role anon;
    perform set_config('request.jwt.claims', '{"role":"anon"}', true);

    if (select count(*) from public.animals where id::text like '00000000-0000-0000-0000-00000000000_') <> 1 then
      raise exception 'FAIL: visitor should see only the published test animal';
    end if;
    if (select count(*) from public.animal_photos where storage_path like 'test/%') <> 1 then
      raise exception 'FAIL: visitor should see only photos of published animals';
    end if;
    if (select count(*) from public.site_texts) < 5 then
      raise exception 'FAIL: visitor should see the site texts';
    end if;
    begin
      perform 1 from public.animal_internal;
      raise exception 'FAIL: visitor could read kennel numbers';
    exception when insufficient_privilege then null;
    end;
    begin
      perform 1 from public.admins;
      raise exception 'FAIL: visitor could read the admins list';
    exception when insufficient_privilege then null;
    end;
    begin
      insert into public.animals (name, species) values ('Hacker', 'dog');
      raise exception 'FAIL: visitor could add an animal';
    exception when insufficient_privilege then null;
    end;

    -- ---------------- Signed in, but not an admin ----------------
    reset role;
    set local role authenticated;
    perform set_config('request.jwt.claims',
      '{"role":"authenticated","email":"someone@capitalv.org"}', true);

    if (select count(*) from public.animals where id::text like '00000000-0000-0000-0000-00000000000_') <> 1 then
      raise exception 'FAIL: non-admin should see only published animals';
    end if;
    if (select count(*) from public.animal_internal) <> 0 then
      raise exception 'FAIL: non-admin could read kennel numbers';
    end if;
    if (select count(*) from public.admins) <> 0 then
      raise exception 'FAIL: non-admin could read the admins list';
    end if;
    begin
      insert into public.animals (name, species) values ('Sneaky', 'dog');
      raise exception 'FAIL: non-admin could add an animal';
    exception when insufficient_privilege then null;
    end;
    update public.animals set name = 'Changed' where id = '00000000-0000-0000-0000-000000000002';
    update public.site_texts set text_en = 'Changed' where key = 'mission';

    reset role;
    if (select name from public.animals where id = '00000000-0000-0000-0000-000000000002') <> 'Test Listed'
       or (select text_en from public.site_texts where key = 'mission') = 'Changed' then
      raise exception 'FAIL: non-admin could change data';
    end if;

    -- ---------------- Admin ----------------
    set local role authenticated;
    perform set_config('request.jwt.claims',
      '{"role":"authenticated","email":"Test-Admin@friendscanilportimao.com"}', true);

    if (select count(*) from public.animals where id::text like '00000000-0000-0000-0000-00000000000_') <> 3 then
      raise exception 'FAIL: admin should see all test animals, including drafts';
    end if;
    if (select canil_ref from public.animal_internal
        where animal_id = '00000000-0000-0000-0000-000000000002') is distinct from 'C-123' then
      raise exception 'FAIL: admin should read kennel numbers';
    end if;
    insert into public.animals (name, species) values ('Test Draft', 'cat');
    if not exists (select 1 from public.animals where slug = 'test-draft-2') then
      raise exception 'FAIL: duplicate names should get a numbered web address';
    end if;
    update public.animals set status = 'adopted' where id = '00000000-0000-0000-0000-000000000002';
    if (select adopted_date from public.animals where id = '00000000-0000-0000-0000-000000000002') is null then
      raise exception 'FAIL: adoption date should be filled in automatically';
    end if;
    update public.site_texts set text_en = 'Our mission' where key = 'mission';
    if (select text_en from public.site_texts where key = 'mission') <> 'Our mission' then
      raise exception 'FAIL: admin could not edit site texts';
    end if;

    reset role;
    -- All good: throw everything away again.
    raise exception using errcode = 'TSTOK', message = 'rolling back test data';
  exception when sqlstate 'TSTOK' then
    null;
  end;
end
$test$;
