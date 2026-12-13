// Tarkir: Dragonstorm extras: a storm opening when the visitor picks the theme,
// and, while it is on, a few dragon-and-storm eggs and two hidden ones. Loaded
// only with the theme (src/ui/themes.ts). Styles, including the storm-steppe look,
// are in src/styles/tdm.css.
//
// The opening (about 4.3 s, then the fade): a grass steppe under a dusk sky with
// mountains; storm clouds gather and twist into a vortex; lightning flashes in it;
// a dragon of our own bursts out of the vortex and flies straight at us until its
// shadow fills the screen; a flash of lightning, and the page changes under it.
// Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   shadow    a dragon's shadow sweeps across the whole screen
//   strike    lightning strikes a card on screen, which glows
//   gust      a gust of wind carries streaks and leaves across
//   storm     dark clouds roll in from the top, a flash, and they roll back
//   banners   five plain banners in the club's five colors rise and flutter
//   dragon    a dragon flies across the sky, wings beating
//   caption   a Magic joke on a banner
// Hidden: the Konami code calls a dragonstorm (a vortex and three dragons), and
// pressing the club mark in the nav three times shows when the storm gathers next.
// Test switch: ?set=tdm&egg=shadow (or strike, gust, storm, banners, dragon,
// caption, dragonstorm, gather).
//
// Everything is our own drawing and generic imagery: a steppe, mountains, storm
// clouds, lightning, wind, plain banners and our own dragon. No set symbol, card
// art, logo or typeface, no clan names or clan marks, and no named dragons or
// characters from the set.
import { club } from '../../content';
import '../../styles/tdm.css';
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

/**
 * Our own dragon, seen from below as it flies overhead (400 x 330): a horned head
 * with swept-back brow horns, a long neck, a scaled belly, clawed legs tucked in,
 * bat wings with finger bones, and a tail with a spade tip. The wings are groups so
 * they can beat. Colors come from --dk (body), --rim (edge light) and --eye.
 */
const DRAGON = `<svg viewBox="0 0 400 330" aria-hidden="true"><g stroke="var(--rim)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <g class="wing l"><path d="M184 128 C150 80 90 50 6 68 C34 84 40 102 36 118 C58 110 72 120 74 138 C96 128 114 140 112 158 C134 152 150 162 150 176 L184 172Z" fill="var(--dk)"/>
    <path d="M184 130 L36 118 M184 134 L74 138 M184 142 L112 158 M184 130 L6 68" fill="none" stroke-width="2" opacity=".55"/></g>
  <g class="wing r"><path d="M216 128 C250 80 310 50 394 68 C366 84 360 102 364 118 C342 110 328 120 326 138 C304 128 286 140 288 158 C266 152 250 162 250 176 L216 172Z" fill="var(--dk)"/>
    <path d="M216 130 L364 118 M216 134 L326 138 M216 142 L288 158 M216 130 L394 68" fill="none" stroke-width="2" opacity=".55"/></g>
  <path d="M190 228 C192 256 178 276 188 298 L200 314 L212 298 C222 276 208 256 210 228Z" fill="var(--dk)"/>
  <path d="M200 328 L184 308 L200 296 L216 308Z" fill="var(--dk)"/>
  <path d="M184 136 C172 142 166 150 162 162 L170 160 L168 168 L176 160 L180 166 L186 150Z M216 136 C228 142 234 150 238 162 L230 160 L232 168 L224 160 L220 166 L214 150Z" fill="var(--dk)"/>
  <path d="M188 214 C176 222 172 230 170 242 L178 238 L178 246 L186 238 L190 244 L192 228Z M212 214 C224 222 228 230 230 242 L222 238 L222 246 L214 238 L210 244 L208 228Z" fill="var(--dk)"/>
  <path d="M182 126 C168 156 170 204 188 230 L212 230 C230 204 232 156 218 126Z" fill="var(--dk)"/>
  <path d="M186 148 Q200 154 214 148 M184 168 Q200 175 216 168 M185 188 Q200 195 215 188 M189 208 Q200 214 211 208" fill="none" stroke-width="2" opacity=".5"/>
  <path d="M190 80 C188 98 186 112 184 128 L216 128 C214 112 212 98 210 80Z" fill="var(--dk)"/>
  <path d="M186 82 C182 64 184 46 192 34 L200 14 L208 34 C216 46 218 64 214 82Z" fill="var(--dk)"/>
  <path d="M190 44 C176 40 168 28 164 12 M210 44 C224 40 232 28 236 12" fill="none" stroke-width="4"/>
  <circle cx="194" cy="40" r="2.6" fill="var(--eye)" stroke="none"/><circle cx="206" cy="40" r="2.6" fill="var(--eye)" stroke="none"/>
</g></svg>`;

