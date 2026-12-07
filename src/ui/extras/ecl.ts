// Lorwyn Eclipsed extras: an eclipse opening when the visitor picks the theme,
// and, while it is on, a few meadow eggs and two hidden ones. Loaded only with
// the theme (src/ui/themes.ts). Styles, including the meadow look, are in
// src/styles/ecl.css.
//
// The opening (about 4.2 s): a bright meadow at midday under a blue sky. The
// moon slides over the sun; as it covers it the sky and the meadow turn to violet
// dusk and stars come out. The corona flares with a last bead of light at its
// rim, glowing lights rise from the grass, and the corona's flash fills the
// screen as the page changes. Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   wisp     a glowing light zips around on a curving path, with a trail
//   night    night falls for a moment, then it is day again
//   petals   petals drift down and sway
//   vines    vines creep in from an edge, leaf out, and pull back
//   shrooms  a ring of glowing mushrooms pops up along the bottom
//   caption  a Magic joke in a caption
// Hidden: the Konami code makes a full eclipse in the middle of the page, and
// pressing the club mark in the nav three times shows the club's first night.
// Test switch: ?set=ecl&egg=wisp (or night, petals, vines, shrooms, caption, eclipse, table).
//
// Everything is our own drawing and generic: no set symbol, card art, logo or
// named characters or peoples from the set.
import { club } from '../../content';
import '../../styles/ecl.css';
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

/** The meadow at the bottom of the sky: two rolling hills, blooms, a round tree and two mushrooms. */
const MEADOW = `<svg class="ecl-meadow" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path class="ecl-ground-2" d="M0 420 L0 250 C180 200 380 230 560 210 C760 190 960 240 1160 214 C1340 192 1480 220 1600 206 L1600 420Z"/>
  <path class="ecl-ground" d="M0 420 L0 310 C220 270 420 300 640 286 C860 272 1060 318 1280 300 C1420 290 1520 300 1600 296 L1600 420Z"/>
  <g class="ecl-ground">
    <path d="M1240 300 L1236 190 L1254 190 L1250 300Z"/>
    <circle cx="1245" cy="150" r="62"/><circle cx="1200" cy="176" r="40"/><circle cx="1292" cy="178" r="42"/>
    <path d="M250 300 L246 268 L258 268 L254 300Z"/><path d="M216 270 C216 240 288 240 288 270Z"/>
    <path d="M318 300 L316 284 L324 284 L322 300Z"/><path d="M300 286 C300 268 340 268 340 286Z"/>
  </g>
  <g class="ecl-bloom">
    <circle cx="120" cy="318" r="6"/><circle cx="420" cy="300" r="5"/><circle cx="560" cy="306" r="6"/><circle cx="760" cy="292" r="5"/>
    <circle cx="900" cy="300" r="6"/><circle cx="1060" cy="310" r="5"/><circle cx="1420" cy="302" r="6"/><circle cx="1520" cy="308" r="5"/>
  </g>
</svg>`;

/** A small sun-and-moon eclipse, used by the opening and the hidden full eclipse. */
const SKY = '<div class="ecl-sky"><div class="ecl-sun"></div><div class="ecl-corona"></div><div class="ecl-moon"></div><div class="ecl-diamond"></div></div>';

