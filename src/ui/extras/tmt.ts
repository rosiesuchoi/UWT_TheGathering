// Teenage Mutant Ninja Turtles extras: a cinematic opening when the visitor picks
// the theme, a pizza box in the corner where the deck rests, and, while it is on,
// a few street-and-sewer eggs and two hidden ones. Loaded only with the theme
// (src/ui/themes.ts). Styles, including the sewer-pipe look, are in
// src/styles/tmt.css.
//
// The opening (about 4.8 s, our own drawing, in silhouette): a sewer tunnel lit
// from behind. A drum tips and spills glowing ooze, which splits into four
// streams and falls on four tiny turtles. Their shadows shake, then grow up fast
// into four teenage ninja shapes with their weapons, backlit and black. The
// light floods the screen, the theme changes under it, and we are in the sewer.
// Any click or key skips it.
//
// The pizza box: a spinning box of CSS 3D, in the corner in place of the 3D deck
// (the deck still appears for the shuffle and goes home to it).
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   ooze     green drips run down the screen
//   star     a throwing star spins across and sticks into a card, which wobbles
//   pizza    a slice slides by with "Create a Food token." (a Magic joke)
//   manhole  a manhole cover pops up from the bottom edge with steam
//   mutate   a card is splashed with ooze and "MUTATED"
// Hidden: the Konami code starts a pizza party, and pressing the club mark in the
// nav three times shows a caption built from the club's first night.
// Test switch: ?set=tmt&egg=ooze (or star, pizza, manhole, mutate, party, origin).
//
// Everything is generic and our own drawing: black shapes of turtle-like fighters
// with a shell, a knotted headband and a weapon, with no faces, mask colors,
// names, logos or the show's character designs.
import { club } from '../../content';
import { fx } from '../../core/fx';
import '../../styles/tmt.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';

const html = document.documentElement;
const INK = '#0b1a10';
const RIM = '#c4ff7a';
const OOZE = '#7cff3c';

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

/** A tiny turtle, side view, in a 64 x 36 box with its feet at the bottom. */
const BABY = `<g>
  <path d="M8 32 C8 6 50 6 50 32Z"/>
  <path d="M48 22 C54 16 62 20 62 26 C62 32 54 33 48 31Z"/>
  <path d="M14 30 h8 v6 h-8Z M34 30 h8 v6 h-8Z"/>
  <path d="M8 28 L0 32 L8 33Z"/>
</g>`;

/** The shape every teenage fighter shares: shell, body, legs, head, headband tails. Feet at y = 300, centered on x = 60. */
const BODY = `
  <ellipse cx="60" cy="130" rx="54" ry="64"/>
  <path d="M30 92 L90 92 L80 172 L40 172Z"/>
  <path d="M42 168 L30 236 L22 298 L52 298 L58 244 L64 178Z"/>
  <path d="M78 168 L90 236 L98 298 L68 298 L62 244 L56 178Z"/>
  <rect x="50" y="68" width="20" height="26"/>
  <ellipse cx="60" cy="54" rx="25" ry="21"/>
  <path d="M84 50 C100 42 112 50 128 40 L124 54 C110 58 98 62 85 58Z"/>
  <path d="M84 56 C98 62 108 74 122 74 L118 86 C102 82 94 74 84 64Z"/>`;

/** Four stances, each with a different weapon: a staff, two short blades, a long blade, a chain of two sticks. */
const POSES = [
  // A long staff held across the body.
  `<path d="M32 94 L8 150 L10 204 L24 204 L30 154 L46 106Z"/>
   <path d="M88 94 L112 112 L110 134 L96 134 L88 120 L76 108Z"/>
   <path d="M-14 252 L134 98 L140 106 L-6 260Z"/>`,
  // Two short blades raised.
  `<path d="M32 94 L6 120 L2 150 L16 152 L24 130 L46 106Z"/>
   <path d="M88 94 L114 110 L120 140 L106 142 L96 124 L78 108Z"/>
   <path d="M108 142 L132 52 L138 56 L118 146Z"/>
   <path d="M4 150 L-22 60 L-28 64 L-10 152Z"/>`,
  // A long blade held high, the other arm down.
  `<path d="M32 94 L12 146 L18 180 L32 178 L38 142 L46 106Z"/>
   <path d="M88 94 L108 70 L116 40 L128 44 L122 80 L100 112Z"/>
   <path d="M112 50 L96 -150 L103 -152 L124 46Z"/>
   <path d="M104 38 L132 50 L130 56 L102 44Z"/>`,
  // Two sticks on a swinging chain.
  `<path d="M32 94 L12 146 L18 180 L32 178 L38 142 L46 106Z"/>
   <path d="M88 94 L112 100 L114 130 L100 130 L92 114 L76 106Z"/>
   <path d="M104 98 L122 38 L130 42 L112 102Z"/>
   <path d="M144 74 L158 124 L150 128 L136 78Z"/>
   <path d="M126 40 C156 22 168 56 148 78" fill="none" stroke-width="5"/>`,
];

