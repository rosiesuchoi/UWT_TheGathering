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
// onto four tiny turtles: one impact frame. Green light floods up the wall from the
// splash, the four little shadows shake, then grow one after another through drawn
// key poses on twos (half grown, a smear, grown) with the camera shaking and lines
// closing in (shot list: design/tmt-opening-shot-list.md), as the camera tilts up. The light floods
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
import { radialLines, seeded } from './seeded';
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
 * Our own mutant turtles, grown up, in three-quarter view facing right (feet at
 * y = 300): a domed shell on the back with a ridged rim and a stubby tail, a broad
 * plastron chest, a thick neck and a beaked head with a heavy brow. Not any show's
 * characters: no masks or headbands and no ninja weapons; each holds something
 * from the sewer or the pizza run instead.
 */
const BODY = `
  <path d="M30 90 C2 102 -8 160 6 196 L12 206 L20 200 L26 212 L35 205 L43 216 L51 208 L60 216 L66 98 C56 88 40 86 30 90Z"/>
  <path d="M10 198 L-8 216 L16 208Z"/>
  <path d="M44 94 C72 80 102 88 106 112 C110 146 102 186 90 210 L50 216 C44 172 40 130 44 94Z"/>
  <path d="M64 68 L90 68 L92 102 L60 102Z"/>
  <path d="M52 52 C52 26 82 16 100 26 C110 32 116 42 116 50 L124 56 C126 68 116 78 102 78 C92 88 70 88 60 78 C54 72 52 62 52 52Z"/>
  <path d="M86 32 L118 42 L116 50 L86 44Z"/>`;

/** Four poses with thick limbs, each with its own prop: a skateboard overhead, a pipe wrench, a plunger held high, a pizza box on one hand. */
const POSES = [
  // Board overhead with both hands, wide stance.
  `<path d="M82 100 C102 88 114 66 116 40 L106 32 L134 28 L140 40 L130 46 C130 80 112 116 90 130Z"/>
   <path d="M52 102 C38 82 30 60 30 36 L20 30 L48 26 L52 38 L46 42 C48 64 58 84 70 100Z"/>
   <path d="M0 12 L160 12 Q170 12 170 24 L-8 24 Q-8 12 0 12Z"/>
   <circle cx="20" cy="31" r="8"/><circle cx="144" cy="31" r="8"/>
   <path d="M74 196 C98 220 112 252 120 280 L144 288 L146 304 L98 304 L94 292 C86 264 72 240 54 214Z"/>
   <path d="M66 202 C54 232 40 260 26 284 L12 304 L60 304 L58 292 C68 270 82 244 90 212Z"/>`,
  // Pipe wrench over the shoulder, knees bent.
  `<path d="M86 104 C106 102 120 90 122 70 L136 64 L140 78 L130 84 C130 110 114 126 90 132Z"/>
   <path d="M126 74 L56 0 L68 -10 L136 64Z"/>
   <path d="M40 -16 L64 -36 L82 -20 L70 -8 L62 -14 L54 0Z"/>
   <path d="M52 106 C36 126 32 150 36 172 L24 178 L30 194 L52 188 C48 162 56 138 70 118Z"/>
   <path d="M76 200 C104 210 124 236 128 266 L146 286 L144 304 L102 304 L104 290 C100 264 86 242 60 222Z"/>
   <path d="M62 206 C48 236 34 262 20 284 L8 304 L54 304 L52 292 C62 270 76 246 86 214Z"/>`,
  // Plunger raised like a torch, fist on the hip, front leg forward.
  `<path d="M84 100 C98 80 106 48 104 8 L94 0 L114 -4 L120 8 L114 12 C118 58 108 96 94 120Z"/>
   <path d="M102 4 L104 -112 L114 -112 L112 4Z"/>
   <path d="M84 -108 C84 -136 134 -136 134 -108Z"/>
   <path d="M52 104 C32 114 20 132 22 152 L44 160 L50 146 C48 132 56 124 70 118Z"/>
   <path d="M76 202 C108 216 134 238 148 260 L166 280 L162 296 L124 296 L130 282 C114 262 92 246 62 224Z"/>
   <path d="M62 206 C54 238 42 266 30 288 L22 304 L66 304 L64 292 C72 270 82 244 86 214Z"/>`,
  // A pizza box balanced high on one hand, the other arm pointing.
  `<path d="M86 102 C108 96 126 78 134 54 L128 44 L150 40 L156 54 L146 60 C138 92 118 118 92 130Z"/>
   <path d="M118 26 L200 26 L200 44 L118 44Z"/>
   <path d="M118 26 L126 17 L192 17 L200 26Z"/>
   <path d="M52 104 C34 104 16 96 0 82 L-12 86 L-16 72 L4 66 C20 78 40 86 64 92Z"/>
   <path d="M74 198 C92 226 102 256 106 286 L128 294 L128 304 L86 304 L84 292 C82 262 74 238 56 214Z"/>
   <path d="M64 204 C56 236 44 262 32 286 L24 304 L66 304 L64 292 C70 268 80 242 86 214Z"/>`,
];

