// Secrets of Strixhaven extras: an owl-post opening when the visitor picks the
// theme, and, while it is on, a few school eggs and two hidden ones. Loaded only
// with the theme (src/ui/themes.ts). Styles, including the notebook look, are in
// src/styles/sos.css.
//
// The opening (about 4.3 s): a moonlit sky over a castle skyline. An owl flies
// past and an envelope drops in; its wax seal glows and cracks, the flap opens and
// the letter rises, inked with "Welcome, new student." and the club's name and
// nights. Five sparks, one in each pair of colors, swirl into the letter, its light
// fills the screen, and the page changes under it. Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   owl      an owl crosses the screen
//   ink      an ink blot spreads and dries
//   fractal  a fractal blooms from a bottom corner, branch by branch
//   paint    bright paint sweeps across in arcs
//   books    books flap across like birds
//   quiz     a pop quiz on an index card, a real Commander rules question, with
//            the answer a beat later
// Hidden: the Konami code sets off finals-week fireworks, and pressing the club
// mark in the nav three times shows "office hours" built from the first night.
// Test switch: ?set=sos&egg=owl (or ink, fractal, paint, books, quiz, finals, office).
//
// Everything is our own drawing and generic school imagery: no set symbol, card
// art, logo or typeface from the set.
import { club } from '../../content';
import '../../styles/sos.css';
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

/** The five pairs of colors the sparks and fireworks use. */
const PAIRS: Array<[string, string]> = [
  ['#fdf8ea', '#2a2f4f'], // ink and paper
  ['#4b8cff', '#ff5a3c'], // sea and fire
  ['#3fae5a', '#3b2140'], // swamp and shade
  ['#ff7a3c', '#f6e7bf'], // flame and sandstone
  ['#2fd59a', '#4b8cff'], // growth and number
];

// ---- Our own drawings ---------------------------------------------------------

/** An owl in flight, wings out, in a 140 x 90 box. The wings flap from (70, 44). */
const OWL = (letter = true): string => `<svg viewBox="0 0 140 90" aria-hidden="true">
  <g fill="#141a38" stroke="#c9d6ff" stroke-width="1.4" stroke-opacity=".5">
    <g class="sos-wing sos-wing-l"><path d="M68 42 C56 24 34 16 10 20 C6 21 4 25 8 27 C4 29 4 33 9 34 C5 36 6 40 11 41 C8 44 10 47 15 47 C30 50 46 52 60 52Z"/></g>
    <g class="sos-wing sos-wing-r"><path d="M72 42 C84 24 106 16 130 20 C134 21 136 25 132 27 C136 29 136 33 131 34 C135 36 134 40 129 41 C132 44 130 47 125 47 C110 50 94 52 80 52Z"/></g>
    <ellipse cx="70" cy="52" rx="15" ry="19"/>
    <path d="M58 22 C58 14 64 12 66 20 L74 20 C76 12 82 14 82 22 C84 30 80 38 70 40 C60 38 56 30 58 22Z"/>
  </g>
  <circle cx="65" cy="27" r="3.6" fill="#ffd681"/><circle cx="75" cy="27" r="3.6" fill="#ffd681"/>
  <path d="M70 30 L67.5 34 L72.5 34Z" fill="#d9a441"/>
  ${letter ? '<rect x="62" y="66" width="18" height="12" rx="1.5" fill="#f1e6cc" stroke="#141a38"/><path d="M62 66 L71 73 L80 66" fill="none" stroke="#141a38"/>' : ''}
</svg>`;

/** A castle skyline at the bottom of the sky: towers, pointed roofs, a few lit windows. */
const CASTLE = `<svg class="sos-castle" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 400 L0 300 C200 280 360 310 520 290 C700 268 900 300 1100 280 C1300 262 1460 290 1600 276 L1600 400Z" fill="#070a1e"/>
  <g fill="#0b0f2a">
    <rect x="560" y="170" width="480" height="140"/>
    <rect x="600" y="110" width="70" height="200"/><path d="M590 112 L635 30 L680 112Z"/>
    <rect x="770" y="70" width="80" height="240"/><path d="M758 72 L810 -20 L862 72Z"/>
    <rect x="940" y="120" width="64" height="190"/><path d="M930 122 L972 44 L1014 122Z"/>
    <rect x="480" y="210" width="90" height="100"/><path d="M470 212 L525 150 L580 212Z"/>
    <rect x="1030" y="200" width="100" height="110"/><path d="M1020 202 L1080 136 L1140 202Z"/>
  </g>
  <g fill="#ffd681">
    <rect x="624" y="150" width="10" height="16" rx="5"/><rect x="800" y="120" width="12" height="18" rx="6"/><rect x="964" y="160" width="10" height="16" rx="5"/>
    <rect x="700" y="230" width="10" height="14" rx="5"/><rect x="880" y="240" width="10" height="14" rx="5"/><rect x="510" y="250" width="9" height="13" rx="4"/>
    <rect x="1070" y="240" width="9" height="13" rx="4"/>
  </g>
</svg>`;

