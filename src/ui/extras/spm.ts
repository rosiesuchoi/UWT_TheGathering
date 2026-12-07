// Marvel's Spider-Man extras: a rooftop-dive opening when the visitor picks the
// theme, and, while it is on, a few city eggs and two hidden ones. Loaded only
// with the theme (src/ui/themes.ts). Styles, including the night-city look, are in
// src/styles/spm.css.
//
// The opening (about 5.5 s), following design/spm-opening-shot-list.md, in the
// first person so no one is ever drawn, and with no words on screen: you run
// across a skyscraper's roof at night (footfall bob, tar seams streaming under
// you, rooftop units sweeping past, the parapet closing in), leap off the edge and
// hang for a beat over the skyline; then the camera cuts to third person, high
// and behind our own falling figure (a club member, not any hero), and follows it
// down a canyon of real 3D buildings that rush up past it while the camera circles
// so the towers show their depth; a line snaps down and yanks the figure up, and we
// cut back to the first-person swing up and out over the rooftops. A flash fills the screen as the page
// changes. Any click or key skips it. The camera language is generic film
// technique; no shot or character is copied.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   spider   a small spider drops on its thread, bobs and climbs back
//   corner   a web is spun in a corner, spokes first, then the spiral
//   news     a newspaper spins in with a joke Magic headline
//   camera   a photographer's flash from a corner (a single flash)
//   skyline  a skyline rises along the bottom and its windows light up
// Hidden: the Konami code spins webs in all four corners, and pressing the club
// mark in the nav three times spins in a newspaper about the club's first night.
// Test switch: ?set=spm&egg=spider (or corner, news, camera, skyline, webs, paper).
//
// The set is Marvel's and Sony's. Everything here is our own drawing and generic
// city imagery: no hero, mask, suit, emblem, logo, lettering in the comics' style,
// or names of characters or newspapers from the comics.
import { club } from '../../content';
import '../../styles/spm.css';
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

/** A small garden spider, seen from above. */
const SPIDER = `<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#1a1d2b" stroke-width="2" stroke-linecap="round" fill="none">
  <path d="M16 18 L6 10 L2 14 M16 21 L4 20 L1 24 M16 24 L6 30 L3 36 M17 26 L10 36 L8 40"/>
  <path d="M24 18 L34 10 L38 14 M24 21 L36 20 L39 24 M24 24 L34 30 L37 36 M23 26 L30 36 L32 40"/></g>
  <ellipse cx="20" cy="25" rx="6.5" ry="8" fill="#1a1d2b"/><circle cx="20" cy="15" r="4.2" fill="#1a1d2b"/>
  <circle cx="18.4" cy="14" r="1" fill="#ff9a9e"/><circle cx="21.6" cy="14" r="1" fill="#ff9a9e"/></svg>`;

/** A web in a corner, as threads drawn one after another. */
function cornerWeb(): string {
  const paths: string[] = [];
  const spokes = [0, 18, 36, 54, 72, 90];
  spokes.forEach((deg, i) => {
    const a = (deg * Math.PI) / 180;
    paths.push(`<path pathLength="1" style="--d:${(i * 0.08).toFixed(2)}s" d="M0 0 L${(Math.cos(a) * 300).toFixed(0)} ${(Math.sin(a) * 300).toFixed(0)}"/>`);
  });
  for (let k = 1; k <= 6; k++) {
    const r = k * 44;
    let d = '';
    spokes.forEach((deg, i) => {
      const a = (deg * Math.PI) / 180;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) d += `M${x.toFixed(0)} ${y.toFixed(0)}`;
      else {
        const m = ((deg - 9) * Math.PI) / 180;
        d += ` Q${(Math.cos(m) * r * 0.88).toFixed(0)} ${(Math.sin(m) * r * 0.88).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)}`;
      }
    });
    paths.push(`<path pathLength="1" style="--d:${(0.5 + k * 0.14).toFixed(2)}s" d="${d}"/>`);
  }
  return `<svg viewBox="0 0 300 300" aria-hidden="true">${paths.join('')}</svg>`;
}

/**
 * A canyon of real 3D buildings, as CSS boxes: two rows down either side of a
 * street that runs away from the camera, each tower with a lit front, a shaded side
 * facing the street and a roof, and the street glowing far below. The same city
 * every time (the sizes come from a fixed pattern, not chance).
 */
