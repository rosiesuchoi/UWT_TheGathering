// Innistrad Remastered extras: a moonrise opening when the visitor picks the theme,
// and, while it is on, a few gothic-horror eggs and two hidden ones. Loaded only with
// the theme (src/ui/themes.ts). Styles, including the gothic look, are in
// src/styles/inr.css.
//
// The opening (about 4.2 s, then the fade): a dark hill with our own old manor on it,
// one window lit; a full moon rises behind thin clouds and fog drifts in; our wolf
// on a crag in front of the moon lifts its head and howls; a swarm of bats bursts out
// of the bell tower and flies at us; the moon swells until its pale light fills the
// screen and the page changes under it. Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   bats      a flock of bats flits across the screen
//   moon      a full moon rises at an edge and our wolf howls in front of it
//   ghost     a small sheet ghost floats up from the bottom and fades
//   candles   three candles rise at the bottom, flicker, and blow out into smoke
//   fog       a bank of fog rolls along the bottom of the screen
//   flip      a card on screen transforms: it flips over under a pale glow and back
//   caption   a Magic joke on a gothic plaque
// Hidden: the Konami code makes night fall (the page darkens under a moon and bats),
// and pressing the club mark in the nav three times lights the candles (the next night).
// Test switch: ?set=inr&egg=bats (or moon, ghost, candles, fog, flip, caption, night,
// candlelit).
//
// Everything is our own drawing and generic gothic imagery: a full moon, fog, bats,
// an old manor with a bell tower, candles, a sheet ghost and our own wolf. No set
// symbol, card art, logo or typeface, and no named characters, places or factions
// from the set.
import { club } from '../../content';
import '../../styles/inr.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';

const html = document.documentElement;

const rand = (min: number, max: number): number => min + Math.random() * (max - min);
const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]!;

const div = (className: string, markup = ''): HTMLDivElement => {
  const node = document.createElement('div');
  node.className = className;
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = markup;
  return node;
};

// ---- Our own drawings ---------------------------------------------------------

/** A bat seen from below, wings out (60 x 30); the wings are groups so they can flap. */
const BAT = `<svg viewBox="0 0 60 30" aria-hidden="true"><g fill="#120a10">
  <g class="bw l"><path d="M28 12 C22 4 12 2 2 8 C8 9 10 12 9 16 C13 13 17 15 17 19 C20 16 24 17 26 19Z"/></g>
  <g class="bw r"><path d="M32 12 C38 4 48 2 58 8 C52 9 50 12 51 16 C47 13 43 15 43 19 C40 16 36 17 34 19Z"/></g>
  <path d="M30 8 L27 4 L28 10 C26 14 27 20 30 24 C33 20 34 14 32 10 L33 4Z"/>
</g></svg>`;

/** A hill with our old manor: a steep roof, a bell tower with a spire, chimneys and windows (800 x 400). */
const MANOR = `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 400 V300 C120 270 240 250 360 246 C480 242 620 262 800 296 V400Z" fill="#0b0710"/>
  <g fill="#120b16">
    <path d="M330 252 V176 L382 130 L434 176 V252Z"/>
    <path d="M434 252 V196 L470 166 L506 196 V252Z"/>
    <path d="M300 252 V150 H322 V252Z M300 150 L311 70 L322 150Z"/>
    <path d="M396 140 V112 H406 V148Z M478 172 V150 H486 V178Z"/>
    <path d="M309 96 h4 v-10 h-4z" />
  </g>
  <g class="win" fill="#ffcf7a"><rect x="372" y="196" width="10" height="18" rx="5"/></g>
  <g fill="#1d1222"><rect x="350" y="196" width="10" height="18" rx="5"/><rect x="404" y="196" width="10" height="18" rx="5"/><rect x="462" y="206" width="9" height="16" rx="4.5"/><rect x="306" y="168" width="10" height="16" rx="5"/></g>
</svg>`;

/** Our wolf sitting on a crag, facing right (200 x 220): a long snout, a ruff, a bushy
 * tail. The head is a group so it can lift to howl. */
const WOLF = `<svg viewBox="0 0 200 220" aria-hidden="true"><g fill="#0d0810">
  <path d="M6 220 L30 180 L66 168 L140 166 L174 178 L198 220Z"/>
  <path d="M64 172 C44 176 24 174 10 160 C22 162 38 158 50 150 C56 156 60 164 64 172Z"/>
  <path d="M60 176 C52 150 60 124 78 108 C88 98 98 92 108 90 L122 92 C132 104 136 120 134 138 L140 172 L130 174 L126 148 L120 174 L104 176 C96 170 84 168 74 172Z"/>
  <path d="M100 94 L94 116 L104 108 L106 124 L114 110 L120 122 L122 100Z"/>
  <g class="head"><path d="M100 98 C96 84 100 70 110 62 L108 40 L118 54 L124 42 L127 58 C136 60 148 64 160 66 L168 72 C162 78 150 80 138 80 C132 88 122 96 110 100Z"/>
  <path d="M150 78 L156 84 L160 78Z"/></g>
</g></svg>`;

