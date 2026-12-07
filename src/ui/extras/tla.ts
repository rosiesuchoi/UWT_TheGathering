// Avatar: The Last Airbender extras: a four-element opening when the visitor
// picks the theme, and, while it is on, a few elemental eggs and two hidden ones.
// Loaded only with the theme (src/ui/themes.ts). Styles, including the scroll
// look, are in src/styles/tla.css.
//
// The opening (about 4.8 s), in the club's order: fire (flames surge up from the
// bottom with embers), earth (the ground rumbles and rock pillars burst up), water
// (a great wave sweeps across with spray), air (wind spirals unwind and streaks race
// across). Then four glowing orbs, one for each element, spin together and merge
// into one light, which fills the screen as the page changes. Any click or key
// skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   embers   embers drift up from the bottom
//   pebbles  a tremor tosses pebbles up from the bottom edge
//   ripple   ripples spread on still water
//   gust     a gust of wind streaks across
//   orbs     the four orbs circle once in balance
//   caption  a four-color Magic joke
// Hidden: the Konami code bursts all four elements at once, and pressing the club
// mark in the nav three times shows the club's first night.
// Test switch: ?set=tla&egg=embers (or pebbles, ripple, gust, orbs, caption, burst, table).
//
// Avatar is Nickelodeon's and Paramount's property. Everything here is our own
// drawing of the elements as nature: no characters, emblems, marks, lettering in
// the show's style, logo or lines from its opening.
import { club } from '../../content';
import '../../styles/tla.css';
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

/** The four elements' colors: fire, earth, water, air. */
const ELEMENTS = ['#ff7a2a', '#8fd36a', '#5ec8ff', '#f4f8ff'];

// ---- Our own drawings ---------------------------------------------------------

/** A flame: an outer tongue and a brighter inner one. */
const FLAME = `<svg viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="tlaFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffcf5a"/><stop offset=".45" stop-color="#ff7a2a"/><stop offset="1" stop-color="#c0291a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="tlaFlameIn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#ffd35a" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M50 0 C58 34 92 56 88 104 C85 140 66 160 50 160 C34 160 15 140 12 104 C8 64 40 46 50 0Z" fill="url(#tlaFlame)"/>
  <path d="M50 58 C55 80 72 94 70 120 C68 142 58 160 50 160 C42 160 32 142 30 120 C28 96 46 84 50 58Z" fill="url(#tlaFlameIn)"/>
</svg>`;

/** A great wave with a curling crest and a line of foam. */
const WAVE = `<svg class="tla-wave" viewBox="0 0 2000 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="tlaWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ec8ff"/><stop offset=".5" stop-color="#1d6fb8"/><stop offset="1" stop-color="#0b2f5c"/></linearGradient></defs>
  <path d="M-1200 760 L0 720 C240 640 420 560 620 560 C820 560 880 400 1080 330 C1260 270 1400 330 1440 420 C1390 390 1320 400 1300 450 C1280 520 1480 620 2000 640 L3200 650 L3200 900 L-1200 900Z" fill="url(#tlaWater)"/>
  <path d="M620 560 C820 560 880 400 1080 330 C1260 270 1400 330 1440 420 C1390 390 1320 400 1300 450" fill="none" stroke="#e8f7ff" stroke-width="14" stroke-linecap="round" opacity=".85"/>
  <path d="M-1200 780 C300 730 600 760 900 740 C1200 720 1500 760 3200 740" fill="none" stroke="#bfe9ff" stroke-width="6" opacity=".4"/>
</svg>`;

/** An unwinding spiral of wind, as one path. */
function spiral(cx: number, cy: number, turns: number, r: number): string {
  let d = '';
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const rr = r * t;
    d += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d;
}

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