function city3d(): string {
  const parts: string[] = [];
  const depths = [-1500, -1180, -860, -540, -220, 100];
  for (const side of [-1, 1]) {
    depths.forEach((z, i) => {
      const w = 170 + ((i * 53 + (side > 0 ? 29 : 0)) % 90);
      const d = 230 + ((i * 37 + (side > 0 ? 11 : 0)) % 80);
      const street = 150 + ((i * 41) % 40);
      const x = side < 0 ? -(street + w) : street;
      const roof = (i * 97 + (side > 0 ? 140 : 0)) % 320;
      const h = 3400 - roof;
      const inner =
        side < 0
          ? `<i class="spm-f side" style="width:${d}px;height:${h}px;transform:translateX(${w}px) rotateY(-90deg)"></i>`
          : `<i class="spm-f side" style="width:${d}px;height:${h}px;transform:rotateY(-90deg)"></i>`;
      parts.push(
        `<div class="spm-b" style="transform:translate3d(${x}px,${roof}px,${z}px)">` +
          `<i class="spm-f" style="width:${w}px;height:${h}px;transform:translateZ(${d}px)"></i>` +
          inner +
          `<i class="spm-f top" style="width:${w}px;height:${d}px;transform:rotateX(90deg)"></i>` +
          '</div>',
      );
    });
  }
  parts.push('<i class="spm-ground" style="transform:translate3d(0,3400px,-1700px) rotateX(90deg)"></i>');
  return parts.join('');
}

/** Our own falling figure, seen from above and behind: a club member in a purple jacket with a gold W. Not any hero. */
const FALLER = `<svg viewBox="0 0 120 130" aria-hidden="true">
  <g fill="#1a1d2b">
    <path d="M44 58 L10 40 L6 48 L40 70Z"/><path d="M76 58 L110 40 L114 48 L80 70Z"/>
    <path d="M48 92 L30 122 L38 126 L58 98Z"/><path d="M72 92 L90 122 L82 126 L62 98Z"/>
  </g>
  <path d="M40 50 C40 40 80 40 80 50 L82 96 C70 102 50 102 38 96Z" fill="#4b2e83"/>
  <path d="M46 52 L48 58 L60 58 L72 58 L74 52" fill="none" stroke="#2e1a55" stroke-width="2"/>
  <path d="M50 66 L54 82 L60 72 L66 82 L70 66" fill="none" stroke="#c9a23f" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="60" cy="38" r="11" fill="#2a2030"/>
</svg>`;

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

