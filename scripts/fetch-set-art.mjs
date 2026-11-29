// Refreshes src/content/set-art/<set code>.json: for each favorite-set theme, a
// short list of that set's best-known legendary creatures that can lead a
// Commander deck, with their art crops. While a visitor has a set picked, the
// stand-in pictures on member cards come from that set's list (see
// src/content/set-art.ts). The site never calls Scryfall itself; visitors'
// browsers only load the pictures from Scryfall's image host. Run by hand:
//
//   npm run set-art
//
// Which cards: a hand-picked list per set (PICKS below), recognised characters
// first. Each name is checked against Scryfall for that set (and the set's own
// Commander deck): it must be a legendary creature, in paper, not a promo. A
// name that does not check out is dropped and reported. If a set ends up with
// fewer than MIN cards, the rest is filled from Scryfall's own ranking of the
// set's original legendary creatures (a card that is not a reprint).
//
// Crossover (Universes Beyond) sets are included on purpose, by the club's
// decision on 2026-11-29: their art shows other companies' characters. The site
// credits every artist and says so in the footer (see CLAUDE.md).
//
// Follows Scryfall's API rules (https://scryfall.com/docs/api): a User-Agent and
// an Accept header on every request, a pause between requests, image addresses
// taken from the response and never built by hand. A run that is too fast gets
// HTTP 429; the script stops on it, so do not loop it.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const AGENT = 'MTGatUWT-ClubSite/1.0 (mtgclub@uw.edu)';
const PAUSE_MS = 500;
const MIN = 8;
const OUT_DIR = new URL('../src/content/set-art/', import.meta.url);
const SETS = new URL('../src/content/sets.json', import.meta.url);

