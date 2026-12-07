// Edge of Eternities extras: a black-hole opening when the visitor picks the theme,
// and, while it is on, a few deep-space eggs and two hidden ones. Loaded only with
// the theme (src/ui/themes.ts). Styles, including the starship look, are in
// src/styles/eoe.css.
//
// The opening (about 4.4 s): deep space with drifting stars and a nebula; a ringed
// planet drifts up from the bottom left; a black hole opens (a dark core, a bright
// photon ring, a spinning disk seen nearly edge on, a lensed arc over the top); the
// stars spiral into it, we fall in, and its light fills the screen as the page
// changes. Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   comet     a comet streaks across with its tail
//   probe     a probe drifts across, tumbling, its light blinking
//   planet    a ringed planet rises from a bottom corner, hangs, and sinks
//   scan      a scanner line sweeps the screen, then a joke readout
//   astro     our own astronaut floats across and waves
//   caption   a Magic joke on a HUD readout
// Hidden: the Konami code starts a meteor shower, and pressing the club mark in the
// nav three times shows the club's first night as a launch time.
// Test switch: ?set=eoe&egg=comet (or probe, planet, scan, astro, caption, shower, launch).
//
// Everything is our own drawing and generic space imagery: no set symbol, card art,
// logo, or named characters or places from the set. The astronaut's suit has no
// flag, patch or insignia.
import { club } from '../../content';
import '../../styles/eoe.css';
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

/** A ringed planet: the back of the ring, the planet, the front of the ring. */
const PLANET = '<div class="eoe-planet"><div class="eoe-ring back"></div><div class="eoe-orb"></div><div class="eoe-ring front"></div></div>';

/** A black hole: its disk behind, the core, the lensed arc, and the disk's near half in front. */
const HOLE = '<div class="eoe-hole"><div class="eoe-disk"><i></i></div><div class="eoe-core"></div><div class="eoe-lens"></div><div class="eoe-disk front"><i></i></div></div>';

/** A small probe: a foil body, two solar panels, a dish, a blinking light (220 x 120). */
const PROBE = `<svg viewBox="0 0 220 120" aria-hidden="true"><g stroke="#0b0d24" stroke-width="3" stroke-linejoin="round">
  <rect x="4" y="40" width="70" height="40" fill="#2b4f9a"/><path d="M27 40 V80 M51 40 V80 M4 60 H74" stroke="#7fb2ff" stroke-width="2"/>
  <rect x="146" y="40" width="70" height="40" fill="#2b4f9a"/><path d="M169 40 V80 M193 40 V80 M146 60 H216" stroke="#7fb2ff" stroke-width="2"/>
  <path d="M74 60 H90 M130 60 H146" stroke="#9aa3c4" stroke-width="4"/>
  <rect x="90" y="38" width="40" height="44" rx="3" fill="#d9a84a"/><path d="M96 46 L124 74 M124 46 L96 74" stroke="#b5832e" stroke-width="2"/>
  <path d="M110 38 V22" stroke="#9aa3c4" stroke-width="3"/><path d="M92 22 Q110 2 128 22Z" fill="#e8ecf6"/>
  <circle class="blink" cx="110" cy="92" r="5" fill="#ff5a5f" stroke="none"/>
</g></svg>`;