/** When each scene starts and how long it lasts, in seconds. */
const SCENES = { fire: 0.25, earth: 1.15, water: 2.05, air: 2.95, balance: 3.85 };
const LENGTH = 1;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const scene = (name: keyof typeof SCENES, word: string, inner: string): string =>
    `<div class="tla-scene tla-${name}" style="--s:${SCENES[name]}s;--l:${LENGTH}s">${inner}<b class="tla-word">${word}</b></div>`;

  const flames = Array.from({ length: 9 }, (_, i) => {
    const h = 34 + Math.sin(i * 1.7) * 10 + (i === 4 ? 18 : 0);
    return `<span class="tla-flame" style="--w:${rand(13, 18).toFixed(1)}vw;--h:${h.toFixed(0)}vh;--d:${(Math.abs(4 - i) * 0.05).toFixed(2)}s">${FLAME}</span>`;
  }).join('');
  const embers = Array.from({ length: 16 }, () => `<i style="--x:${rand(5, 95).toFixed(1)}vw;--sz:${rand(4, 8).toFixed(0)}px;--d:${rand(0.2, 0.7).toFixed(2)}s;--dx:${rand(-8, 8).toFixed(1)}vw"></i>`).join('');
  const rocks = Array.from({ length: 7 }, (_, i) => {
    const h = 30 + ((i * 37) % 30) + (i === 3 ? 14 : 0);
    return `<span class="tla-rock" style="--w:${rand(8, 12).toFixed(1)}vw;--h:${h}vh;--d:${(0.1 + Math.abs(3 - i) * 0.08).toFixed(2)}s"></span>`;
  }).join('');
  const dust = Array.from({ length: 5 }, (_, i) => `<i style="--x:${(8 + i * 18).toFixed(0)}vw;--d:${(0.2 + i * 0.05).toFixed(2)}s"></i>`).join('');
  const spray = Array.from({ length: 14 }, () => `<i style="--x:${rand(35, 80).toFixed(1)}vw;--y:${rand(28, 50).toFixed(1)}vh;--sz:${rand(6, 12).toFixed(0)}px;--d:${rand(0.35, 0.7).toFixed(2)}s;--dx:${rand(-6, 10).toFixed(1)}vw"></i>`).join('');
  const spirals = [
    [420, 380, 2.4, 170, 0],
    [1180, 300, 2.2, 140, 0.15],
    [820, 620, 2.6, 190, 0.3],
  ]
    .map(([x, y, turns, r, d]) => `<g><path pathLength="1" style="--d:${d}s" d="${spiral(x!, y!, turns!, r!)}"/></g>`)
    .join('');
  const streaks = Array.from({ length: 8 }, () => `<i style="--y:${rand(15, 85).toFixed(1)}vh;--w:${rand(20, 45).toFixed(0)}vw;--d:${rand(0.1, 0.55).toFixed(2)}s"></i>`).join('');
  const orbs = ELEMENTS.map((c, i) => `<i style="--c:${c};--a:${i * 90}deg"></i>`).join('');

  const root = div(
    'tla-intro',
    scene('fire', 'Fire', `<div class="tla-flames">${flames}</div><div class="tla-embers">${embers}</div>`) +
      scene('earth', 'Earth', `<div class="tla-rocks">${rocks}</div><div class="tla-dust">${dust}</div>`) +
      scene('water', 'Water', `${WAVE}<div class="tla-spray">${spray}</div>`) +
      scene('air', 'Air', `<svg class="tla-spirals" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${spirals}</svg><div class="tla-streaks">${streaks}</div>`) +
      `<div class="tla-balance" style="--s:${SCENES.balance}s"><div class="tla-orbit" style="--s:${SCENES.balance}s">${orbs}</div></div>` +
      `<div class="tla-flash" style="animation-delay:${SCENES.balance + 0.45}s"></div>`,
  );
  // Every piece inside a scene reads the scene's start from --s, so set it on each.
  root.querySelectorAll<HTMLElement>('.tla-scene').forEach((s) => {
    const start = s.style.getPropertyValue('--s');
    s.querySelectorAll<HTMLElement>('*').forEach((el) => el.style.setProperty('--s', start));
  });
  root.querySelectorAll<HTMLElement>('.tla-orbit i').forEach((el) => el.style.setProperty('--s', `${SCENES.balance}s`));
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.tla-flash')!;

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

  // The merged light fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'tla-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'tla-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'embers' | 'pebbles' | 'ripple' | 'gust' | 'orbs' | 'caption' | 'burst' | 'table';