/**
 * Half grown, the in-between drawing of the growth (same box as BODY, feet at y = 300):
 * hunched, the shell already big, the head pushed forward, knees bent, arms out for
 * balance. Our own drawing.
 */
const MID = `
  <path d="M14 214 C4 172 34 136 78 138 C112 140 126 172 120 210 L104 252 L28 250 C20 240 16 228 14 214Z"/>
  <path d="M10 226 L-6 238 L14 236Z"/>
  <path d="M100 150 C108 132 136 128 148 142 C156 152 152 166 140 170 L150 176 C146 184 132 186 120 182 L106 188 C100 176 98 162 100 150Z"/>
  <path d="M102 196 C122 196 140 208 148 226 L162 228 L160 244 L140 242 C132 226 118 218 96 216Z"/>
  <path d="M40 206 C24 216 10 230 4 248 L-10 250 L-8 264 L12 262 C18 246 30 234 48 226Z"/>
  <path d="M42 242 C36 262 28 282 18 300 L58 300 C62 282 68 264 72 248Z"/>
  <path d="M86 246 C98 262 110 282 116 300 L152 300 C140 280 124 260 108 242Z"/>`;

/** The smear: the grown shape stretched up the wall in one drawing, with streaks below. */
const SMEAR = (i: number): string => `<g transform="translate(60 300) skewX(-10) scale(.78 1.42) translate(-60 -300)">${shade(`tmtT${i}`)}</g>
  <path class="tmt-shade" d="M30 300 L26 210 L38 210 L44 300Z M70 300 L72 180 L84 180 L84 300Z M108 300 L116 200 L126 200 L120 300Z" opacity=".75"/>`;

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

  const defs = `<defs>
    <linearGradient id="tmtWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1834"/><stop offset=".55" stop-color="#22407a"/><stop offset="1" stop-color="#3a63a6"/></linearGradient>
    <radialGradient id="tmtWash" gradientUnits="userSpaceOnUse" cx="${portrait ? 560 : 520}" cy="700" r="${portrait ? 620 : 950}"><stop offset="0" stop-color="#d8ff9c"/><stop offset=".3" stop-color="#7cff3c" stop-opacity=".75"/><stop offset=".7" stop-color="#2f9d1a" stop-opacity=".25"/><stop offset="1" stop-color="#1d7a1c" stop-opacity="0"/></radialGradient>
    <radialGradient id="tmtVignette" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <linearGradient id="tmtLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1830"/><stop offset="1" stop-color="#02050c"/></linearGradient>
    <linearGradient id="tmtPipe2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6f8f"/><stop offset=".3" stop-color="#22304a"/><stop offset="1" stop-color="#05080f"/></linearGradient>
    <linearGradient id="tmtWallPipe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b6496"/><stop offset=".35" stop-color="#1d2f55"/><stop offset="1" stop-color="#070d1c"/></linearGradient>
    <filter id="tmtSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <radialGradient id="tmtDrop" cx=".4" cy=".65" r=".7"><stop offset="0" stop-color="#f2ffd6"/><stop offset=".45" stop-color="#a8ff62"/><stop offset="1" stop-color="#3fc41f"/></radialGradient>
    ${sil('tmtB', BABY)}
    ${sil('tmtM', MID)}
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
        <g class="tmt-baby"><g transform="scale(${(s * 1.7).toFixed(2)})${flip} translate(-32 -36)">${shade('tmtB')}</g></g>
        <g class="tmt-mid"><g transform="skewX(-6) scale(${s} ${(s * 1.22).toFixed(3)}) translate(-60 -300)">${shade('tmtM')}</g></g>
        <g class="tmt-smear"><g transform="skewX(-6) scale(${s} ${(s * 1.22).toFixed(3)}) translate(-60 -300)">${SMEAR(i)}</g></g>
        <g class="tmt-teen"><g transform="skewX(-6) scale(${s} ${(s * 1.22).toFixed(3)}) translate(-60 -300)">${shade(`tmtT${i}`)}</g></g>
      </g>`;
    })
    .join('');

  // The ooze spills from above as glowing droplets, a shower over each turtle,
  // stretching as they fall and splatting on the ledge. The same every time.
  let seed = 11;
  const rnd = (min: number, max: number): number => {
    seed = (seed * 16807) % 2147483647;
    return min + ((seed - 1) / 2147483646) * (max - min);
  };
  const targets = xs.map((x) => x + (portrait ? 24 : 46));
  const drop = (r: number): string =>
    `M0 ${-r * 1.7} C${r * 0.45} ${-r * 0.7} ${r} ${-r * 0.1} ${r} ${r * 0.35} A${r} ${r} 0 0 1 ${-r} ${r * 0.35} C${-r} ${-r * 0.1} ${-r * 0.45} ${-r * 0.7} 0 ${-r * 1.7}Z`;
  const drops: string[] = [];
  const splats: string[] = [];
  targets.forEach((t, i) => {
    for (let j = 0; j < 9; j++) {
      const x = t + rnd(-30, 30) * (portrait ? 0.6 : 1);
      const r = rnd(8, 15) * (portrait ? 0.8 : 1);
      const start = -90 - rnd(0, 60);
      const land = lipAt(x) - 6;
      const delay = 0.75 + i * 0.08 + j * 0.1 + rnd(0, 0.08);
      const dur = rnd(0.45, 0.62);
      drops.push(`<g transform="translate(${x.toFixed(1)} ${start.toFixed(0)})"><path class="tmt-drop" style="--d:${delay.toFixed(2)}s;--t:${dur.toFixed(2)}s;--fy:${(land - start).toFixed(0)}px" d="${drop(r)}"/></g>`);
      splats.push(`<g transform="translate(${x.toFixed(1)} ${land.toFixed(1)})"><ellipse class="tmt-splat" style="--d:${(delay + dur).toFixed(2)}s" rx="${(r * 1.9).toFixed(1)}" ry="${(r * 0.5).toFixed(1)}"/></g>`);
    }
  });
  const pour = `<g class="tmt-drops">${drops.join('')}${splats.join('')}</g>`;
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
  const lines = (cls: string, seed: number, count: number, weight: [number, number]): string =>
    `<svg class="${cls}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${radialLines(seeded(seed), count, { w: 1600, h: 900, inner: [240, 440], weight })}</svg>`;
  const root = div(
    'tmt-intro',
    `<div class="tmt-dolly">${scene(portrait)}</div>${lines('tmt-ink', 401, 54, [3, 12])}${lines('tmt-speed', 402, 46, [2, 7])}<div class="tmt-flash"></div><div class="tmt-flood"></div>`,
  );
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