/** Our own astronaut in a plain white suit with a gold visor; no flag, patch or insignia (160 x 200). */
const ASTRO = `<svg viewBox="0 0 160 200" aria-hidden="true"><g stroke="#0b0d24" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <rect x="38" y="70" width="84" height="70" rx="16" fill="#c9cfe0"/>
  <path d="M54 140 L46 186 L66 188 L72 146 M106 140 L114 186 L94 188 L88 146" fill="#eef1f8"/>
  <rect x="48" y="78" width="64" height="66" rx="18" fill="#f4f6fb"/>
  <rect x="64" y="100" width="32" height="18" rx="4" fill="#9aa3c4"/><circle cx="72" cy="109" r="3" fill="#ff5a5f" stroke="none"/><circle cx="88" cy="109" r="3" fill="#8aeaff" stroke="none"/>
  <path d="M50 92 L22 120 L30 128" fill="none" stroke="#f4f6fb" stroke-width="16"/><path d="M50 92 L22 120 L30 128" fill="none"/>
  <g class="wave"><path d="M110 90 L134 60 L140 40" fill="none" stroke="#f4f6fb" stroke-width="16"/><path d="M110 90 L134 60 L140 40" fill="none"/><circle cx="140" cy="36" r="9" fill="#f4f6fb"/></g>
  <circle cx="80" cy="48" r="34" fill="#f4f6fb"/>
  <ellipse cx="80" cy="50" rx="24" ry="20" fill="#d9a84a"/>
  <path d="M66 42 Q72 34 82 34" fill="none" stroke="#fff6d8" stroke-width="4"/>
</g></svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 7500;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  // Stars around the hole that will spiral into it.
  const swirl = Array.from({ length: 120 }, () => {
    const a = Math.random() * Math.PI * 2;
    const r = rand(6, 70);
    return `<i style="--x:${(Math.cos(a) * r).toFixed(1)}vmax;--y:${(Math.sin(a) * r).toFixed(1)}vmax;--s:${rand(2, 4.5).toFixed(1)}px"></i>`;
  }).join('');
  const root = div(
    'eoe-intro',
    `<div class="eoe-nebula"></div><div class="eoe-starsA"></div><div class="eoe-starsB"></div>${PLANET}<div class="eoe-swirl">${swirl}</div>${HOLE}<div class="eoe-flash"></div>`,
  );
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.eoe-flash')!;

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

  // The light past the edge fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'eoe-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'eoe-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'comet' | 'probe' | 'planet' | 'scan' | 'astro' | 'caption' | 'shower' | 'launch';
const EGGS: Egg[] = ['comet', 'probe', 'planet', 'scan', 'astro', 'caption', 'shower', 'launch'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`eoe-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string, lasts = 4000): void {
  hold(lasts + 100);
  const node = layer('eoe-cap', '', lasts);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

/** One comet line across the screen, from one edge to the other, slanting down. */
function cometLine(): string {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const fromLeft = Math.random() < 0.5;
  const y0 = rand(-0.05, 0.45) * h;
  const y1 = y0 + rand(0.25, 0.6) * h;
  const x0 = fromLeft ? -60 : w + 60;
  const x1 = fromLeft ? w + 60 : -60;
  return `path("M${x0} ${y0.toFixed(0)} L${x1} ${y1.toFixed(0)}")`;
}

function comets(count: number, spread: number): void {
  const lasts = (spread + 1.8) * 1000;
  hold(lasts);
  const streaks = Array.from(
    { length: count },
    (_, i) => `<i style="--path:${cometLine().replace(/"/g, "'")};--l:${rand(140, 260).toFixed(0)}px;--t:${rand(1.1, 1.6).toFixed(2)}s;--d:${(i === 0 ? 0 : rand(0, spread)).toFixed(2)}s"></i>`,
  ).join('');
  layer('eoe-comets', streaks, lasts);
}

function probe(): void {
  hold(6100);
  const node = layer(`eoe-probe ${Math.random() < 0.5 ? 'l' : 'r'}`, PROBE, 6000);
  node.style.setProperty('--y', `${rand(14, 60).toFixed(0)}vh`);
}

function planet(): void {
  hold(5100);
  layer(`eoe-rise ${Math.random() < 0.5 ? 'l' : 'r'}`, PLANET, 5000);
}

/** Readouts after a scan. Magic jokes, not facts about the club. */
const READOUTS = [
  'Scan complete. Life total: 40. Commander damage: 0.',
  'Scan complete. One land in hand. Keeping it anyway.',
  'Scan complete. Counterspell detected. Proceed with caution.',
];

function scan(): void {
  hold(6200);
  layer('eoe-scan', '', 2100);
  window.setTimeout(() => {
    const node = layer('eoe-cap', '', 4000);
    node.textContent = pick(READOUTS);
  }, 2000);
}

function astro(): void {
  hold(7100);
  const node = layer(`eoe-astro ${Math.random() < 0.5 ? 'l' : 'r'}`, ASTRO, 7000);
  node.style.setProperty('--y', `${rand(20, 55).toFixed(0)}vh`);
}

/** Magic jokes in space. About the game, not about the club. */
const JOKES = [
  'Ramp so hard you reach orbit.',
  'Exile it. Somewhere past the edge of the map.',
  'Long-range scanners detect an instant at end of turn.',
  'Gravity check: draw a card.',
];

function launch(): void {
  const night = club.nights[0];
  caption(night ? `Next launch: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Next launch: soon.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'comet':
      return comets(1, 0);
    case 'probe':
      return probe();
    case 'planet':
      return planet();
    case 'scan':
      return scan();
    case 'astro':
      return astro();
    case 'caption':
      return caption(pick(JOKES));
    case 'shower':
      return comets(12, 2.2);
    case 'launch':
      return launch();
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
    const pool: Egg[] = ['comet', 'comet', 'probe', 'planet', 'scan', 'astro', 'astro', 'caption'];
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
      if (canPlay()) play('shower');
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
      if (canPlay()) launch();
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
    document.querySelectorAll('.eoe-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__eoeEgg('comet')).
if (import.meta.env.DEV) Object.assign(window, { __eoeEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