const EGGS: Egg[] = ['embers', 'pebbles', 'ripple', 'gust', 'orbs', 'caption', 'burst', 'table'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`tla-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string): void {
  hold(4100);
  const node = layer('tla-cap', '', 4000);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function embers(): void {
  hold(4200);
  const rise = Array.from({ length: 18 }, () => `<i style="--x:${rand(2, 98).toFixed(1)}vw;--sz:${rand(4, 9).toFixed(0)}px;--d:${rand(0, 1.6).toFixed(2)}s;--t:${rand(2, 3).toFixed(2)}s;--dx:${rand(-8, 8).toFixed(1)}vw"></i>`).join('');
  layer('tla-embers-egg', rise, 4200);
}

function pebbles(): void {
  hold(2600);
  const toss = Array.from({ length: 14 }, () => `<i style="--x:${rand(5, 95).toFixed(1)}vw;--sz:${rand(10, 22).toFixed(0)}px;--d:${rand(0, 0.5).toFixed(2)}s;--dx:${rand(-10, 10).toFixed(1)}vw;--up:${rand(15, 40).toFixed(0)}vh"></i>`).join('');
  layer('tla-pebbles', toss, 2600);
}

function ripple(): void {
  hold(3200);
  const rings = [0, 0.4, 0.8].map((d) => `<i style="--d:${d}s"></i>`).join('');
  const node = layer('tla-ripple', rings, 3200);
  node.style.setProperty('--x', `${rand(20, 80).toFixed(0)}vw`);
  node.style.setProperty('--y', `${rand(35, 80).toFixed(0)}vh`);
}

function gust(): void {
  hold(2200);
  const lines = Array.from({ length: 12 }, () => `<i style="--y:${rand(10, 90).toFixed(1)}vh;--w:${rand(20, 45).toFixed(0)}vw;--d:${rand(0, 0.6).toFixed(2)}s"></i>`).join('');
  layer('tla-gust', lines, 2200);
}

function orbs(): void {
  hold(3200);
  const node = layer('tla-orbs', ELEMENTS.map((c, i) => `<i style="--c:${c};--a:${i * 90}deg"></i>`).join(''), 3100);
  node.style.setProperty('--x', `${rand(20, 80).toFixed(0)}vw`);
  node.style.setProperty('--y', `${rand(30, 70).toFixed(0)}vh`);
}

/** Magic jokes about the four elements and the five colors. About the game, not the club. */
const JOKES = [
  'Fire, earth, water, air. Or as we call it: a four-color deck.',
  'Red, green, blue and white walk into a pod. Black is late.',
  'Balance is the first thing every Commander deck forgets.',
  'Mana from four elements. Still missing one color.',
];

function burst(): void {
  hold(2200);
  const rays = Array.from({ length: 16 }, (_, i) => `<i style="--a:${i * 22.5}deg;--c:${ELEMENTS[i % 4]};--d:${((i % 4) * 0.08).toFixed(2)}s"></i>`).join('');
  layer('tla-burst', rays, 2200);
}

function table(): void {
  const night = club.nights[0];
  caption(night ? `Meet us at the table: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Meet us at the table.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'embers':
      return embers();
    case 'pebbles':
      return pebbles();
    case 'ripple':
      return ripple();
    case 'gust':
      return gust();
    case 'orbs':
      return orbs();
    case 'caption':
      return caption(pick(JOKES));
    case 'burst':
      return burst();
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
    const pool: Egg[] = ['embers', 'pebbles', 'ripple', 'gust', 'orbs', 'caption'];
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
      if (canPlay()) burst();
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
    document.querySelectorAll('.tla-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__tlaEgg('embers')).
if (import.meta.env.DEV) Object.assign(window, { __tlaEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
