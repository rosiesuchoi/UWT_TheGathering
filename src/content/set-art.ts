// Stand-in pictures from the visitor's favorite set. While a set is picked, the
// member cards without a photo wear popular commanders from that set instead of
// the general pool (src/content/art.ts). The lists are snapshots of Scryfall
// (src/content/set-art/<code>.json, made by `npm run set-art`), loaded one set at
// a time, only when that set is shown, so a visitor who never picks a set
// downloads none of them. The site never calls Scryfall itself.
//
// Crossover (Universes Beyond) sets are included by the club's decision on
// 2026-11-29. Their art shows other companies' characters, so the page credits
// every artist and says so in the footer (see CLAUDE.md).
import sets from './sets.json' with { type: 'json' };
import type { ArtRecord } from './index';

interface SetInfo {
  code: string;
  name: string;
  line: 'in-universe' | 'universes-beyond';
}

const files = import.meta.glob<ArtRecord[]>('./set-art/*.json', { import: 'default' });
const cache = new Map<string, ArtRecord[]>();
let active: { code: string; pool: ArtRecord[] } | null = null;

/** Load a set's commanders and make them the ones shown. Pass null to go back to the general pool. */
export async function loadSetArt(code: string | null): Promise<void> {
  const load = code ? files[`./set-art/${code}.json`] : undefined;
  if (!code || !load) {
    active = null;
    return;
  }
  let pool = cache.get(code);
  if (!pool) {
    pool = await load();
    cache.set(code, pool);
  }
  active = { code, pool };
}

/** The pool for the set shown right now, or null for the general one. */
export const activeSetPool = (): readonly ArtRecord[] | null => (active && active.pool.length > 0 ? active.pool : null);

/** The shown set's name and line, for the page's words. */
export function activeSet(): { code: string; name: string; line: SetInfo['line'] } | null {
  if (!active) return null;
  const info = (sets as SetInfo[]).find((s) => s.code === active!.code);
  return info ? { code: info.code, name: info.name, line: info.line } : null;
}