/** A flying book: two covers that flap around the spine at (50, 40). */
const BOOK = (cover: string): string => `<svg viewBox="0 0 100 70" aria-hidden="true">
  <g class="sos-cover sos-cover-l"><path d="M50 40 L8 26 L10 52 L50 62Z" fill="${cover}" stroke="#141a38" stroke-width="2"/><path d="M50 42 L14 30 L15 49 L50 58Z" fill="#fbf7ec"/></g>
  <g class="sos-cover sos-cover-r"><path d="M50 40 L92 26 L90 52 L50 62Z" fill="${cover}" stroke="#141a38" stroke-width="2"/><path d="M50 42 L86 30 L85 49 L50 58Z" fill="#fbf7ec"/></g>
</svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 7500;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const sparks = PAIRS.map(([a, b], k) => {
    const angle = (k / PAIRS.length) * Math.PI * 2 - Math.PI / 2;
    const x = `${Math.round(Math.cos(angle) * 42)}vw`;
    const y = `${Math.round(Math.sin(angle) * 36)}vh`;
    return `<i style="--a:${a};--b:${b};--k:${k};--x:${x};--y:${y}"></i>`;
  }).join('');
  const root = div(
    'sos-intro',
    `<div class="sos-sky"></div><div class="sos-moon"></div>${CASTLE}
     <div class="sos-owl">${OWL()}</div>
     <div class="sos-env">
       <div class="sos-env-back"></div>
       <div class="sos-paper"><p class="sos-p1">Welcome, new student.</p><p class="sos-p2"></p><p class="sos-p3"></p></div>
       <div class="sos-env-front"></div>
       <div class="sos-flap"></div>
       <div class="sos-seal"><i></i><i></i></div>
     </div>
     <div class="sos-sparks">${sparks}</div>
     <div class="sos-flash"></div>`,
  );
  // Words that officers can change go in as text, never as markup.
  root.querySelector('.sos-p2')!.textContent = club.name;
  const days = club.nights.map((n) => `${n.day}s`).join(' and ');
  root.querySelector('.sos-p3')!.textContent = [days, club.nights[0]?.time, club.city].filter(Boolean).join(' · ');
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.sos-flash')!;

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

  // The letter's light fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'sos-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'sos-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'owl' | 'ink' | 'fractal' | 'paint' | 'books' | 'quiz' | 'finals' | 'office';
const EGGS: Egg[] = ['owl', 'ink', 'fractal', 'paint', 'books', 'quiz', 'finals', 'office'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`sos-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function owl(): void {
  hold(3200);
  const node = layer('sos-owlpass', OWL(), 3200);
  node.style.setProperty('--y', `${rand(10, 30).toFixed(0)}vh`);
}

/** A blot: a lumpy round shape with a few splashes around it. */
function blot(): string {
  const lumps = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const r = rand(30, 44);
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  });
  const drops = Array.from({ length: 6 }, () => {
    const a = rand(0, Math.PI * 2);
    const d = rand(46, 58);
    return `<circle cx="${(50 + Math.cos(a) * d).toFixed(1)}" cy="${(50 + Math.sin(a) * d).toFixed(1)}" r="${rand(2, 5).toFixed(1)}"/>`;
  }).join('');
  return `<svg viewBox="-10 -10 120 120" aria-hidden="true"><g fill="#151a33"><polygon points="${lumps.join(' ')}" stroke="#151a33" stroke-width="9" stroke-linejoin="round"/>${drops}</g></svg>`;
}

function ink(): void {
  hold(3000);
  const node = layer('sos-ink', blot(), 3000);
  node.style.setProperty('--x', `${rand(15, 85).toFixed(0)}vw`);
  node.style.setProperty('--y', `${rand(30, 75).toFixed(0)}vh`);
  node.style.setProperty('--r', `${rand(0, 360).toFixed(0)}deg`);
}