/** A storm vortex: five curved cloud arms around a bright eye (200 x 200, centered). */
const VORTEX = `<svg viewBox="-100 -100 200 200" aria-hidden="true"><g fill="none" stroke-linecap="round">${[0, 72, 144, 216, 288]
  .map(
    (a) =>
      `<path transform="rotate(${a})" d="M4 0 C 26 -8, 52 8, 58 36 C 62 60, 46 82, 18 94" stroke="rgba(160,178,216,.30)" stroke-width="16"/>` +
      `<path transform="rotate(${a + 36})" d="M4 0 C 20 -4, 36 8, 40 26 C 42 40, 34 52, 18 58" stroke="rgba(200,212,240,.26)" stroke-width="7"/>`,
  )
  .join('')}</g></svg>`;

/** Far and near mountain ranges (1600 x 400, stretched across the bottom of the opening). */
const MOUNTAINS = `<svg viewBox="0 0 1600 400" preserveAspectRatio="none" aria-hidden="true">
  <path class="far" d="M0 260 L120 170 L210 220 L330 120 L450 210 L560 150 L690 230 L800 110 L930 200 L1040 140 L1170 220 L1290 130 L1420 210 L1520 160 L1600 200 V400 H0Z"/>
  <path class="near" d="M0 320 L140 250 L260 300 L400 230 L520 290 L660 240 L780 300 L930 220 L1060 290 L1200 250 L1330 300 L1460 240 L1600 290 V400 H0Z"/>
</svg>`;

