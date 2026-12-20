// One-time import of the animals from the old public Notion database (see CLAUDE.md,
// "Moving away from Notion"). Delete this folder after the final import at go-live.
//
// It reads the PUBLIC Notion page, the same data anyone sees in a browser, so it needs
// no Notion login. Photos are downloaded straight away (Notion links expire), shrunk
// to WebP (longest side 1600px) and stored in R2.
//
//   npm run import:notion                 practice run: reads Notion, prints a report, changes nothing
//   npm run import:notion -- --write      really import into the DEV database and photo bucket
//   npm run import:notion -- --write --limit 5   only the first 5 animals (for a quick test)
//
// Safe to run again: animals are matched on notion_id and photos on their Notion file,
// so nothing is duplicated. Writes only to the DEV project (checked below).

import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import postgres from 'postgres';
import sharp from 'sharp';
import { AwsClient } from 'aws4fetch';

// ---- The public Notion database (from the links on the old Canva site) ----
const NOTION_SITE = 'https://catwalk.notion.site';
const SPACE_ID = '35a82ad8-d12f-4cd5-b230-c2c70eb19159';
const COLLECTION_ID = '15eb306c-b886-8116-a0d7-000b7220c6b8';
const VIEW_ID = '171b306c-b886-8014-aef9-000c657deeab'; // "Table: All Adoptables" (its filter is switched off below)
const PROP = {
  title: 'title',
  type: '{|q;',
  sex: 'VH@q',
  status: 'OJY|',
  about: 'WWPh',
  weight: '\\ktj',
  dob: 'kiQg',
  dateIn: '_<TK',
  adoptedDate: '`PQp',
  location: 'Dz=D',
  image: 'KANa',
  image2: 'a@mj',
} as const;

const DEV_PROJECT_REF = 'hwddtktzoeicfstknxnf';
const MAX_SIDE = 1600;
const WEBP_QUALITY = 82;
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const limitArg = args.indexOf('--limit');
const LIMIT = limitArg >= 0 ? Number(args[limitArg + 1]) : Infinity;

type Species = 'dog' | 'cat';
type Status = 'draft' | 'available' | 'adopted' | 'deceased';

interface Animal {
  notionId: string;
  name: string;
  species: Species;
  sex: 'male' | 'female' | 'unknown';
  notionStatus: string;
  status: Status;
  about: string | null;
  weightKg: number | null;
  birthDate: string | null;
  dateIn: string | null;
  adoptedDate: string | null;
  location: string | null;
  photos: { ref: string; key: string }[]; // ref: Notion file reference; key: stable id for our file name
}

const warnings: string[] = [];
const warn = (animal: string, text: string) => warnings.push(`${animal}: ${text}`);

// ---------------------------------------------------------------- reading Notion

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Wait as long as Notion asks (or a growing pause) when it says "too many requests". */
const retryDelay = (response: Response, attempt: number) =>
  Math.max(Number(response.headers.get('retry-after') ?? 0) * 1000, 15_000 * attempt);

