// Teenage Mutant Ninja Turtles extras: a cinematic opening when the visitor picks
// the theme, a pizza box in the corner where the deck rests, and, while it is on,
// a few street-and-sewer eggs and two hidden ones. Loaded only with the theme
// (src/ui/themes.ts). Styles, including the sewer-pipe look, are in
// src/styles/tmt.css.
//
// The opening (about 5 s, our own drawing, all in shadow): a rat's-eye view from
// low in the bottom-right corner, looking up a cold blue brick wall. The ledge's
// near lip hides the turtles; only their shadows show. A drum's shadow tips over
// and glowing ooze pours down, splits into four streams and falls behind the lip
// onto four tiny turtles. Green light floods up the wall from the splash, the
// four little shadows shake, then stretch up the wall into four big teenage
// shapes as the camera tilts up after them. The light floods
// the screen, the theme changes under it, and we are in the sewer. Any click or
// key skips it.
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
// Everything is our own drawing. The grown-up shapes are our own mutant turtles
// (a round shell, a turtle head, and a skateboard, a pipe wrench, a plunger or a
// pizza box): no masks, headbands, ninja weapons, names, logos or any show's
// character designs.
import { club } from '../../content';
import { fx } from '../../core/fx';
import '../../styles/tmt.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';

const html = document.documentElement;
const INK = '#0b1a10';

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

/**
 * The shape every grown-up mutant shares: a big round shell, a body, legs and a
 * turtle head. Feet at y = 300, centered on x = 60. These are our own characters,
 * not any show's: no masks or headbands, and each holds something from the
 * sewer or the pizza run instead of a ninja weapon.
 */
const BODY = `
  <ellipse cx="60" cy="130" rx="54" ry="64"/>
  <path d="M30 92 L90 92 L80 172 L40 172Z"/>
  <path d="M42 168 L30 236 L22 298 L52 298 L58 244 L64 178Z"/>
  <path d="M78 168 L90 236 L98 298 L68 298 L62 244 L56 178Z"/>
  <rect x="50" y="68" width="20" height="26"/>
  <path d="M38 52 C38 30 82 28 86 50 C88 64 76 76 60 76 C46 76 38 66 38 52Z"/>
  <path d="M84 52 C94 54 98 60 92 64 C88 66 84 62 84 58Z"/>`;

/** Four stances, each with its own prop: a skateboard overhead, a pipe wrench, a plunger held high, a pizza box on one hand. */
const POSES = [
  // A skateboard held up with both hands.
  `<path d="M32 94 L18 60 L20 30 L32 30 L32 62 L46 104Z"/>
   <path d="M88 94 L102 62 L100 30 L112 30 L114 62 L76 106Z"/>
   <path d="M-12 14 L132 14 Q142 14 142 24 L-22 24 Q-22 14 -12 14Z"/>
   <circle cx="10" cy="32" r="7"/><circle cx="110" cy="32" r="7"/>`,
  // A big pipe wrench over the shoulder.
  `<path d="M32 94 L12 146 L18 180 L32 178 L38 142 L46 106Z"/>
   <path d="M88 94 L110 104 L112 72 L124 70 L124 112 L80 112Z"/>
   <path d="M114 76 L56 14 L64 6 L122 68Z"/>
   <path d="M40 0 L60 -16 L74 -4 L64 4 L58 0 L50 12Z"/>`,
  // A plunger raised like a torch, the other hand on the hip.
  `<path d="M32 94 L14 120 L30 146 L40 136 L30 122 L44 106Z"/>
   <path d="M88 94 L106 60 L112 20 L124 22 L122 64 L100 108Z"/>
   <path d="M114 24 L118 -90 L125 -90 L121 24Z"/>
   <path d="M100 -86 C100 -112 144 -112 144 -86Z"/>`,
  // A pizza box balanced on one hand.
  `<path d="M32 94 L12 146 L18 180 L32 178 L38 142 L46 106Z"/>
   <path d="M88 94 L118 82 L134 50 L144 54 L130 92 L96 112Z"/>
   <path d="M104 34 L180 34 L180 50 L104 50Z"/>
   <path d="M104 34 L112 26 L172 26 L180 34Z"/>`,
];

/** A shape kept once in <defs> and drawn as a shadow on the wall wherever it is used. */
const sil = (id: string, markup: string): string => `<g id="${id}">${markup}</g>`;
const shade = (id: string): string => `<use href="#${id}" class="tmt-shade"/>`;