/** A branching fractal tree: every branch splits in two, seven times. */
function tree(): string {
  const paths: string[] = [];
  const grow = (x: number, y: number, angle: number, length: number, depth: number): void => {
    if (depth === 0) return;
    const x2 = x + length * Math.cos(angle);
    const y2 = y - length * Math.sin(angle);
    paths.push(`<path pathLength="1" style="--k:${7 - depth}" stroke-width="${(depth * 0.9).toFixed(1)}" d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`);
    grow(x2, y2, angle + 0.44, length * 0.72, depth - 1);
    grow(x2, y2, angle - 0.44, length * 0.72, depth - 1);
  };
  grow(70, 300, Math.PI / 2.6, 84, 7);
  return `<svg viewBox="0 0 300 300" aria-hidden="true">${paths.join('')}</svg>`;
}

function fractal(): void {
  hold(3800);
  layer(`sos-fractal ${Math.random() < 0.5 ? 'left' : 'right'}`, tree(), 3800);
}

function paint(): void {
  hold(2800);
  const strokes = [
    ['#4b8cff', '#ff5a3c', 'M-10 70 C25 30 60 90 110 40', 0],
    ['#ff5a3c', '#ffd681', 'M-10 30 C30 60 70 10 110 55', 0.25],
    ['#2fd59a', '#4b8cff', 'M-10 85 C40 70 60 95 110 75', 0.45],
  ] as const;
  const defs = strokes.map(([a, b], i) => `<linearGradient id="sosPaint${i}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
  const paths = strokes
    .map(([, , d, delay], i) => `<path pathLength="1" d="${d}" stroke="url(#sosPaint${i})" stroke-width="${(5 - i).toFixed(0)}" vector-effect="non-scaling-stroke" style="--d:${delay}s;stroke-width:${26 - i * 6}px"/>`)
    .join('');
  layer('sos-paint', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>${defs}</defs>${paths}</svg>`, 2800);
}

function books(): void {
  hold(4800);
  const covers = ['#7a1e2c', '#23356b', '#2f6b3a', '#8a5a1c'];
  const flock = covers
    .map((c, i) => `<span style="--y:${rand(8, 60).toFixed(0)}vh;--s:${rand(56, 84).toFixed(0)}px;--t:${rand(3, 4).toFixed(2)}s;--d:${(i * 0.25).toFixed(2)}s">${BOOK(c)}</span>`)
    .join('');
  layer('sos-books', flock, 4800);
}

/** Commander rules everyone at the table should know. Facts about the game, not about the club. */
const QUIZ: Array<[string, string]> = [
  ['How many cards are in a Commander deck?', '100, commander included.'],
  ['What is your starting life total in Commander?', '40.'],
  ['How many copies of a card can a Commander deck run (basic lands aside)?', 'One.'],
  ['How much combat damage from a single commander knocks you out?', '21.'],
  ['Where does your commander start the game?', 'The command zone.'],
];

function quiz(): void {
  hold(5600);
  const [question, answer] = pick(QUIZ);
  const node = layer('sos-quiz', '<b>Pop quiz!</b><p></p><p class="sos-answer"></p>', 5600);
  node.querySelector('p')!.textContent = question;
  node.querySelector('.sos-answer')!.textContent = answer;
}

function caption(text: string): void {
  hold(4100);
  const node = layer('sos-cap', '', 4000);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function finals(): void {
  hold(3600);
  const bursts = PAIRS.map(([a, b], k) => {
    const rays = Array.from({ length: 12 }, (_, j) => `<i style="--r:${j * 30}deg;--a:${a};--b:${b};--d:${(k * 0.28).toFixed(2)}s"></i>`).join('');
    return `<span class="sos-burst" style="--x:${rand(14, 86).toFixed(0)}vw;--y:${rand(16, 60).toFixed(0)}vh">${rays}</span>`;
  }).join('');
  layer('sos-finals', bursts, 3600);
  caption('Finals week!');
}

function office(): void {
  const night = club.nights[0];
  caption(night ? `Office hours: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Office hours: see you at the table.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'owl':
      return owl();
    case 'ink':
      return ink();
    case 'fractal':
      return fractal();
    case 'paint':
      return paint();
    case 'books':
      return books();
    case 'quiz':
      return quiz();
    case 'finals':
      return finals();
    case 'office':
      return office();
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
    const pool: Egg[] = ['owl', 'ink', 'fractal', 'paint', 'books', 'quiz', 'quiz'];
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
      if (canPlay()) finals();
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
      if (canPlay()) office();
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
    document.querySelectorAll('.sos-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__sosEgg('quiz')).
if (import.meta.env.DEV) Object.assign(window, { __sosEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
