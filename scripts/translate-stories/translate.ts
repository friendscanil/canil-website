// One-time: translate every dog story that has no Portuguese version yet, with DeepL.
//   npm run translate:stories                practice run: says how many stories and characters
//   npm run translate:stories -- --write     really translate them (DEV database only)
// Stories a volunteer corrected by hand are never touched. Safe to run again: it only picks
// stories that still have no Portuguese. Needs DEEPL_API_KEY and SUPABASE_DB_URL in .env.local.
import postgres from 'postgres';

const DEV_PROJECT_REF = 'hwddtktzoeicfstknxnf';
const write = process.argv.includes('--write');

const dbUrl = process.env.SUPABASE_DB_URL ?? '';
if (!dbUrl.includes(DEV_PROJECT_REF)) throw new Error('SUPABASE_DB_URL is not the DEV project. Stopping.');
const key = (process.env.DEEPL_API_KEY ?? '').trim();
if (write && !key) throw new Error('DEEPL_API_KEY is missing in .env.local.');
// Older free keys end in ":fx". For other keys, ask both addresses which one knows the key.
let host = key.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
if (key && !key.endsWith(':fx')) {
  const check = await fetch(`https://${host}/v2/usage`, { headers: { authorization: `DeepL-Auth-Key ${key}` } });
  if (check.status === 403) host = 'api-free.deepl.com';
}

const sql = postgres(dbUrl, { max: 1, onnotice: () => {} });
const rows = await sql<{ id: string; name: string; status: string; about_en: string }[]>`
  select id, name, status, about_en from public.animals
  where species = 'dog' and status <> 'deceased' and about_en is not null and about_en <> ''
    and about_pt is null and not about_pt_reviewed
  -- Oldest change first: saving stamps the time, so this keeps the admin list in the same order.
  order by updated_at asc`;
const chars = rows.reduce((n, r) => n + r.about_en.length, 0);
console.log(`${rows.length} stories to translate, ${chars.toLocaleString('en')} characters.`);

if (key) {
  const usage = await fetch(`https://${host}/v2/usage`, { headers: { authorization: `DeepL-Auth-Key ${key}` } });
  if (usage.ok) {
    const u = (await usage.json()) as { character_count: number; character_limit: number };
    console.log(`Used so far: ${u.character_count.toLocaleString('en')} of ${u.character_limit.toLocaleString('en')} characters.`);
    if (u.character_count + chars > u.character_limit) console.log('Not enough left for all of them: the rest stay in English.');
  }
}
if (!write) {
  console.log('Practice run: nothing translated. Add -- --write to translate.');
  await sql.end();
  process.exit(0);
}

let done = 0;
for (const row of rows) {
  const response = await fetch(`https://${host}/v2/translate`, {
    method: 'POST',
    headers: { authorization: `DeepL-Auth-Key ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ text: [row.about_en], source_lang: 'EN', target_lang: 'PT-PT', preserve_formatting: true }),
  });
  if (response.status === 456) { console.log('The DeepL allowance is used up. The rest stay in English.'); break; }
  if (response.status === 429) { await new Promise((r) => setTimeout(r, 5000)); continue; }
  if (!response.ok) { console.log(`Skipped ${row.name}: DeepL said ${response.status}`); continue; }
  const portuguese = ((await response.json()) as { translations: { text: string }[] }).translations[0]?.text;
  if (!portuguese) continue;
  // Only if nobody changed the story or corrected the Portuguese in the meantime.
  await sql`update public.animals set about_pt = ${portuguese}
            where id = ${row.id} and about_en = ${row.about_en} and about_pt is null and not about_pt_reviewed`;
  done++;
  if (done % 25 === 0) console.log(`${done} of ${rows.length}…`);
  await new Promise((r) => setTimeout(r, 200));
}
console.log(`Done: ${done} stories translated.`);
await sql.end();