// The camera: a rat's-eye view from low in the bottom-right corner, looking up
// and to the left along a brick wall. Lines on the wall run to a vanishing point
// far off to the left and low, so the wall towers over the camera. The ledge's
// near lip hides the turtles themselves; only their shadows show on the wall.
const VP = { x: -2600, y: 780 };
/** The top edge of the ledge (and the bottom row of bricks), at a given x. */
const lipAt = (x: number): number => 600 + (1700 - x) * ((VP.y - 600) / (1700 - VP.x));

/** Mortar lines that recede toward the vanishing point: rows, then staggered joints. */
function bricks(): string {
  const rowY = (k: number, x: number): number => {
    const y0 = 600 - k * 80;
    return y0 + (x - 1700) * ((VP.y - y0) / (VP.x - 1700));
  };
  let d = '';
  for (let k = 0; k <= 14; k++) d += `M1700 ${600 - k * 80} L${VP.x} ${VP.y}`;
  for (let k = 0; k < 14; k++) {
    let x = 1700 - (k % 2 === 1 ? 75 : 0);
    while (x > -80) {
      d += `M${x.toFixed(0)} ${rowY(k, x).toFixed(1)} L${x.toFixed(0)} ${rowY(k + 1, x).toFixed(1)}`;
      x -= (150 * (x - VP.x)) / (1700 - VP.x); // bricks get narrower with distance
    }
  }
  return `<path d="${d}" fill="none" stroke="#071026" stroke-width="3" stroke-opacity=".62"/>`;
}