/** The silhouette is drawn twice: first fat and light for a rim of backlight, then dark on top. */
const sil = (id: string, markup: string): string => `<g id="${id}">${markup}</g>`;
const twice = (id: string, extra = ''): string =>
  `<use href="#${id}" class="tmt-rim" ${extra}/><use href="#${id}" class="tmt-sil" ${extra}/>`;

/** The whole sewer scene, 1600 x 900. Portrait screens get a tighter row of turtles. */
function scene(portrait: boolean): string {
  const xs = portrait ? [636, 744, 852, 960] : [560, 720, 880, 1040];
  const teen = portrait ? 0.7 : 1;
  const baby = portrait ? 0.85 : 1.15;
  const viewBox = portrait ? '540 0 520 900' : '0 0 1600 900';
  const floor = 700;

  const defs = `<defs>
    <linearGradient id="tmtBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#010605"/><stop offset=".6" stop-color="#06201a"/><stop offset="1" stop-color="#0a3a24"/></linearGradient>
    <radialGradient id="tmtGlow"><stop offset="0" stop-color="#f4ffc0" stop-opacity=".98"/><stop offset=".3" stop-color="#a2f745" stop-opacity=".7"/><stop offset=".65" stop-color="#3fb52a" stop-opacity=".25"/><stop offset="1" stop-color="#1d7a1c" stop-opacity="0"/></radialGradient>
    <linearGradient id="tmtWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18482a"/><stop offset="1" stop-color="#020b06"/></linearGradient>
    <linearGradient id="tmtPipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a3c"/><stop offset=".45" stop-color="#16302a"/><stop offset="1" stop-color="#050f0b"/></linearGradient>
    <linearGradient id="tmtStream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fc41f"/><stop offset=".5" stop-color="#b8ff6a"/><stop offset="1" stop-color="#3fc41f"/></linearGradient>
    ${sil('tmtB', BABY)}
    ${POSES.map((p, i) => sil(`tmtT${i}`, BODY + p)).join('')}
  </defs>`;

  // Tunnel: dark walls and ceiling leaning toward a bright end.
  const tunnel = `
    <rect x="-2000" y="-1200" width="5600" height="3600" fill="url(#tmtBg)"/>
    <ellipse class="tmt-glow" cx="800" cy="440" rx="640" ry="400" fill="url(#tmtGlow)"/>
    <ellipse class="tmt-glow2" cx="800" cy="640" rx="520" ry="80" fill="url(#tmtGlow)"/>
    <path d="M-900 -500 L360 110 L470 300 L470 700 L-900 1000Z" fill="#030c09"/>
    <path d="M2500 -500 L1240 110 L1130 300 L1130 700 L2500 1000Z" fill="#030c09"/>
    <path d="M-900 -500 L2500 -500 L1240 110 L360 110Z" fill="#020906"/>
    <g fill="none" stroke="url(#tmtPipe)" stroke-linecap="round">
      <path d="M-900 -130 L330 175" stroke-width="64"/>
      <path d="M2500 -130 L1270 175" stroke-width="64"/>
      <path d="M-900 190 L400 290" stroke-width="40"/>
      <path d="M2500 190 L1200 290" stroke-width="40"/>
    </g>
    <g fill="none" stroke="#6fa38a" stroke-width="3" stroke-linecap="round" opacity=".5">
      <path d="M-900 -150 L330 155"/><path d="M2500 -150 L1270 155"/><path d="M-900 175 L400 272"/><path d="M2500 175 L1200 272"/>
    </g>
    <path d="M-900 1000 L470 700 L1130 700 L2500 1000Z" fill="url(#tmtWater)"/>
    <path d="M250 706 L1350 706 L1500 780 L100 780Z" fill="#010604"/>
    <path d="M250 706 L1350 706" stroke="${RIM}" stroke-width="2" opacity=".55"/>`;

  // The drum tips and pours; one stream splits into four, one for each turtle.
  const drum = `<g transform="translate(720 186)"><g class="tmt-drum">
      <rect x="-80" y="-34" width="160" height="68" rx="12" fill="#06130d" stroke="${RIM}" stroke-width="2.5"/>
      <rect x="-54" y="-34" width="10" height="68" fill="#020a05"/><rect x="34" y="-34" width="10" height="68" fill="#020a05"/>
      <rect x="80" y="-15" width="20" height="30" rx="4" fill="#06130d" stroke="${RIM}" stroke-width="2.5"/>
    </g></g>`;
  const splits = xs.map((x) => `M800 380 C800 480 ${x} 540 ${x} ${floor - 12}`);
  const stream = `
    <g class="tmt-stream tmt-main"><g class="tmt-streamglow" fill="none" stroke="${OOZE}" stroke-width="40" stroke-linecap="round" opacity=".55"><path d="M800 242 L800 380"/></g>
      <g class="tmt-flow" fill="none" stroke="url(#tmtStream)" stroke-width="16" stroke-linecap="round"><path d="M800 242 L800 380"/></g></g>
    <g class="tmt-stream tmt-split"><g class="tmt-streamglow" fill="none" stroke="${OOZE}" stroke-width="34" stroke-linecap="round" opacity=".5">${splits.map((d) => `<path d="${d}"/>`).join('')}</g>
      <g class="tmt-flow" fill="none" stroke="url(#tmtStream)" stroke-width="13" stroke-linecap="round">${splits.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;

  // The four turtles: tiny first, then teenagers.
  const slots = xs
    .map((x, i) => {
      const flip = i % 2 === 1 ? ' scale(-1 1)' : '';
      return `<g transform="translate(${x} ${floor})" class="tmt-slot" style="--i:${i}">
        <g class="tmt-splash"><ellipse cx="0" cy="-4" rx="${portrait ? 54 : 78}" ry="${portrait ? 10 : 14}" fill="${OOZE}" opacity=".8"/></g>
        <g class="tmt-baby"><g transform="scale(${baby}${flip}) translate(-32 -36)">${twice('tmtB')}</g></g>
        <g class="tmt-teen"><g transform="scale(${teen}) translate(-60 -300)">${twice(`tmtT${i}`)}</g></g>
      </g>`;
    })
    .join('');

  return `<svg class="tmt-svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs}${tunnel}${stream}${drum}${slots}</svg>`;
}

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const portrait = window.innerWidth / window.innerHeight < 0.9;
  const root = div('tmt-intro', `<div class="tmt-dolly">${scene(portrait)}</div><div class="tmt-flash"></div><div class="tmt-flood"></div>`);
  document.body.append(root);
  introActive = true;
  const flood = root.querySelector<HTMLElement>('.tmt-flood')!;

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

  // The light has flooded the whole screen: change the page now and fade.
  flood.addEventListener('animationend', (e) => {
    if (e.animationName !== 'tmt-flood') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'tmt-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- The pizza box ------------------------------------------------------------

const SLICE = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 96 L8 18 Q50 4 92 18Z" fill="#ffc94a" stroke="#b8641a" stroke-width="5" stroke-linejoin="round"/><path d="M8 18 Q50 4 92 18" fill="none" stroke="#c9772a" stroke-width="10" stroke-linecap="round"/><circle cx="38" cy="36" r="8" fill="#c0392b"/><circle cx="63" cy="40" r="8" fill="#c0392b"/><circle cx="50" cy="64" r="7" fill="#c0392b"/></svg>`;
const SLICE_URL = `url("data:image/svg+xml,${encodeURIComponent(SLICE)}")`;

const PIZZA_BOX = `<div class="tmt-pz-scene"><div class="tmt-pz-box">
  <i class="tmt-pz tmt-pz-lid"><svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="6" y="6" width="88" height="88" rx="6" fill="none" stroke="#7a4a1c" stroke-width="2" stroke-dasharray="6 4" opacity=".7"/>
    <g transform="translate(18 14) scale(.64)">${SLICE.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
    <text x="50" y="86" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="15" letter-spacing="3" fill="#7a2a14">PIZZA</text>
    <circle cx="20" cy="72" r="7" fill="#7a4a1c" opacity=".18"/><circle cx="80" cy="30" r="9" fill="#7a4a1c" opacity=".16"/>
  </svg></i>
  <i class="tmt-pz tmt-pz-base"></i>
  <i class="tmt-pz tmt-pz-n"></i><i class="tmt-pz tmt-pz-s"></i><i class="tmt-pz tmt-pz-e"></i><i class="tmt-pz tmt-pz-w"></i>
</div></div>`;

function startPizzaBox(): () => void {
  const box = div('tmt-pizza', PIZZA_BOX);
  document.body.append(box);
  // The 3D deck stays out of the corner while the box is there; it still appears for the shuffle.
  fx.restingHidden = true;
  fx.deck?.setRestingHidden(true);
  return () => {
    box.remove();
    fx.restingHidden = false;
    fx.deck?.setRestingHidden(false);
  };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'ooze' | 'star' | 'pizza' | 'manhole' | 'mutate' | 'party' | 'origin';
const EGGS: Egg[] = ['ooze', 'star', 'pizza', 'manhole', 'mutate', 'party', 'origin'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`tmt-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

function ooze(): void {
  hold(4600);
  const drips = Array.from({ length: 11 }, () => `<i style="--x:${rand(2, 96).toFixed(1)}vw;--d:${rand(0, 1.8).toFixed(2)}s;--t:${rand(1.7, 2.9).toFixed(2)}s;--s:${rand(9, 20).toFixed(0)}px"></i>`).join('');
  layer('tmt-drips', drips, 4800);
}

const STAR = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 L61 39 L100 50 L61 61 L50 100 L39 61 L0 50 L39 39Z" fill="#b7c2c9" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="50" r="9" fill="${INK}"/></svg>`;

function star(): void {
  const cards = visibleCards();
  if (cards.length === 0) return ooze();
  hold(2800);
  const card = pick(cards);
  const r = card.getBoundingClientRect();
  const size = 54;
  const node = layer('tmt-star', STAR, 2800);
  node.style.width = `${size}px`;
  node.style.height = `${size}px`;
  const tx = r.left + r.width * 0.55 - size / 2;
  const ty = r.top + r.height * 0.35 - size / 2;
  node.animate(
    [
      { transform: `translate(${-size - 20}px, ${ty + 120}px) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${tx}px, ${ty}px) rotate(900deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${tx}px, ${ty}px) rotate(930deg)`, opacity: 1, offset: 0.85 },
      { transform: `translate(${tx}px, ${ty}px) rotate(930deg)`, opacity: 0 },
    ],
    { duration: 2600, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'forwards' },
  );
  window.setTimeout(() => {
    card.classList.add('tmt-wobble');
    window.setTimeout(() => card.classList.remove('tmt-wobble'), 700);
  }, 850);
}

function caption(text: string, lasts = 4100): void {
  const node = layer('tmt-cap', '', lasts);
  node.textContent = text; // text, never markup: the origin line carries officer-edited words
}

function pizza(): void {
  hold(4200);
  layer('tmt-slide', '<span></span>', 3600);
  caption('Create a Food token.', 3800);
}

function manhole(): void {
  hold(3200);
  layer(
    'tmt-manhole',
    `<svg viewBox="0 0 120 40" aria-hidden="true"><ellipse cx="60" cy="20" rx="56" ry="15" fill="#2a3a34" stroke="#7fa595" stroke-width="3"/><ellipse cx="60" cy="18" rx="44" ry="10" fill="none" stroke="#10201a" stroke-width="3" stroke-dasharray="8 6"/></svg><i></i><i></i><i></i>`,
    3200,
  );
}

function mutate(): void {
  const cards = visibleCards();
  if (cards.length === 0) return ooze();
  hold(3600);
  const card = pick(cards);
  card.classList.add('tmt-mutate');
  window.setTimeout(() => card.classList.remove('tmt-mutate'), 3400);
}

function party(): void {
  hold(5200);
  const slices = Array.from({ length: 18 }, () => `<i style="--x:${rand(2, 96).toFixed(1)}vw;--d:${rand(0, 1.6).toFixed(2)}s;--t:${rand(2.2, 3.6).toFixed(2)}s;--r:${rand(-200, 200).toFixed(0)}deg"></i>`).join('');
  layer('tmt-party', slices, 5400);
  caption('Pizza party!', 3400);
}

function origin(): void {
  hold(4100);
  const night = club.nights[0];
  caption(night ? `Ooze, pizza and Commander: ${night.day} at ${night.venue}.` : 'Ooze, pizza and Commander.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'ooze':
      return ooze();
    case 'star':
      return star();
    case 'pizza':
      return pizza();
    case 'manhole':
      return manhole();
    case 'mutate':
      return mutate();
    case 'party':
      return party();
    case 'origin':
      return origin();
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
  const stopBox = startPizzaBox();

  const schedule = (ms: number): void => {
    timer = window.setTimeout(tick, ms);
  };
  const tick = (): void => {
    if (stopped) return;
    if (!canPlay()) return schedule(EGG_RETRY_MS);
    const pool: Egg[] = ['ooze', 'star', 'star', 'pizza', 'manhole', 'mutate'];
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
      if (canPlay()) party();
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
      if (canPlay()) origin();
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
    stopBox();
    document.querySelectorAll('.tmt-egg').forEach((node) => node.remove());
    document.querySelectorAll('.tmt-wobble, .tmt-mutate').forEach((card) => card.classList.remove('tmt-wobble', 'tmt-mutate'));
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__tmtEgg('star')).
if (import.meta.env.DEV) Object.assign(window, { __tmtEgg: play });

// The slice picture is shared with the stylesheet through a custom property.
document.documentElement.style.setProperty('--tmt-slice', SLICE_URL);

const extras: Extras = { intro, startEggs };
export default extras;