async function notion(path: string, body: unknown) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`${NOTION_SITE}/api/v3/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (response.ok) return response.json() as Promise<any>;
    if ((response.status === 429 || response.status >= 500) && attempt < 6) {
      const wait = retryDelay(response, attempt);
      console.log(`  Notion is busy (${response.status}), waiting ${Math.round(wait / 1000)}s…`);
      await sleep(wait);
      continue;
    }
    throw new Error(`Notion ${path} answered ${response.status}`);
  }
}

async function readNotionRows() {
  const data = await notion('queryCollection', {
    source: { type: 'collection', id: COLLECTION_ID, spaceId: SPACE_ID },
    collectionView: { id: VIEW_ID, spaceId: SPACE_ID },
    loader: {
      type: 'reducer',
      reducers: { collection_group_results: { type: 'results', limit: 5000 } },
      filter: { filters: [], operator: 'and' }, // every animal, not only the published ones
      searchQuery: '',
      userTimeZone: 'Europe/Lisbon',
    },
  });
  const ids: string[] = data.result.reducerResults.collection_group_results.blockIds;
  const blocks = data.recordMap.block;
  return ids
    .map((id) => {
      const value = blocks[id]?.value;
      return value?.value ?? value;
    })
    .filter((row: any) => row && row.alive !== false);
}

/** Plain text of a Notion text property (keeps line breaks). */
const text = (prop: any): string => (Array.isArray(prop) ? prop.map((part) => part[0] ?? '').join('') : '');

/** The date (YYYY-MM-DD) in a Notion date property. */
function date(prop: any): string | null {
  for (const part of prop ?? []) {
    for (const deco of part[1] ?? []) {
      if (deco[0] === 'd' && /^\d{4}-\d{2}-\d{2}$/.test(deco[1]?.start_date ?? '')) return deco[1].start_date;
    }
  }
  return null;
}

/** The files in a Notion file property, in order. */
function files(prop: any): string[] {
  const refs: string[] = [];
  for (const part of prop ?? []) {
    for (const deco of part[1] ?? []) if (deco[0] === 'a' && typeof deco[1] === 'string') refs.push(deco[1]);
  }
  return refs;
}

/** A stable id for a Notion file: its attachment id, or the S3 path without the expiring query. */
const fileKey = (ref: string) =>
  createHash('sha256').update(ref.startsWith('attachment:') ? ref : ref.split('?')[0]).digest('hex').slice(0, 16);

function toAnimal(row: any): Animal | null {
  const p = row.properties ?? {};
  const name = text(p[PROP.title]).trim();
  const type = text(p[PROP.type]);
  const label = name || `(no name, ${row.id})`;

  if (!name) return warn(label, 'skipped: no name'), null;
  const species: Species | null = type.includes('Dog') ? 'dog' : type.includes('Cat') ? 'cat' : null;
  if (!species) return warn(label, `skipped: unknown type "${type}"`), null;

  const sexText = text(p[PROP.sex]).trim().toLowerCase();
  const sex = sexText === 'male' ? 'male' : sexText === 'female' ? 'female' : 'unknown';

  const notionStatus = text(p[PROP.status]).trim();
  let status: Status = notionStatus === 'PUBLISHED' ? 'available' : notionStatus.includes('adopted') ? 'adopted' : 'draft';

  let weightKg: number | null = null;
  const weightText = text(p[PROP.weight]).trim();
  if (weightText) {
    const n = Number(weightText.replace(',', '.'));
    if (Number.isFinite(n) && n > 0 && n < 150) weightKg = Math.round(n * 10) / 10;
    else if (n !== 0) warn(label, `weight "${weightText}" left out (not a sensible number)`); // 0 means "not filled in"
  }

  const photos = [...files(p[PROP.image]), ...files(p[PROP.image2])].map((ref) => ({ ref, key: fileKey(ref) }));
  if (status === 'available' && photos.length === 0) {
    warn(label, 'PUBLISHED in Notion but has no photo: imported as draft');
    status = 'draft';
  }

  const about = text(p[PROP.about]).trim() || null;
  const location = text(p[PROP.location]).trim() || null;
  // Decided 2026-12-19: "deceased" as a Notion location means the animal died. Keep it, but hidden.
  if (/deceased/i.test(location ?? '')) status = 'deceased';

  return {
    notionId: row.id,
    name,
    species,
    sex,
    notionStatus,
    status,
    about,
    weightKg,
    birthDate: date(p[PROP.dob]),
    dateIn: date(p[PROP.dateIn]),
    adoptedDate: date(p[PROP.adoptedDate]),
    location,
    photos,
  };
}

// ---------------------------------------------------------------- photos

async function downloadPhoto(ref: string, blockId: string): Promise<Buffer> {
  const url =
    `${NOTION_SITE}/image/${encodeURIComponent(ref)}` +
    `?table=block&id=${blockId}&spaceId=${SPACE_ID}&width=2000&cache=v2`;
  for (let attempt = 1; ; attempt++) {
    await sleep(300); // be gentle: one photo at a time, with a short pause
    const response = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if (attempt >= 5) throw new Error(`photo download answered ${response.status}`);
    await sleep(response.status === 429 ? retryDelay(response, attempt) : 2000 * attempt);
  }
}

const shrink = (input: Buffer) =>
  sharp(input, { failOn: 'none' })
    .rotate() // follow the photo's own orientation, like the phone gallery
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();

// ---------------------------------------------------------------- main

function need(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing in .env.local`);
  return value;
}

