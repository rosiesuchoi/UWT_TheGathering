// Aetherdrift extras: a race-start opening when the visitor picks the theme, and,
// while it is on, a few racing eggs and two hidden ones. Loaded only with the theme
// (src/ui/themes.ts). Styles, including the race-track look, are in
// src/styles/dft.css.
//
// The opening (about 4.3 s, then the fade): a race track at night; five start
// lights come on red one by one, then all go out ("GO!"); our hover racer launches
// down the track, the lane lines rush past, speed lines burst out, and a checkered
// wipe sweeps across as the page changes under a flash. Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   racer     our hover racer zooms across the screen with a glowing trail
//   flag      a checkered flag waves in a corner
//   lights    a small start-light countdown at the top, then "GO!"
//   boost     a card on screen gets a speed boost: it lunges, speed lines behind it
//   skid      skid marks streak across the bottom, with a puff of dust
//   caption   a Magic joke on a race plate
// Hidden: the Konami code is a photo finish (three racers and a checkered wipe), and
// pressing the club mark in the nav three times shows the starting grid (the next night).
// Test switch: ?set=dft&egg=racer (or flag, lights, boost, skid, caption, finish, grid).
//
// Everything is our own drawing and generic racing imagery: a track, lane lines,
// start lights, a checkered flag, skid marks, and our own hover racer with no
// number, name or logo. No set symbol, card art, logo or typeface, and no named
// racers, teams, places or characters from the set.
import { club } from '../../content';
import '../../styles/dft.css';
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

/** Our hover racer from behind: a low wedge, a rear wing, a canopy, an orange stripe, two glowing thrusters (300 x 160). */
const RACER_BACK = `<svg viewBox="0 0 300 160" aria-hidden="true"><g stroke="#061419" stroke-width="3" stroke-linejoin="round">
  <ellipse class="hover" cx="150" cy="148" rx="112" ry="8" fill="rgba(90,235,245,.55)" stroke="none"/>
  <path d="M70 60 V40 M230 60 V40" stroke-width="6"/><path d="M36 30 H264 V46 H36Z" fill="#0b4f5c"/>
  <path d="M20 110 L60 60 L240 60 L280 110 L270 132 L30 132Z" fill="#0e3640"/>
  <path d="M108 60 Q150 22 192 60Z" fill="#8fe6ee" fill-opacity=".85"/>
  <path d="M136 60 H164 L172 132 H128Z" fill="#ff9f2e"/>
  <g class="jet"><circle cx="92" cy="112" r="18" fill="#ffd166"/><circle cx="92" cy="112" r="8" fill="#fff"/><circle cx="208" cy="112" r="18" fill="#ffd166"/><circle cx="208" cy="112" r="8" fill="#fff"/></g>
</g></svg>`;

/** Our hover racer from the side, heading right: a long wedge, a canopy, a tail fin, a stripe, a thruster (320 x 110). */
const RACER_SIDE = `<svg viewBox="0 0 320 110" aria-hidden="true"><g stroke="#061419" stroke-width="3" stroke-linejoin="round">
  <ellipse cx="164" cy="100" rx="130" ry="6" fill="rgba(90,235,245,.55)" stroke="none"/>
  <path d="M22 66 L8 26 L50 56Z" fill="#0b4f5c"/>
  <path d="M14 72 C44 52 94 40 172 38 L250 40 C286 44 308 56 314 70 L300 84 L30 86Z" fill="#0e3640"/>
  <path d="M150 40 C170 16 212 16 234 40Z" fill="#8fe6ee" fill-opacity=".85"/>
  <path d="M40 66 H296" stroke="#ff9f2e" stroke-width="7"/>
  <circle class="jet" cx="14" cy="74" r="11" fill="#ffd166"/>
</g></svg>`;