/** A city skyline with lit windows, in a 1000 x 340 box. */
function skylineSvg(): string {
  const blocks = [
    [0, 90, 200], [96, 70, 260], [172, 110, 180], [288, 60, 300], [354, 100, 220], [460, 80, 280],
    [546, 120, 190], [672, 70, 310], [748, 100, 230], [854, 90, 270], [950, 50, 200],
  ];
  let shapes = '';
  for (const [x, w, h] of blocks) {
    shapes += `<rect x="${x}" y="${340 - h!}" width="${w}" height="${h}" fill="#0d1433"/>`;
    for (let wy = 340 - h! + 14; wy < 330; wy += 26) {
      for (let wx = x! + 10; wx < x! + w! - 10; wx += 18) {
        if ((wx * 3 + wy * 7) % 4 === 0) shapes += `<rect class="win" x="${wx}" y="${wy}" width="8" height="12"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${shapes}</svg>`;
}

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  // Glints of glass drifting past in the slow-motion middle of the fall.
  const glints = Array.from(
    { length: 10 },
    () => `<i style="--x:${(15 + Math.random() * 70).toFixed(1)}%;--y:${(30 + Math.random() * 50).toFixed(1)}%;--s:${(6 + Math.random() * 10).toFixed(0)}px;--d:${(2.1 + Math.random() * 0.8).toFixed(2)}s;--dx:${(Math.random() * 16 - 8).toFixed(1)}vw"></i>`,
  ).join('');
  const root = div(
    'spm-intro',
    `<div class="spm-horizon spm-start"><div class="spm-bobber">${skylineSvg()}
       <div class="spm-roof"><div class="spm-floor"></div><div class="spm-parapet"></div><div class="spm-unit l"></div><div class="spm-unit r"></div></div>
       <div class="spm-speed"></div></div></div>
     <div class="spm-fall"><div class="spm-3d"><div class="spm-world">${city3d()}</div></div>
       <div class="spm-glints">${glints}</div><div class="spm-tether"></div><div class="spm-faller">${FALLER}</div><div class="spm-dots"></div></div>
     <div class="spm-line"></div>
     <div class="spm-horizon spm-end">${skylineSvg()}</div>
     <div class="spm-whoosh"></div>
     <div class="spm-flash"></div>`,
  );
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.spm-flash')!;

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

  // The last flash fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'spm-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'spm-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'spider' | 'corner' | 'news' | 'camera' | 'skyline' | 'webs' | 'paper';
const EGGS: Egg[] = ['spider', 'corner', 'news', 'camera', 'skyline', 'webs', 'paper'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`spm-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function spider(): void {
  hold(4300);
  const node = layer('spm-spider', SPIDER, 4300);
  node.style.setProperty('--x', `${rand(8, 92).toFixed(0)}vw`);
  node.style.setProperty('--y', `${rand(22, 55).toFixed(0)}vh`);
}

function corner(where?: string): void {
  hold(4300);
  layer(`spm-corner ${where ?? pick(['tl', 'tr', 'bl', 'br'])}`, cornerWeb(), 4300);
}

/** Joke headlines about the game. Not about the club, and no real newspaper's name. */
const HEADLINES = [
  'Local player draws seven, keeps all seven',
  'Commander deck found with 99 cards. Owner baffled',
  'Board wipe hits downtown. Nobody saw it coming',
  'Mulligan crisis deepens',
  'Player passes turn, forgets to draw',
];

function news(headline?: string): void {
  hold(4100);
  const node = layer('spm-news', '<b>EXTRA!</b><p></p>', 4000);
  node.querySelector('p')!.textContent = headline ?? pick(HEADLINES); // text, never markup
}

function camera(): void {
  hold(900);
  const node = layer('spm-camera', '', 800);
  node.style.setProperty('--x', pick(['8%', '92%']));
  node.style.setProperty('--y', pick(['12%', '88%']));
}

function skyline(): void {
  hold(4500);
  const blocks = [
    [0, 90, 200], [96, 70, 260], [172, 110, 180], [288, 60, 300], [354, 100, 220], [460, 80, 280],
    [546, 120, 190], [672, 70, 310], [748, 100, 230], [854, 90, 270], [950, 50, 200],
  ];
  let wins = '';
  let shapes = '';
  let n = 0;
  for (const [x, w, h] of blocks) {
    shapes += `<rect x="${x}" y="${340 - h!}" width="${w}" height="${h}" fill="#0d1433"/>`;
    for (let wy = 340 - h! + 14; wy < 330; wy += 26) {
      for (let wx = x! + 10; wx < x! + w! - 10; wx += 18) {
        if ((wx * 3 + wy * 7) % 4 === 0) wins += `<rect class="win" x="${wx}" y="${wy}" width="8" height="12" style="--d:${(0.8 + (n++ % 40) * 0.05).toFixed(2)}s"/>`;
      }
    }
  }
  layer('spm-skyline', `<svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${shapes}${wins}</svg>`, 4500);
}

function webs(): void {
  hold(4300);
  for (const where of ['tl', 'tr', 'bl', 'br']) layer(`spm-corner ${where}`, cornerWeb(), 4300);
}

function paper(): void {
  const night = club.nights[0];
  news(night ? `${club.name} meets ${night.day}s at ${night.venue}` : `${club.name} deals in`);
}

function play(egg: Egg): void {
  switch (egg) {
    case 'spider':
      return spider();
    case 'corner':
      return corner();
    case 'news':
      return news();
    case 'camera':
      return camera();
    case 'skyline':
      return skyline();
    case 'webs':
      return webs();
    case 'paper':
      return paper();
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
    const pool: Egg[] = ['spider', 'spider', 'corner', 'news', 'news', 'camera', 'skyline'];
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
      if (canPlay()) webs();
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
      if (canPlay()) paper();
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
    document.querySelectorAll('.spm-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__spmEgg('spider')).
if (import.meta.env.DEV) Object.assign(window, { __spmEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
