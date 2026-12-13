// The binder's guest list, kept in Supabase (see supabase/README.md and
// supabase/guest-list.sql). Visitors can add their card; it waits until an
// officer approves it, then shows in every visitor's binder.
//
// The page holds only the project's publishable key, which the database rules
// limit to reading approved cards, adding a card that starts unapproved, and
// taking off or asking about one's own card with the private code this browser
// made. Officers sign in (src/admin/guestpanel.ts) to approve and remove.
//
// Until club.json has a `guestList` the feature is off and the site behaves as
// before: a visitor's card stays in their own browser.
import { cleanCommander, type Commander } from './commanders';
import { club, members } from './index';

export interface Guest {
  id: string;
  name: string;
  commander: Commander | null;
  approved: boolean;
  created: string;
}

/** What this browser remembers about the card it added. */
export interface MyEntry {
  id: string;
  secret: string;
  name: string;
  commander: string | null;
}

export type MyStatus = 'none' | 'waiting' | 'approved' | 'gone' | 'unknown';

const URL_OK = /^https:\/\/[a-z0-9-]{6,40}\.supabase\.co$/;
const KEY_OK = /^[A-Za-z0-9._-]{20,400}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MINE_KEY = 'mtguwt:guest';
export const COLUMNS = 'id,name,commander,colors,art_url,artist,approved,created_at';

/** The project's address and publishable key, if both look right. Never anything else. */
export function guestConfig(): { url: string; key: string } | null {
  const g = club.guestList;
  if (!g || !URL_OK.test(g.url) || !KEY_OK.test(g.key)) return null;
  return { url: g.url, key: g.key };
}

export const guestListOn = (): boolean => guestConfig() !== null;

/** Read one row from the database, keeping it only if every field is well formed. */
export function rowToGuest(raw: unknown): Guest | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== 'string' || !UUID.test(r.id)) return null;
  if (typeof r.name !== 'string') return null;
  const name = r.name.replace(/\s+/g, ' ').trim().slice(0, 24);
  if (!name) return null;
  const commander =
    typeof r.commander === 'string' && r.commander.trim()
      ? cleanCommander({ name: r.commander, colors: r.colors, art: r.art_url, artist: r.artist })
      : null;
  return { id: r.id, name, commander, approved: r.approved === true, created: typeof r.created_at === 'string' ? r.created_at : '' };
}

export class GuestListError extends Error {}

/** A request to the project with the publishable key (and an officer's session, if given). */
export async function guestFetch(path: string, init: RequestInit = {}, session?: string): Promise<Response> {
  const cfg = guestConfig();
  if (!cfg) throw new GuestListError('The guest list is not set up.');
  const headers = new Headers(init.headers);
  headers.set('apikey', cfg.key);
  headers.set('Accept', 'application/json');
  if (session) headers.set('Authorization', `Bearer ${session}`);
  if (init.body) headers.set('Content-Type', 'application/json');
  let res: Response;
  try {
    res = await fetch(`${cfg.url}${path}`, { ...init, headers, credentials: 'omit', referrerPolicy: 'no-referrer' });
  } catch {
    throw new GuestListError('The guest list could not be reached. Check the connection and try again.');
  }
  if (!res.ok) {
    let message = '';
    try {
      const body = (await res.json()) as { message?: string; msg?: string; error_description?: string };
      message = body.message ?? body.msg ?? body.error_description ?? '';
    } catch {
      // no readable body
    }
    if (message.includes('busy')) throw new GuestListError('The guest list is busy right now. Try again in a while.');
    throw new GuestListError(message ? `The guest list said: ${message.slice(0, 160)}` : `The guest list answered ${res.status}.`);
  }
  return res;
}

// ---- Approved cards, for every visitor's binder ----------------------------

let approved: Guest[] = [];
const listeners = new Set<() => void>();

export const approvedGuests = (): readonly Guest[] => approved;