/** A checkered flag on a pole (140 x 160); the cloth is a group so it can wave. */
const FLAG = `<svg viewBox="0 0 140 160" aria-hidden="true">
  <path d="M10 4 V158" stroke="#2a2a2a" stroke-width="6" stroke-linecap="round"/>
  <g class="cloth"><rect x="13" y="8" width="120" height="80" fill="#fff" stroke="#111" stroke-width="3"/>
  ${Array.from({ length: 6 * 4 }, (_, i) => {
    const c = i % 6;
    const r = Math.floor(i / 6);
    return (c + r) % 2 === 0 ? `<rect x="${13 + c * 20}" y="${8 + r * 20}" width="20" height="20" fill="#111"/>` : '';
  }).join('')}</g>
</svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const lights = Array.from({ length: 5 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  const root = div(
    'dft-intro',
    `<div class="dft-sky"></div><div class="dft-road"><div class="dft-lanes"></div></div>` +
      `<div class="dft-gantry">${lights}</div><div class="dft-go">GO!</div>` +
      `<div class="dft-car">${RACER_BACK}</div><div class="dft-speed"></div><div class="dft-wipe"></div><div class="dft-flash"></div>`,
  );
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.dft-flash')!;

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

  // The flash fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'dft-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'dft-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'racer' | 'flag' | 'lights' | 'boost' | 'skid' | 'caption' | 'finish' | 'grid';
const EGGS: Egg[] = ['racer', 'flag', 'lights', 'boost', 'skid', 'caption', 'finish', 'grid'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`dft-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string, lasts = 4200): void {
  hold(lasts + 100);
  const node = layer('dft-cap', '', lasts);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

function racer(y = rand(14, 70), delay = 0, lasts = 2600): HTMLElement {
  const node = layer(`dft-zoom ${Math.random() < 0.5 ? 'l' : 'r'}`, `<div class="car">${RACER_SIDE}</div>`, lasts + delay * 1000);
  node.style.setProperty('--y', `${y.toFixed(0)}vh`);
  node.style.setProperty('--d', `${delay.toFixed(2)}s`);
  return node;
}

function flag(): void {
  hold(4600);
  layer(`dft-flag ${Math.random() < 0.5 ? 'l' : 'r'}`, FLAG, 4500);
}

function lights(): void {
  hold(4100);
  layer('dft-tree', `<div class="bar">${Array.from({ length: 5 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><b>GO!</b>`, 4000);
}

function boost(): void {
  const cards = visibleCards();
  if (cards.length === 0) {
    hold(2700);
    racer();
    return;
  }
  hold(2100);
  const card = pick(cards);
  const r = card.getBoundingClientRect();
  const node = layer('dft-lines', '', 2000);
  node.style.setProperty('--x', `${(r.left + r.width * 0.55).toFixed(0)}px`); // the streaks trail from the card's middle
  node.style.setProperty('--y', `${(r.top + r.height * 0.15).toFixed(0)}px`);
  node.style.setProperty('--h', `${(r.height * 0.7).toFixed(0)}px`);
  card.classList.add('dft-boosted');
  window.setTimeout(() => card.classList.remove('dft-boosted'), 1900);
}

function skid(): void {
  hold(4100);
  layer(`dft-skid ${Math.random() < 0.5 ? 'l' : 'r'}`, '<i></i><i></i><b></b>', 4000);
}

/** Magic jokes about racing. About the game, not about the club. */
const JOKES = [
  'Haste: the fastest way to the table.',
  'Crew 2: tap two creatures and floor it.',
  'Pit stop: shuffle your library.',
  'Lap 1 of 40. Life total, that is.',
  'Your opponent is mana screwed. Overtake on the left.',
];

function grid(): void {
  const night = club.nights[0];
  caption(night ? `Starting grid: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Starting grid: soon.');
}

function finish(): void {
  hold(3600);
  [24, 44, 64].forEach((y, i) => racer(y, i * 0.12, 2400));
  window.setTimeout(() => layer('dft-final', '<span>Photo finish!</span>', 2200), 900);
}

function play(egg: Egg): void {
  switch (egg) {
    case 'racer':
      hold(2700);
      racer();
      return;
    case 'flag':
      return flag();
    case 'lights':
      return lights();
    case 'boost':
      return boost();
    case 'skid':
      return skid();
    case 'caption':
      return caption(pick(JOKES));
    case 'finish':
      return finish();
    case 'grid':
      return grid();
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
    const pool: Egg[] = ['racer', 'racer', 'flag', 'lights', 'boost', 'boost', 'skid', 'caption'];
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
      if (canPlay()) play('finish');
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
      if (canPlay()) grid();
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
    document.querySelectorAll('.dft-egg').forEach((node) => node.remove());
    document.querySelectorAll('.dft-boosted').forEach((node) => node.classList.remove('dft-boosted'));
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__dftEgg('racer')).
if (import.meta.env.DEV) Object.assign(window, { __dftEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