/** A small sheet ghost with two eyes (80 x 100). */
const GHOST = `<svg viewBox="0 0 80 100" aria-hidden="true">
  <path d="M10 96 V40 C10 18 24 4 40 4 C56 4 70 18 70 40 V96 L60 86 L50 96 L40 86 L30 96 L20 86Z" fill="rgba(244,238,246,.88)" stroke="rgba(180,160,200,.8)" stroke-width="2"/>
  <ellipse cx="30" cy="40" rx="5" ry="8" fill="#1e0f17"/><ellipse cx="50" cy="40" rx="5" ry="8" fill="#1e0f17"/>
</svg>`;

/** A candle with a flame (30 x 110). */
const CANDLE = `<svg viewBox="0 0 30 110" aria-hidden="true">
  <g class="flame"><path d="M15 2 C22 14 22 22 15 28 C8 22 8 14 15 2Z" fill="#ffcf7a"/><path d="M15 12 C18 18 18 22 15 25 C12 22 12 18 15 12Z" fill="#fff6dd"/></g>
  <path d="M15 28 V34" stroke="#2a1a14" stroke-width="2"/>
  <path d="M5 34 H25 V108 H5Z M5 34 C8 42 11 42 12 50 C13 42 18 40 20 34Z" fill="#efe4d2" stroke="#b8a68c" stroke-width="1.5"/>
</svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

/** Bats spread over the screen as they fly at us; seeded so every run is the same. */
function swarm(count: number, seed: number): string {
  let s = seed;
  const next = (): number => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: count }, (_, i) => {
    const angle = next() * Math.PI * 2;
    const reach = 40 + next() * 60;
    return `<i style="--dx:${(Math.cos(angle) * reach).toFixed(1)}vw;--dy:${(Math.sin(angle) * reach * 0.7).toFixed(1)}vh;--d:${(i * 0.035).toFixed(3)}s">${BAT}</i>`;
  }).join('');
}

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = div(
    'inr-intro',
    `<div class="inr-sky"></div><div class="inr-moon"></div><div class="inr-clouds"></div>` +
      `<div class="inr-manor">${MANOR}</div><div class="inr-wolf">${WOLF}</div>` +
      `<div class="inr-mist"></div><div class="inr-swarm">${swarm(22, 7)}</div><div class="inr-flash"></div>`,
  );
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.inr-flash')!;

  const timers: number[] = [];
  let revealed = false;
  let ended = false;
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const doReveal = (): void => {
    if (revealed) return;
    revealed = true;
    reveal();
  };
  const end = (): void => {
    if (ended) return;
    ended = true;
    timers.forEach((t) => window.clearTimeout(t));
    document.removeEventListener('keydown', skip);
    doReveal();
    root.remove();
    introActive = false;
    finish();
  };
  function skip(): void {
    if (ended) return;
    timers.forEach((t) => window.clearTimeout(t));
    timers.length = 0;
    doReveal();
    root.classList.add('is-out');
    timers.push(window.setTimeout(end, 650));
  }

  // The moonlight fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'inr-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'inr-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'bats' | 'moon' | 'ghost' | 'candles' | 'fog' | 'flip' | 'caption' | 'night' | 'candlelit';
const EGGS: Egg[] = ['bats', 'moon', 'ghost', 'candles', 'fog', 'flip', 'caption', 'night', 'candlelit'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`inr-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string, lasts = 4200): void {
  hold(lasts + 100);
  const node = layer('inr-cap', '', lasts);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

function bats(count = 9, lasts = 4200): void {
  hold(lasts + 100);
  const flock = Array.from({ length: count }, (_, i) => {
    const y = rand(8, 62).toFixed(0);
    const d = (i * 0.12 + rand(0, 0.2)).toFixed(2);
    const t = rand(2.2, 3.2).toFixed(2);
    const s = rand(0.6, 1.2).toFixed(2);
    return `<i style="--y:${y}vh;--d:${d}s;--t:${t}s;--s:${s}">${BAT}</i>`;
  }).join('');
  layer(`inr-bats ${Math.random() < 0.5 ? 'l' : 'r'}`, flock, lasts);
}

function moon(): void {
  hold(5200);
  layer(`inr-moonrise ${Math.random() < 0.5 ? 'l' : 'r'}`, `<div class="orb"></div><div class="inr-wolf">${WOLF}</div>`, 5100);
}

function ghost(): void {
  hold(4700);
  const node = layer('inr-ghost', GHOST, 4600);
  node.style.setProperty('--x', `${rand(10, 82).toFixed(0)}vw`);
}

function candles(): void {
  hold(5300);
  layer(`inr-candles ${Math.random() < 0.5 ? 'l' : 'r'}`, [0, 1, 2].map((i) => `<i style="--i:${i}">${CANDLE}<b></b></i>`).join(''), 5200);
}

function fog(): void {
  hold(6100);
  layer('inr-fog', '<i></i><i></i><i></i>', 6000);
}

function flip(): void {
  const cards = visibleCards();
  if (cards.length === 0) return bats();
  hold(2300);
  const card = pick(cards);
  card.classList.add('inr-flipped');
  window.setTimeout(() => card.classList.remove('inr-flipped'), 2200);
}

/** Magic jokes with a gothic touch. About the game, not about the club. */
const JOKES = [
  'Transform: your commander had a long night.',
  'Flashback: cast it again from the graveyard. Very spooky.',
  'Your graveyard is not a pile. It is a resource.',
  'The full moon rises. Someone at the table transforms.',
  'Never trust a commander who only comes out at night.',
];

function candlelit(): void {
  const night = club.nights[0];
  caption(night ? `The candles are lit: ${night.day}s, ${night.time}, at ${night.venue}.` : 'The candles are lit. Soon.');
}

function night(): void {
  hold(5600);
  layer('inr-night', '<div class="orb"></div>', 5500);
  window.setTimeout(() => bats(14, 4200), 600);
}

function play(egg: Egg): void {
  switch (egg) {
    case 'bats':
      return bats();
    case 'moon':
      return moon();
    case 'ghost':
      return ghost();
    case 'candles':
      return candles();
    case 'fog':
      return fog();
    case 'flip':
      return flip();
    case 'caption':
      return caption(pick(JOKES));
    case 'night':
      return night();
    case 'candlelit':
      return candlelit();
  }
}

function canPlay(): boolean {
  return (
    document.visibilityState === 'visible' &&
    !introActive &&
    !busy &&
    !html.classList.contains('cutscene') &&
    !document.querySelector('.adm-bar') // not while an officer is editing
  );
}

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];