let loaded = false;
/** True once the approved cards have been asked for (whether or not the list answered). */
export const guestsLoaded = (): boolean => loaded;

/** Everyone in the binder for every visitor: the members plus the approved cards. */
export const playersAtTable = (): number => members.length + approved.length;
export function onGuests(fn: () => void): void {
  listeners.add(fn);
}
const announce = (): void => listeners.forEach((fn) => fn());

/** Load the approved cards. Quietly leaves the binder as it is if the list cannot be reached. */
export async function loadGuests(): Promise<void> {
  if (!guestListOn()) return;
  try {
    const res = await guestFetch(`/rest/v1/binder_cards?select=${COLUMNS}&approved=eq.true&order=created_at.asc&limit=500`);
    const rows = (await res.json()) as unknown[];
    approved = rows.map(rowToGuest).filter((g): g is Guest => g !== null);
  } catch {
    approved = [];
  }
  loaded = true;
  announce();
}

// ---- This browser's own card ------------------------------------------------

export function myEntry(): MyEntry | null {
  try {
    const raw = JSON.parse(localStorage.getItem(MINE_KEY) ?? 'null') as Partial<MyEntry> | null;
    if (!raw || typeof raw.id !== 'string' || !UUID.test(raw.id) || typeof raw.secret !== 'string' || !UUID.test(raw.secret)) return null;
    return { id: raw.id, secret: raw.secret, name: String(raw.name ?? ''), commander: typeof raw.commander === 'string' ? raw.commander : null };
  } catch {
    return null;
  }
}

function keepMine(entry: MyEntry | null): void {
  try {
    if (entry) localStorage.setItem(MINE_KEY, JSON.stringify(entry));
    else localStorage.removeItem(MINE_KEY);
  } catch {
    // Not kept: the card is still added, but this browser cannot take it off later.
  }
}

/** Add this visitor's card. It waits for an officer. Replaces a card this browser added before. */
export async function addMyCard(name: string, commander: Commander | null): Promise<void> {
  const old = myEntry();
  if (old) await withdrawMyCard();
  const entry: MyEntry = { id: crypto.randomUUID(), secret: crypto.randomUUID(), name, commander: commander?.name ?? null };
  await guestFetch('/rest/v1/binder_cards', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({
      id: entry.id,
      secret: entry.secret,
      name,
      commander: commander?.name ?? null,
      colors: commander?.colors ?? [],
      art_url: commander?.art ?? null,
      artist: commander?.art ? (commander.artist ?? '') : null,
    }),
  });
  keepMine(entry);
  myStatus = 'waiting';
  announce();
}

/** Take this visitor's card off the guest list (approved or not). */
export async function withdrawMyCard(): Promise<void> {
  const mine = myEntry();
  if (!mine) return;
  await guestFetch('/rest/v1/rpc/withdraw_card', { method: 'POST', body: JSON.stringify({ card_id: mine.id, card_secret: mine.secret }) });
  keepMine(null);
  myStatus = 'none';
  approved = approved.filter((g) => g.id !== mine.id);
  announce();
}

let myStatus: MyStatus = 'none';
export const myCardStatus = (): MyStatus => myStatus;

/** Ask the list what happened to this browser's card. */
export async function checkMyCard(): Promise<MyStatus> {
  const mine = myEntry();
  if (!mine || !guestListOn()) {
    myStatus = 'none';
    return myStatus;
  }
  try {
    const res = await guestFetch('/rest/v1/rpc/card_status', { method: 'POST', body: JSON.stringify({ card_id: mine.id, card_secret: mine.secret }) });
    const answer = (await res.json()) as unknown;
    myStatus = answer === 'approved' || answer === 'waiting' || answer === 'gone' ? answer : 'unknown';
    // An officer removed it: forget it, so the form offers to add it again.
    if (myStatus === 'gone') keepMine(null);
  } catch {
    myStatus = 'unknown';
  }
  announce();
  return myStatus;
}