/** A mushroom with a spotted cap. */
const SHROOM = (cap: string): string => `<svg viewBox="0 0 40 44" aria-hidden="true">
  <path d="M16 44 L17 22 L23 22 L24 44Z" fill="#f4ecd8"/>
  <path d="M2 24 C2 6 38 6 38 24Z" fill="${cap}"/>
  <circle cx="12" cy="16" r="2.6" fill="#fff8f0"/><circle cx="24" cy="12" r="2.2" fill="#fff8f0"/><circle cx="30" cy="19" r="2" fill="#fff8f0"/>
</svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 7000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const lights = Array.from(
    { length: 16 },
    () => `<i style="--x:${rand(4, 96).toFixed(1)}vw;--y:${rand(4, 22).toFixed(1)}vh;--s:${rand(8, 16).toFixed(0)}px;--d:${rand(2.05, 2.9).toFixed(2)}s;--dx:${rand(-6, 6).toFixed(1)}vw"></i>`,
  ).join('');
  const root = div('ecl-intro', `<div class="ecl-day"></div><div class="ecl-dusk"></div><div class="ecl-stars"></div>${SKY}${MEADOW}<div class="ecl-lights">${lights}</div><div class="ecl-flash"></div>`);
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.ecl-flash')!;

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

  // The corona's flash fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'ecl-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'ecl-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'wisp' | 'night' | 'petals' | 'vines' | 'shrooms' | 'caption' | 'eclipse' | 'table';
const EGGS: Egg[] = ['wisp', 'night', 'petals', 'vines', 'shrooms', 'caption', 'eclipse', 'table'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`ecl-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string): void {
  hold(4100);
  const node = layer('ecl-cap', '', 4000);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

/** A light that zips along a random curve across the screen, with a fading trail. */
function wisp(): void {
  hold(3800);
  const w = window.innerWidth;
  const h = window.innerHeight;
  const fromLeft = Math.random() < 0.5;
  const x0 = fromLeft ? -40 : w + 40;
  const x3 = fromLeft ? w + 40 : -40;
  const y = (): number => rand(h * 0.15, h * 0.8);
  const path = `path("M${x0} ${y().toFixed(0)} C${(w * 0.3).toFixed(0)} ${y().toFixed(0)} ${(w * 0.6).toFixed(0)} ${y().toFixed(0)} ${x3} ${y().toFixed(0)}")`;
  const trail = Array.from({ length: 6 }, (_, i) => `<i style="--s:${16 - i * 2}px;--d:${(i * 0.06).toFixed(2)}s"></i>`).join('');
  const node = layer('ecl-wisp', trail, 3800);
  node.style.setProperty('--path', path);
}

function night(): void {
  hold(3600);
  layer('ecl-night', '', 3600);
  caption('Day becomes night.');
}

function petals(): void {
  hold(6000);
  const colors = ['#ffd6ea', '#f5cdea', '#fff3c4', '#e9b8e2'];
  const fall = Array.from(
    { length: 18 },
    () => `<i style="--x:${rand(0, 96).toFixed(1)}vw;--s:${rand(14, 24).toFixed(0)}px;--d:${rand(0, 1.8).toFixed(2)}s;--t:${rand(3.4, 5).toFixed(2)}s;--c:${pick(colors)}"></i>`,
  ).join('');
  layer('ecl-petals', fall, 6000);
}

/** Three wavy vines from the left edge, each with a few leaves. */
function vineSvg(): string {
  const parts: string[] = [];
  for (let k = 0; k < 3; k++) {
    const y0 = rand(80, 900);
    const d = `M-10 ${y0.toFixed(0)} C100 ${(y0 - 120).toFixed(0)} 160 ${(y0 + 80).toFixed(0)} 300 ${(y0 - 40).toFixed(0)}`;
    const delay = k * 0.3;
    parts.push(`<path pathLength="1" d="${d}" style="--d:${delay}s"/>`);
    for (let j = 1; j <= 4; j++) {
      const t = j / 5;
      const x = 300 * t;
      const yy = y0 - 40 * t + Math.sin(t * Math.PI * 2) * 60;
      parts.push(`<ellipse cx="${x.toFixed(0)}" cy="${yy.toFixed(0)}" rx="14" ry="7" transform="rotate(${j % 2 ? -30 : 30} ${x.toFixed(0)} ${yy.toFixed(0)})" style="--d:${(delay + 0.4 + t * 1.1).toFixed(2)}s"/>`);
    }
  }
  return `<svg viewBox="0 0 320 1000" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${parts.join('')}</svg>`;
}

function vines(): void {
  hold(4200);
  layer(`ecl-vines ${Math.random() < 0.5 ? 'left' : 'right'}`, vineSvg(), 4200);
}

function shrooms(): void {
  hold(4200);
  const caps = ['#c0392b', '#b88ad8', '#e9b8e2', '#d9773a', '#c0392b', '#b88ad8', '#e9b8e2'];
  const row = caps.map((c, i) => `<span style="--s:${rand(34, 56).toFixed(0)}px;--d:${(i * 0.09).toFixed(2)}s">${SHROOM(c)}</span>`).join('');
  layer('ecl-shrooms', row, 4200);
}

/** Magic jokes. About the game, not about the club. */
const JOKES = [
  'It counts as every creature type. Just in case.',
  'Somebody cast a fog. Combat is cancelled.',
  'Untap, upkeep, draw... wait, whose turn is it?',
  'The faeries flashed something in at end of turn.',
];

function eclipse(): void {
  hold(3600);
  layer('ecl-total', SKY, 3600);
}

function table(): void {
  const night0 = club.nights[0];
  caption(night0 ? `The table is set: ${night0.day}s, ${night0.time}, at ${night0.venue}.` : 'The table is set.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'wisp':
      return wisp();
    case 'night':
      return night();
    case 'petals':
      return petals();
    case 'vines':
      return vines();
    case 'shrooms':
      return shrooms();
    case 'caption':
      return caption(pick(JOKES));
    case 'eclipse':
      return eclipse();
    case 'table':
      return table();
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
    const pool: Egg[] = ['wisp', 'wisp', 'night', 'petals', 'vines', 'shrooms', 'caption'];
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
      if (canPlay()) eclipse();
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
      if (canPlay()) table();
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
    document.querySelectorAll('.ecl-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__eclEgg('wisp')).
if (import.meta.env.DEV) Object.assign(window, { __eclEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