function startEggs(): () => void {
  let timer = 0;
  let stopped = false;
  let last: Egg | null = null;

  const schedule = (ms: number): void => {
    timer = window.setTimeout(tick, ms);
  };
  const tick = (): void => {
    if (stopped) return;
    if (!canPlay()) return schedule(EGG_RETRY_MS);
    const pool: Egg[] = ['bats', 'bats', 'moon', 'ghost', 'candles', 'fog', 'flip', 'flip', 'caption'];
    last = pick(pool.filter((e) => e !== last));
    play(last);
    schedule(EGG_EVERY_MS);
  };

  // Hidden ways in.
  let typed: string[] = [];
  const onKey = (e: KeyboardEvent): void => {
    typed = [...typed, e.key.toLowerCase()].slice(-KONAMI.length);
    if (typed.length === KONAMI.length && typed.every((k, i) => k === KONAMI[i])) {
      typed = [];
      if (canPlay()) play('night');
    }
  };
  let presses = 0;
  let reset = 0;
  const onBrand = (): void => {
    presses += 1;
    window.clearTimeout(reset);
    reset = window.setTimeout(() => (presses = 0), 1500);
    if (presses >= 3) {
      presses = 0;
      if (canPlay()) candlelit();
    }
  };
  const brand = document.querySelector('.nav .brand');
  document.addEventListener('keydown', onKey);
  brand?.addEventListener('click', onBrand);

  const wanted = new URLSearchParams(window.location.search).get('egg');
  if (wanted && (EGGS as string[]).includes(wanted)) timer = window.setTimeout(() => play(wanted as Egg), 1500);
  else schedule(EGG_EVERY_MS);

  return () => {
    stopped = true;
    window.clearTimeout(timer);
    window.clearTimeout(reset);
    document.removeEventListener('keydown', onKey);
    brand?.removeEventListener('click', onBrand);
    document.querySelectorAll('.inr-egg').forEach((node) => node.remove());
    document.querySelectorAll('.inr-flipped').forEach((node) => node.classList.remove('inr-flipped'));
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__inrEgg('bats')).
if (import.meta.env.DEV) Object.assign(window, { __inrEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
