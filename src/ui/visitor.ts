// The visitor's own name, for the 100/100 card, and their favorite commander.
//
// Both are kept in this browser (localStorage). Nobody else sees them unless
// the visitor also adds their card to the guest list (src/content/guestlist.ts).
// An officer adds a real member for everyone by editing members.json.
import { cleanCommander, type Commander } from '../content/commanders';

const KEY = 'mtguwt:visitor';
const COMMANDER_KEY = 'mtguwt:visitor-commander';
const MAX_LENGTH = 24;

/** What the visitor's card says until they sign it. */
export const VISITOR_PLACEHOLDER = 'Your name here';

type Listener = (name: string | null) => void;
const listeners = new Set<Listener>();

/** Trims, collapses spaces and caps the length. Empty becomes null. */
function clean(raw: string | null): string | null {
  const name = (raw ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_LENGTH).trim();
  return name === '' ? null : name;
}

function read(): string | null {
  try {
    return clean(localStorage.getItem(KEY));
  } catch {
    return null; // storage can be blocked; the card just stays unsigned
  }
}

let current: string | null = read();

function readCommander(): Commander | null {
  try {
    return cleanCommander(JSON.parse(localStorage.getItem(COMMANDER_KEY) ?? 'null'));
  } catch {
    return null;
  }
}

let commander: Commander | null = readCommander();

/** The visitor's favorite commander, or null. */
export function visitorCommander(): Commander | null {
  return commander;
}

/** Save the favorite commander (or null to clear it). Listeners hear about it like a name change. */
export function setVisitorCommander(c: Commander | null): void {
  commander = c;
  try {
    if (c) localStorage.setItem(COMMANDER_KEY, JSON.stringify(c));
    else localStorage.removeItem(COMMANDER_KEY);
  } catch {
    // Not saved; it still shows until the page is closed.
  }
  listeners.forEach((fn) => fn(current));
}

export function visitorName(): string | null {
  return current;
}

/** Sign the card, or pass null to clear it. Returns the name as stored. */
export function setVisitorName(raw: string | null): string | null {
  current = clean(raw);
  try {
    if (current) localStorage.setItem(KEY, current);
    else localStorage.removeItem(KEY);
  } catch {
    // Not saved. The name still shows until the page is closed.
  }
  listeners.forEach((fn) => fn(current));
  return current;
}

/** Called whenever the name changes, including from another tab. */
export function onVisitorName(fn: Listener): void {
  listeners.add(fn);
}

/** Keeps a card's name bar showing the visitor's name. */
export function bindVisitorCard(card: HTMLElement): void {
  const label = card.querySelector<HTMLElement>('.c-name > span');
  if (!label) return;
  const show: Listener = (name) => {
    label.textContent = name ?? VISITOR_PLACEHOLDER;
  };
  show(current);
  onVisitorName(show);
}

window.addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== COMMANDER_KEY) return;
  current = read();
  commander = readCommander();
  listeners.forEach((fn) => fn(current));
});