/** Damp patches and stains on the wall, the same every time. */
function grime(): string {
  const spots = [
    [140, 120, 160, 70], [520, 60, 220, 60], [880, 230, 180, 90], [1260, 120, 240, 80], [1440, 380, 200, 110],
    [300, 430, 200, 80], [700, 470, 260, 70], [1120, 470, 220, 60], [60, 330, 120, 140],
  ];
  return `<g filter="url(#tmtSoft)" opacity=".5">${spots.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#050b1a"/>`).join('')}</g>`;
}

/** The whole shot, 1600 x 900. Portrait screens get a tighter row of shadows. */
function scene(portrait: boolean): string {
  // Where each shadow stands on the wall (its feet sit on the ledge), and how big
  // it is: the nearer the camera, the bigger.
  const xs = portrait ? [395, 490, 590, 695] : [300, 505, 725, 965];
  const sizes = portrait ? [0.52, 0.57, 0.63, 0.7] : [0.92, 1.03, 1.15, 1.3];
  const viewBox = portrait ? '265 0 560 900' : '0 0 1600 900';
  const pourX = portrait ? 520 : 520;

  const defs = `<defs>
    <linearGradient id="tmtWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1834"/><stop offset=".55" stop-color="#22407a"/><stop offset="1" stop-color="#3a63a6"/></linearGradient>
    <radialGradient id="tmtWash" gradientUnits="userSpaceOnUse" cx="${portrait ? 560 : 520}" cy="700" r="${portrait ? 620 : 950}"><stop offset="0" stop-color="#d8ff9c"/><stop offset=".3" stop-color="#7cff3c" stop-opacity=".75"/><stop offset=".7" stop-color="#2f9d1a" stop-opacity=".25"/><stop offset="1" stop-color="#1d7a1c" stop-opacity="0"/></radialGradient>
    <radialGradient id="tmtVignette" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <linearGradient id="tmtLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1830"/><stop offset="1" stop-color="#02050c"/></linearGradient>
    <linearGradient id="tmtPipe2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6f8f"/><stop offset=".3" stop-color="#22304a"/><stop offset="1" stop-color="#05080f"/></linearGradient>
    <linearGradient id="tmtWallPipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b6496"/><stop offset=".35" stop-color="#1d2f55"/><stop offset="1" stop-color="#070d1c"/></linearGradient>
    <filter id="tmtSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <linearGradient id="tmtStream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fc41f"/><stop offset=".5" stop-color="#d0ff8a"/><stop offset="1" stop-color="#3fc41f"/></linearGradient>
    ${sil('tmtB', BABY)}
    ${POSES.map((p, i) => sil(`tmtT${i}`, BODY + p)).join('')}
  </defs>`;

  // The wall, lit cold blue, and the green light that will come from the ooze.
  const wall = `
    <rect x="-2000" y="-1200" width="5600" height="3600" fill="url(#tmtWall)"/>
    ${bricks()}
    ${grime()}
    <path d="M1700 168 L${VP.x} ${VP.y} L1700 236Z" fill="url(#tmtWallPipe)"/>
    <path d="M1700 176 L${VP.x} ${VP.y}" stroke="#a9c1ec" stroke-width="3" stroke-opacity=".45" fill="none"/>
    <rect class="tmt-wash" x="-2000" y="-1200" width="5600" height="3600" fill="url(#tmtWash)"/>`;

  // The drum is above the shot; only its shadow shows, tipping over.
  const drum = `<g transform="translate(${portrait ? 440 : 400} 150)"><g class="tmt-drum tmt-shade-g">
      <rect x="-90" y="-38" width="180" height="76" rx="14" class="tmt-shade"/>
      <rect x="90" y="-16" width="24" height="32" rx="4" class="tmt-shade"/>
    </g></g>`;

  // Shadows on the wall: tiny turtles first, then teenagers. They lean toward the
  // top left, the way a shadow thrown from a low light stretches up a wall.
  const shadows = xs
    .map((x, i) => {
      const s = sizes[i]!;
      const y = lipAt(x);
      const flip = i % 2 === 1 ? ' scale(-1 1)' : '';
      return `<g transform="translate(${x} ${y.toFixed(1)})" class="tmt-slot" style="--i:${i}">
        <g class="tmt-baby"><g transform="scale(${(s * 1.7).toFixed(2)}${flip}) translate(-32 -36)">${shade('tmtB')}</g></g>
        <g class="tmt-teen"><g transform="skewX(-6) scale(${s} ${(s * 1.22).toFixed(3)}) translate(-60 -300)">${shade(`tmtT${i}`)}</g></g>
      </g>`;
    })
    .join('');

  // The ooze pours from above, splits, and falls on the turtles behind the ledge.
  const targets = xs.map((x) => x + (portrait ? 24 : 46));
  const splits = targets.map((t) => `M${pourX} 250 C${pourX} 380 ${t} 420 ${t} ${(lipAt(t) - 4).toFixed(0)}`);
  const stream = (cls: string, paths: string[], w: number): string => `
    <g class="tmt-stream ${cls}"><g class="tmt-streamglow" fill="none" stroke="#7cff3c" stroke-width="${w * 2.6}" stroke-linecap="round" opacity=".55">${paths.map((d) => `<path d="${d}"/>`).join('')}</g>
      <g class="tmt-flow" fill="none" stroke="url(#tmtStream)" stroke-width="${w}" stroke-linecap="round">${paths.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
  const pour = stream('tmt-main', [`M${pourX} -60 L${pourX} 250`], 16) + stream('tmt-split', splits, 12);
  const splashes = targets
    .map((t) => `<g transform="translate(${t} ${lipAt(t).toFixed(1)})"><g class="tmt-splash"><ellipse cx="0" cy="-6" rx="${portrait ? 46 : 74}" ry="${portrait ? 12 : 18}" fill="#9dff5c"/></g></g>`)
    .join('');

  // The ledge's near lip, right in front of the camera, and a pipe so close it is out of focus.
  const lipEdge = `M-400 ${lipAt(-400).toFixed(1)} L1900 ${lipAt(1900).toFixed(1)}`;
  const fore = `
    <path d="${lipEdge} L1900 1100 L-400 1100Z" fill="url(#tmtLip)"/>
    <path d="${lipEdge}" stroke="#7e9cd8" stroke-width="3" opacity=".55"/>
    <path class="tmt-lipglow" d="${lipEdge}" stroke="#a8ff6a" stroke-width="5"/>
    <g class="tmt-fore">
      <path d="M880 790 L1900 690" stroke="url(#tmtPipe2)" stroke-width="92" stroke-linecap="round" fill="none"/>
      <path d="M880 760 L1900 660" stroke="#9fb6dc" stroke-width="5" opacity=".45" fill="none"/>
      <rect x="1180" y="704" width="40" height="112" rx="6" fill="#0b111d" transform="rotate(-5.6 1200 760)"/>
      <rect x="1500" y="672" width="40" height="112" rx="6" fill="#0b111d" transform="rotate(-5.6 1520 728)"/>
      <ellipse cx="1380" cy="752" rx="9" ry="12" fill="#c9dcff" opacity=".5"/>
    </g>
    <rect x="-2000" y="-1200" width="5600" height="3600" fill="url(#tmtVignette)"/>`;

  return `<svg class="tmt-svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs}${wall}<g class="tmt-shadows">${drum}${shadows}</g>${pour}${splashes}${fore}</svg>`;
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
