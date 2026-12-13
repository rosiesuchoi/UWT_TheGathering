// Writes the list of cards that can be a commander, for the "favorite
// commander" box on the join form. Run by hand:
//
//   npm run commanders
//
// Output (src/content/commanders/):
//   names.json   - [name, colors] for every commander, colors as WUBRG letters.
//                  Loaded only when a visitor starts typing a commander.
//   art-<a..z,_>.json - { name: [art crop address, artist] }, one file per first
//                  letter, loaded only for the name a visitor picks.
//
// Universes Beyond (crossover) cards are in the list by name, but get no art:
// their pictures show other companies' characters, and the club's art exception
// covers only the stand-in pictures (see CLAUDE.md). Scryfall has no crossover
// flag on a card; its printings carry the triangle security stamp, which this
// script uses.
//
// Same Scryfall rules as the other scripts: a User-Agent and an Accept header,
// 500 ms between requests, stop on HTTP 429, image addresses taken from the
// response. The site itself never calls Scryfall.
import { mkdir, writeFile } from 'node:fs/promises';

const AGENT = 'MTGatUWT-ClubSite/1.0 (mtgclub@uw.edu)';
const PAUSE_MS = 500;
const OUT = new URL('../src/content/commanders/', import.meta.url);
const QUERY = 'is:commander legal:commander game:paper';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': AGENT, Accept: 'application/json;q=0.9,*/*;q=0.8' } });
  if (res.status === 429) throw new Error('Scryfall says slow down (HTTP 429). Stopping; try again later.');
  if (!res.ok) throw new Error(`Scryfall answered ${res.status} for ${url}`);
  return res.json();
}

/** The first letter a name is filed under: a to z, or _ for anything else. */
export function bucket(name) {
  const c = name.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toLowerCase();
  return c >= 'a' && c <= 'z' ? c : '_';
}

const ART = /^https:\/\/cards\.scryfall\.io\/art_crop\/front\/[0-9a-f]\/[0-9a-f]\/[0-9a-f-]{36}\.jpg(\?[0-9]+)?$/;

let url = `https://api.scryfall.com/cards/search?unique=cards&order=name&q=${encodeURIComponent(QUERY)}`;
const names = [];
const art = {};
let crossover = 0;
let pages = 0;
while (url) {
  const page = await get(url);
  pages++;
  for (const card of page.data) {
    const colors = ['W', 'U', 'B', 'R', 'G'].filter((c) => card.color_identity.includes(c)).join('');
    // Double-faced cards: the name and picture of the front face.
    const face = card.image_uris ? card : card.card_faces?.[0];
    const name = card.card_faces && !card.image_uris ? card.card_faces[0].name : card.name;
    names.push([name, colors]);
    const crop = face?.image_uris?.art_crop;
    if (card.security_stamp === 'triangle') {
      crossover++;
      continue;
    }
    if (!crop || !ART.test(crop)) continue;
    (art[bucket(name)] ??= {})[name] = [crop, face.artist ?? card.artist ?? ''];
  }
  process.stdout.write(`page ${pages}: ${names.length} cards\r`);
  url = page.has_more ? page.next_page : null;
  if (url) await sleep(PAUSE_MS);
}

await mkdir(OUT, { recursive: true });
await writeFile(new URL('names.json', OUT), JSON.stringify(names));
for (const [b, list] of Object.entries(art)) await writeFile(new URL(`art-${b}.json`, OUT), JSON.stringify(list));
console.log(`\n${names.length} commanders, ${names.length - crossover} with art, ${crossover} crossover cards by name only, ${pages} requests.`);