// Development only: play an egg at a chosen moment (window.__tmtEgg('star')), freeze the
// opening at a moment to look at one frame (__tmtIntroAt(2200), then __tmtIntroEnd()),
// or see every drawing of the growth side by side (__tmtPoses(); click to close).
if (import.meta.env.DEV) {
  let frozen: { skip: () => void } | null = null;
  const at = (ms: number): number => {
    if (!document.querySelector('.tmt-intro')) frozen = intro(() => {});
    const anims = document.querySelector('.tmt-intro')?.getAnimations({ subtree: true }) ?? [];
    anims.forEach((anim) => {
      anim.pause();
      anim.currentTime = ms;
    });
    return anims.length;
  };
  const stop = (): void => {
    frozen?.skip();
    frozen = null;
  };
  const poses = (): void => {
    document.querySelector('.tmt-poses')?.remove();
    const defs = `<defs>${sil('tmtB', BABY)}${sil('tmtM', MID)}${POSES.map((p, i) => sil(`tmtT${i}`, BODY + p)).join('')}</defs>`;
    const cell = (body: string, view = '-40 -160 260 480'): string => `<svg viewBox="${view}">${defs}<g fill="#01040b">${body}</g></svg>`;
    const list = [cell(`<g transform="translate(60 240) scale(2.4)">${shade('tmtB')}</g>`), cell(shade('tmtM')), cell(SMEAR(0)), ...POSES.map((_, i) => cell(shade(`tmtT${i}`)))];
    const box = div('tmt-poses', list.join(''));
    box.style.cssText = 'position:fixed;inset:0;z-index:200;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px;background:#9fbbe8';
    box.addEventListener('click', () => box.remove());
    document.body.append(box);
  };
  Object.assign(window, { __tmtEgg: play, __tmtIntroAt: at, __tmtIntroEnd: stop, __tmtPoses: poses });
}

// The slice picture is shared with the stylesheet through a custom property.
document.documentElement.style.setProperty('--tmt-slice', SLICE_URL);

const extras: Extras = { intro, startEggs };
export default extras;
