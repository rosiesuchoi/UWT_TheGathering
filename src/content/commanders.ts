// Every card that can be a commander, for the "favorite commander" box on the
// join form. A snapshot of Scryfall made by `npm run commanders`
// (scripts/fetch-commanders.mjs); the site never calls Scryfall, visitors'
// browsers only load the pictures. The name list loads when someone starts
// typing; the art for one first letter loads when a name is picked.
import type { CardColor } from './index';

/** A favorite commander as a card shows it. `art` is missing for crossover cards. */
export interface Commander {
  name: string;
  colors: CardColor[];
  art?: string;
  artist?: string;
}

const LETTERS: Record<string, CardColor> = { W: 'chalk', U: 'tide', B: 'dusk', R: 'ember', G: 'grove' };

/** Only Scryfall art crops are ever shown, whatever a stored record says. */
export const ART_CROP = /^https:\/\/cards\.scryfall\.io\/art_crop\/front\/[0-9a-f]\/[0-9a-f]\/[0-9a-f-]{36}\.jpg(\?[0-9]+)?$/;

let names: Promise<Array<[string, string]>> | null = null;

/** All commander names with their color letters, loaded once. */
export function commanderNames(): Promise<Array<[string, string]>> {
  names ??= import('./commanders/names.json').then((m) => m.default as Array<[string, string]>);
  return names;
}

const artFiles = import.meta.glob<Record<string, [string, string]>>('./commanders/art-*.json', { import: 'default' });

function bucket(name: string): string {
  const c = name.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toLowerCase();
  return c >= 'a' && c <= 'z' ? c : '_';
}

const fold = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

/** Find a commander by name, ignoring case and accents. Null if it is not one. */
export async function findCommander(typed: string): Promise<Commander | null> {
  const want = fold(typed);
  if (!want) return null;
  const hit = (await commanderNames()).find(([n]) => fold(n) === want);
  if (!hit) return null;
  const [name, letters] = hit;
  const found: Commander = { name, colors: [...letters].map((l) => LETTERS[l]!).filter(Boolean) };
  const load = artFiles[`./commanders/art-${bucket(name)}.json`];
  const art = load ? (await load())[name] : undefined;
  if (art && ART_CROP.test(art[0])) {
    found.art = art[0];
    found.artist = art[1];
  }
  return found;
}

/** A commander record read back from storage or the guest list, kept only if it is well formed. */
export function cleanCommander(raw: unknown): Commander | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.name !== 'string' || !r.name.trim() || r.name.length > 80) return null;
  const colors = Array.isArray(r.colors) ? r.colors.filter((c): c is CardColor => typeof c === 'string' && Object.values(LETTERS).includes(c as CardColor)) : [];
  const out: Commander = { name: r.name, colors };
  if (typeof r.art === 'string' && ART_CROP.test(r.art)) {
    out.art = r.art;
    out.artist = typeof r.artist === 'string' ? r.artist.slice(0, 80) : '';
  }
  return out;
}