/** A jagged lightning bolt (60 x 300), stretched to its length. */
const BOLT = `<svg viewBox="0 0 60 300" preserveAspectRatio="none" aria-hidden="true"><path d="M34 0 L18 96 L36 100 L12 196 L30 200 L4 300 L44 182 L26 178 L50 90 L32 86 L46 0Z" fill="#fffbe6" stroke="#bfe6ff" stroke-width="3" stroke-linejoin="round"/></svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = div(
    'tdm-intro',
    `<div class="tdm-sky"></div><div class="tdm-dark"></div><div class="tdm-clouds a"></div><div class="tdm-clouds b"></div>` +
      `<div class="tdm-vortex">${VORTEX}<i></i></div>` +
      `<div class="tdm-bolt b1">${BOLT}</div><div class="tdm-bolt b2">${BOLT}</div><div class="tdm-glare"></div>` +
      `<div class="tdm-hills">${MOUNTAINS}</div><div class="tdm-grass"></div>` +
      `<div class="tdm-rider">${DRAGON}</div><div class="tdm-flash"></div>`,
  );
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.tdm-flash')!;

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

  // The lightning fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'tdm-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'tdm-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'shadow' | 'strike' | 'gust' | 'storm' | 'banners' | 'dragon' | 'caption' | 'dragonstorm' | 'gather';
const EGGS: Egg[] = ['shadow', 'strike', 'gust', 'storm', 'banners', 'dragon', 'caption', 'dragonstorm', 'gather'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`tdm-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function caption(text: string, lasts = 4200): void {
  hold(lasts + 100);
  const node = layer('tdm-cap', '', lasts);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

function shadow(): void {
  hold(2700);
  layer(`tdm-shadow ${Math.random() < 0.5 ? 'l' : 'r'}`, DRAGON, 2600);
}

function strike(): void {
  hold(1900);
  const cards = visibleCards();
  const card = cards.length > 0 ? pick(cards) : null;
  const r = card?.getBoundingClientRect();
  const x = r ? r.left + r.width * rand(0.3, 0.7) : rand(0.2, 0.8) * window.innerWidth;
  const y = r ? r.top + r.height * 0.2 : window.innerHeight * 0.55;
  const node = layer('tdm-strike', BOLT, 1800);
  node.style.setProperty('--x', `${x.toFixed(0)}px`);
  node.style.setProperty('--h', `${y.toFixed(0)}px`);
  if (card) {
    card.classList.add('tdm-struck');
    window.setTimeout(() => card.classList.remove('tdm-struck'), 1600);
  }
}

function gust(): void {
  hold(3300);
  const fromLeft = Math.random() < 0.5;
  const bits = Array.from({ length: 22 }, (_, i) => {
    const leaf = i % 3 === 0;
    return `<i class="${leaf ? 'leaf' : ''}" style="--y:${rand(8, 92).toFixed(0)}vh;--d:${rand(0, 0.9).toFixed(2)}s;--t:${rand(1.1, 1.9).toFixed(2)}s;--l:${rand(80, 260).toFixed(0)}px"></i>`;
  }).join('');
  layer(`tdm-gust ${fromLeft ? 'l' : 'r'}`, bits, 3200);
}

function storm(): void {
  hold(5300);
  const rain = Array.from({ length: 40 }, () => `<i style="--x:${rand(0, 100).toFixed(1)}vw;--d:${rand(0, 1.2).toFixed(2)}s"></i>`).join('');
  layer('tdm-storm', `<div class="cloud"></div><div class="rain">${rain}</div><div class="glare"></div>`, 5200);
}

function banners(): void {
  hold(5300);
  const colors = ['chalk', 'tide', 'dusk', 'ember', 'grove'];
  layer('tdm-banners', colors.map((c, i) => `<i style="--c:var(--${c});--i:${i}"><b></b></i>`).join(''), 5200);
}

function dragon(): void {
  hold(6100);
  const node = layer(`tdm-fly ${Math.random() < 0.5 ? 'l' : 'r'}`, DRAGON, 6000);
  node.style.setProperty('--y', `${rand(8, 34).toFixed(0)}vh`);
}

/** Magic jokes about dragons and storms. About the game, not about the club. */
const JOKES = [
  'A dragon enters the battlefield. Everyone checks their removal.',
  'Storm count: four. Nobody is counting but you.',
  'Flying. Good luck blocking that.',
  'Five colors at one table. It is going to be a long game.',
  'The storm is coming. So is your opponent\'s board wipe.',
];

function gather(): void {
  const night = club.nights[0];
  caption(night ? `The storm gathers: ${night.day}s, ${night.time}, at ${night.venue}.` : 'The storm gathers soon.');
}

function dragonstorm(): void {
  hold(6200);
  layer('tdm-swirl', `${VORTEX}<i></i>`, 6000);
  ['a', 'b', 'c'].forEach((k, i) =>
    window.setTimeout(() => {
      const node = layer(`tdm-burst ${k}`, DRAGON, 3600);
      node.style.setProperty('--i', String(i));
    }, 900 + i * 500),
  );
}

function play(egg: Egg): void {
  switch (egg) {
    case 'shadow':
      return shadow();
    case 'strike':
      return strike();
    case 'gust':
      return gust();
    case 'storm':
      return storm();
    case 'banners':
      return banners();
    case 'dragon':
      return dragon();
    case 'caption':
      return caption(pick(JOKES));
    case 'dragonstorm':
      return dragonstorm();
    case 'gather':
      return gather();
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
    const pool: Egg[] = ['shadow', 'shadow', 'strike', 'gust', 'storm', 'banners', 'dragon', 'dragon', 'caption'];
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
      if (canPlay()) play('dragonstorm');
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
      if (canPlay()) gather();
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
    document.querySelectorAll('.tdm-egg').forEach((node) => node.remove());
    document.querySelectorAll('.tdm-struck').forEach((node) => node.classList.remove('tdm-struck'));
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__tdmEgg('strike')).
if (import.meta.env.DEV) Object.assign(window, { __tdmEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