async function main() {
  console.log(`Reading the public Notion database…`);
  const rows = await readNotionRows();
  const animals = rows.map(toAnimal).filter((a): a is Animal => a !== null).slice(0, LIMIT);

  // ---- Report (always) ----
  const count = (f: (a: Animal) => boolean) => animals.filter(f).length;
  const byStatus = (s: Status) => count((a) => a.status === s);
  const lines = [
    `# Notion import report (${WRITE ? 'IMPORT' : 'practice run'}, ${new Date().toISOString().slice(0, 16)})`,
    '',
    `Rows in Notion: ${rows.length}. Animals to import: ${animals.length} (dogs ${count((a) => a.species === 'dog')}, cats ${count((a) => a.species === 'cat')}).`,
    `Status: available ${byStatus('available')}, adopted ${byStatus('adopted')}, draft ${byStatus('draft')}, deceased ${byStatus('deceased')}.`,
    `Photos: ${animals.reduce((n, a) => n + a.photos.length, 0)}. Without any photo: ${count((a) => a.photos.length === 0)} (adopted ${count((a) => a.photos.length === 0 && a.status === 'adopted')}, draft ${count((a) => a.photos.length === 0 && a.status === 'draft')}).`,
    `Location "deceased", by Notion status: ${JSON.stringify(Object.fromEntries(['PUBLISHED', 'PUBLISHED | adopted 🎉', 'DRAFT'].map((s) => [s, count((a) => /deceased/i.test(a.location ?? '') && a.notionStatus === s)])))}.`,
    `Missing: story ${count((a) => !a.about)}, sex ${count((a) => a.sex === 'unknown')}, weight ${count((a) => a.weightKg === null)}, date of birth ${count((a) => !a.birthDate)}, date in ${count((a) => !a.dateIn)}, adopted date (adopted animals) ${count((a) => a.status === 'adopted' && !a.adoptedDate)}.`,
    '',
    '## Notes per animal',
    ...warnings.map((w) => `- ${w}`),
  ];
  // The report can contain kennel locations (internal), so it stays out of git.
  mkdirSync('scripts/import-notion/reports', { recursive: true });
  const reportPath = `scripts/import-notion/reports/report-${WRITE ? 'import' : 'practice'}.md`;
  writeFileSync(reportPath, lines.join('\n') + '\n');
  console.log(lines.slice(0, 8).join('\n'));
  console.log(`\n${warnings.length} notes per animal; full report: ${reportPath}`);

  if (!WRITE) {
    console.log('\nPractice run: nothing was changed. Add --write to import.');
    return;
  }

  // ---- Import ----
  const dbUrl = need('SUPABASE_DB_URL');
  if (!dbUrl.includes(DEV_PROJECT_REF)) throw new Error('SUPABASE_DB_URL is not the DEV project. Stopping.');
  const sql = postgres(dbUrl, { max: 1, onnotice: () => {} });
  // Tell the database this is the import, so it doesn't give adopted animals without a date today's date.
  await sql`select set_config('canil.importing', 'on', false)`;
  const r2 = new AwsClient({
    accessKeyId: need('R2_ACCESS_KEY_ID'),
    secretAccessKey: need('R2_SECRET_ACCESS_KEY'),
    service: 's3',
    region: 'auto',
  });
  const bucketUrl = `https://${need('R2_ACCOUNT_ID')}.r2.cloudflarestorage.com/${need('R2_BUCKET')}`;

  let done = 0;
  let newPhotos = 0;
  let failed = 0;
  try {
    for (const a of animals) {
      try {
        // 1. The animal itself (as a draft first: the publish rule needs its photos).
        const [{ id }] = await sql`
          insert into public.animals (notion_id, name, species, sex, about_en, weight_kg, birth_date, date_in, adopted_date, status)
          values (${a.notionId}, ${a.name}, ${a.species}, ${a.sex}, ${a.about}, ${a.weightKg}, ${a.birthDate}, ${a.dateIn}, ${a.adoptedDate}, 'draft')
          on conflict (notion_id) do update set
            name = excluded.name, species = excluded.species, sex = excluded.sex, about_en = excluded.about_en,
            weight_kg = excluded.weight_kg, birth_date = excluded.birth_date, date_in = excluded.date_in,
            adopted_date = excluded.adopted_date
          returning id`;

        // 2. Internal-only kennel location.
        await sql`
          insert into public.animal_internal (animal_id, kennel_location) values (${id}, ${a.location})
          on conflict (animal_id) do update set kennel_location = excluded.kennel_location`;

        // 3. Photos (only the ones we don't have yet).
        const existing = new Set(
          (await sql`select storage_path from public.animal_photos where animal_id = ${id}`).map((r) => r.storage_path),
        );
        let hasCover = (await sql`select 1 from public.animal_photos where animal_id = ${id} and is_cover`).length > 0;
        for (const [position, photo] of a.photos.entries()) {
          const path = `animals/${id}/notion-${photo.key}.webp`;
          if (existing.has(path)) continue;
          try {
            const webp = await shrink(await downloadPhoto(photo.ref, a.notionId));
            const put = await r2.fetch(`${bucketUrl}/${path}`, {
              method: 'PUT',
              body: webp,
              headers: { 'content-type': 'image/webp', 'cache-control': CACHE_CONTROL },
            });
            if (!put.ok) throw new Error(`R2 upload answered ${put.status}`);
            await sql`
              insert into public.animal_photos (animal_id, storage_path, position, is_cover)
              values (${id}, ${path}, ${position}, ${!hasCover})`;
            hasCover = true;
            newPhotos++;
          } catch (error) {
            warn(a.name, `photo ${position + 1} not imported: ${(error as Error).message}`);
          }
        }

        // 4. The real status (the database checks that a listed animal has a photo).
        const photoCount = (await sql`select count(*)::int as n from public.animal_photos where animal_id = ${id}`)[0].n;
        const status = a.status === 'available' && photoCount === 0 ? 'draft' : a.status;
        await sql`update public.animals set status = ${status} where id = ${id}`;

        done++;
        if (done % 25 === 0) console.log(`  ${done}/${animals.length} animals, ${newPhotos} new photos…`);
      } catch (error) {
        failed++;
        warn(a.name, `NOT imported: ${(error as Error).message}`);
      }
    }
  } finally {
    await sql.end();
  }

  writeFileSync(reportPath, [...lines.slice(0, 7), '', '## Notes per animal', ...warnings.map((w) => `- ${w}`)].join('\n') + '\n');
  console.log(`\nDone: ${done} animals imported or updated, ${newPhotos} new photos, ${failed} failed.`);
  console.log(`Full report: ${reportPath}`);
}

main().catch((error) => {
  console.error(`\nStopped: ${error.message}`);
  process.exit(1);
});