/** Best-known commanders per set, most recognised first. Edit freely; the script verifies each. */
const PICKS = {
  inr: ['Avacyn, Angel of Hope', 'The Gitrog Monster', 'Emrakul, the Promised End', 'Edgar Markov', 'Olivia Voldaren', 'Sigarda, Host of Herons', 'Gisela, the Broken Blade', 'Thalia, Heretic Cathar', 'Bruna, the Fading Light', 'Liesa, Forgotten Archangel'],
  dft: ['The Speed Demon', 'Sab-Sunen, Luxa Embodied', 'Hazoret, Godseeker', 'Mu Yanling, Wind Rider', 'Captain Howler, Sea Scourge', 'Gonti, Night Minister', 'Daretti, Rocketeer Engineer', 'Aatchik, Emerald Radian', 'Ketramose, the New Dawn', "Temmet, Naktamun's Will"],
  tdm: ['Zurgo Stormrender', 'Ureni of the Unwritten', 'Teval, the Balanced Scale', 'Betor, Kin to All', 'Neriv, Heart of the Storm', 'Ureni, the Song Unending', 'Sarkhan, Dragon Ascendant', 'Taigam, Master Opportunist', "Eshki, Temur's Roar", 'Tersa Lightshatter'],
  fin: ['Cloud, Midgar Mercenary', 'Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel', 'Tifa Lockhart', 'Aerith Gainsborough', 'Lightning, Army of One', 'Vivi Ornitier', 'Kefka, Court Mage // Kefka, Ruler of Ruin', "Y'shtola Rhul", 'Zack Fair', 'Tataru Taru'],
  eoe: ['Haliya, Guided by Light', 'Szarel, Genesis Shepherd', 'Sami, Wildcat Captain', 'Tannuk, Steadfast Second', 'Kilo, Apogee Mind', 'Syr Vondam, Sunstar Exemplar', "Mm'menon, the Right Hand", 'Alpharael, Stonechosen', 'Xu-Ifit, Osteoharmonist', 'Ragost, Deft Gastronaut'],
  spm: ['Norman Osborn // Green Goblin', 'Anti-Venom, Horrifying Healer', 'Spectacular Spider-Man', 'Spider-Punk', 'Electro, Assaulting Battery', 'Gwenom, Remorseless', 'Iron Spider, Stark Upgrade', 'Spider-Woman, Stunning Savior', 'Spider-Ham, Peter Porker', 'Araña, Heart of the Spider'],
  tla: ["Aang, Swift Savior // Aang and La, Ocean's Fury", 'Fire Lord Azula', 'Ozai, the Phoenix King', 'Toph, Earthbending Master', 'Appa, Steadfast Guardian', 'Avatar Kyoshi, Earthbender', 'Bumi, Unleashed', 'Zuko, Exiled Prince', 'Wan Shi Tong, Librarian', 'Toph, the First Metalbender'],
  ecl: ['Eirdu, Carrier of Dawn // Isilu, Carrier of Twilight', 'High Perfect Morcant', 'Ashling, the Limitless', 'Maralen, Fae Ascendant', 'Doran, Besieged by Time', "Brigid, Clachan's Heart // Brigid, Doun's Mind", 'Ashling, Rekindled // Ashling, Rimebound', 'Auntie Ool, Cursewretch', 'The Reaper, King No More', 'Grub, Storied Matriarch // Grub, Notorious Auntie'],
  tmt: ['Michelangelo, Weirdness to 11', 'Raphael, the Nightwatcher', 'Donatello, the Brains', 'Super Shredder', 'Krang, Utrom Warlord', 'Shredder, Shadow Master', 'Casey Jones, Back Alley Brute', 'Mikey & Leo, Chaos & Order', 'Rat King, Verminister', 'Slash, Reptile Rampager'],
  sos: ['Prismari, the Inspiration', 'Witherbloom, the Balancer', 'Quandrix, the Proof', 'Lorehold, the Historian', 'Silverquill, the Disputant', 'Killian, Decisive Mentor', 'Zimone, Infinite Analyst', 'The Dawning Archaic', 'Dina, Essence Brewer', 'Primo, the Unbounded'],
  msh: ['The Fantastic Four', 'Mister Fantastic, Reed Richards', 'Doctor Doom, King of Latveria', 'Galactus, Devourer of Worlds', 'Thor, God of Thunder', 'Iron Man, Armored Avenger', 'King T\'Challa // Black Panther, Hope Enduring', 'Captain America, Living Legend', 'Ultron, Artificial Malevolence', 'Shang-Chi, Master of Kung Fu'],
  hob: ['Smaug the Magnificent', 'Bilbo, Thief in the Night', "Gandalf, Goblins' Bane // Flameshape", 'Thorin Oakenshield', 'Beorn the Fierce', 'Bard, King of Dale', 'Thranduil, Sindarin Liege // Silvan Rally', 'The Great Goblin', 'Radagast of Rhosgobel', 'Smaug, Wicked Worm'],
  fra: ['Emrakul, the Exigent Doom', 'Liliana the Faultless', 'Avacyn, Angel of Horror', 'Memnarch, the Warden', 'Niv-Mizzet, Ghost Counsel', 'Ob Nixilis, the Ascended', 'Omnath, Locus of the Void', "Samut, Hazoret's Champion", 'Vraska, Soul of Stone', 'Akroma, Angel of Fury'],
  trk: ['The Borg Queen', 'Locutus of Borg', 'Captain Jean-Luc Picard', 'Captain Kathryn Janeway', 'Mr. Spock, Science Officer', 'Seven of Nine, Tertiary Adjunct', 'Data, Exploring Humanity', 'Hugh, First of Many', 'Dr. Beverly Crusher', 'Jadzia Dax, Living Legacy'],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': AGENT, Accept: 'application/json;q=0.9,*/*;q=0.8' } });
  if (res.status === 404) return null; // "no results" is a 404 on /cards/search
  if (res.status === 429) throw new Error('Scryfall says slow down (HTTP 429). Stopping; try again later.');
  if (!res.ok) throw new Error(`Scryfall answered HTTP ${res.status} for ${url}`);
  return res.json();
}

/** The fields the site needs, or null if this card cannot be used. */
function pick(card) {
  const face = card.image_uris ? card : card.card_faces?.[0];
  const art = face?.image_uris?.art_crop;
  const artist = card.artist ?? face?.artist;
  if (!art || !artist) return null;
  if (card.content_warning) return null;
  return { id: card.id, name: card.name, artist, set: card.set, setName: card.set_name, art, page: card.scryfall_uri };
}

const sets = JSON.parse(await readFile(SETS, 'utf8'));
const all = await get('https://api.scryfall.com/sets');
await sleep(PAUSE_MS);
await mkdir(OUT_DIR, { recursive: true });

const report = [];
for (const set of sets) {
  const kids = all.data.filter((s) => s.parent_set_code === set.code && s.set_type !== 'token').map((s) => s.code);
  const inSet = `(${[set.code, ...kids].map((c) => `e:${c}`).join(' or ')})`;
  const names = PICKS[set.code] ?? [];
  const pool = [];
  const dropped = [];
  for (const name of names) {
    const query = `!"${name}" t:legendary t:creature game:paper -is:promo ${inSet} prefer:oldest`;
    const res = await get(`https://api.scryfall.com/cards/search?${new URLSearchParams({ q: query, unique: 'cards' })}`);
    const entry = res?.data?.map(pick).find(Boolean);
    if (entry && !pool.some((c) => c.id === entry.id)) pool.push(entry);
    else dropped.push(name);
    await sleep(PAUSE_MS);
  }
  // Too few verified: fill from Scryfall's ranking of the set's own (non-reprint) legendary creatures.
  if (pool.length < MIN) {
    const query = `is:commander t:legendary t:creature game:paper -is:reprint -is:promo ${inSet}`;
    const res = await get(`https://api.scryfall.com/cards/search?${new URLSearchParams({ q: query, unique: 'cards', order: 'edhrec', dir: 'asc' })}`);
    for (const card of res?.data ?? []) {
      if (pool.length >= MIN) break;
      const entry = pick(card);
      if (entry && !pool.some((c) => c.id === entry.id)) pool.push(entry);
    }
    await sleep(PAUSE_MS);
  }
  await writeFile(new URL(`${set.code}.json`, OUT_DIR), JSON.stringify(pool, null, 2) + '\n');
  report.push(`\n${set.code} ${set.name}: ${pool.length} cards${dropped.length ? `  (dropped: ${dropped.join('; ')})` : ''}`);
  pool.forEach((c, i) => report.push(`  ${String(i + 1).padStart(2)}. ${c.name} - ${c.setName} (${c.set}), art by ${c.artist}`));
}
console.log(report.join('\n'));
