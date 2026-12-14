// Marvel Super Heroes extras: a comic-book opening when the visitor picks the
// theme, and, while it is on, a hammer that hangs from the pointer, a few comic
// eggs and two hidden ones. Loaded only with the theme (src/ui/themes.ts).
// Styles, including the printed-comic look, are in src/styles/msh.css.
//
// The opening (design/msh-opening-shot-list.md): a night panel with a caption, our
// caped figure's leap, an impact frame, a "WHAM!" slam, a panel cut onto our comic
// cover, and a whiteout under which the theme changes. Any click or key skips it.
//
// The pointer: a plain hammer (our own drawing) hangs from the cursor on a strap
// and swings behind it. Pressing anywhere pops a small starburst. Only with a
// mouse or pen (not touch), and never under reduced motion.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   pow      a starburst with a sound word ("POW!", "ZAP!") pops up somewhere
//   streak   speed lines sweep across with a silhouette, and a card shudders
//   caption  a yellow narrator caption slides in with a Magic joke
//   variant  a card on screen is reprinted as a halftone "variant"
// Hidden: the Konami code starts a team-up (a burst and every card hops), and
// pressing the club mark in the nav three times shows an origin-story caption.
// Test switch: ?set=msh&egg=pow (or streak, caption, variant, teamup, origin).
//
// Everything is generic comic-book language and our own drawing: no Marvel
// names, logos, symbols, costumes or characters. The silhouette is nameless.
import { club } from '../../content';
import '../../styles/msh.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';
import { radialLines, seeded, starField } from './seeded';

const html = document.documentElement;
const INK = '#1b0a0a';
const GOLD = '#ffc531';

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

// A nameless caped figure: a plain silhouette with no emblem, mask or costume details.
// Each pose is drawn on a simple rig (a head, a torso, arms and legs as rounded strokes)
// in a 200 x 200 box, feet on y = 192, facing right. lit() adds a gold rim light from
// the moon's side and paints the cape in club purple.

type Pt = readonly [number, number];
type Limb = readonly [Pt, Pt, Pt];
interface Pose {
  head: Pt;
  neck: Pt;
  hip: Pt;
  arms: readonly Limb[];
  legs: readonly Limb[];
  cape: string;
}

const SIL = '#12060c';
const CAPE = '#3b1670';

const seg = (a: Pt, b: Pt, w: number): string => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-width="${w}"/>`;
const dot = (p: Pt, r: number): string => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}"/>`;
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function bodyOf(p: Pose): string {
  const chest = mix(p.neck, p.hip, 0.42);
  let out = seg(p.neck, chest, 30) + seg(chest, p.hip, 22) + seg(p.neck, p.head, 11) + dot(p.head, 13);
  for (const [s, e, h] of p.arms) out += seg(s, e, 13) + seg(e, h, 11) + dot(h, 8);
  for (const [r, k, f] of p.legs) out += seg(r, k, 18) + seg(k, f, 13);
  return out;
}

/** A drawing lit in gold from each offset in rims, with the cape in club purple. */
function lit(cape: string, body: string, rims: readonly Pt[] = [[2.6, -2.6]], extra = ''): string {
  const copy = (d: Pt): string =>
    `<g transform="translate(${d[0]} ${d[1]})" fill="${GOLD}" stroke="${GOLD}"><path d="${cape}" stroke-width="3"/>${body}</g>`;
  return (
    `<g stroke-linecap="round" stroke-linejoin="round">${rims.map(copy).join('')}` +
    `<path d="${cape}" fill="${CAPE}" stroke="${CAPE}" stroke-width="3"/><g fill="${SIL}" stroke="${SIL}">${body}</g>${extra}</g>`
  );
}
const drawn = (p: Pose, rims?: readonly Pt[]): string => lit(p.cape, bodyOf(p), rims);

/** On the roof's edge, crouched; two cape drawings that flutter on twos. */
const CROUCH = {
  head: [124, 96], neck: [114, 108], hip: [90, 142],
  arms: [[[116, 110], [132, 130], [130, 152]], [[110, 110], [100, 132], [108, 152]]],
  legs: [[[90, 142], [124, 150], [122, 190]], [[90, 142], [86, 178], [62, 190]]],
} as const;
const CROUCH_1: Pose = { ...CROUCH, cape: 'M112 104 C84 100 54 120 34 158 C30 170 24 178 14 186 L52 186 C62 170 72 158 86 146 Z' };
const CROUCH_2: Pose = { ...CROUCH, cape: 'M112 104 C82 96 48 108 24 134 C16 144 8 150 -4 154 L26 170 C48 160 66 150 86 142 Z' };

/** Anticipation: lower, arms swung back. */
const WIND: Pose = {
  head: [128, 110], neck: [117, 120], hip: [88, 152],
  arms: [[[115, 122], [96, 134], [76, 140]], [[110, 122], [90, 140], [70, 150]]],
  legs: [[[88, 152], [126, 158], [124, 190]], [[88, 152], [82, 186], [58, 190]]],
  cape: 'M112 118 C90 116 64 132 46 164 C42 174 36 182 26 188 L50 188 C62 176 74 164 88 154 Z',
};

/** The launch: stretched up and forward, one fist leading. */
const LAUNCH: Pose = {
  head: [146, 52], neck: [134, 64], hip: [100, 108],
  arms: [[[136, 66], [156, 48], [176, 30]], [[130, 68], [110, 78], [92, 82]]],
  legs: [[[100, 108], [80, 138], [62, 168]], [[100, 108], [94, 142], [84, 176]]],
  cape: 'M130 64 C104 72 76 96 52 124 C44 134 34 142 22 146 L40 156 C60 142 80 128 102 112 Z',
};

/** The smear: the launch stretched along its path, the arm drawn three times, a trail. */
function smear(): string {
  const arms: Limb[] = [...LAUNCH.arms, [[136, 66], [152, 56], [170, 48]], [[136, 66], [148, 44], [158, 22]]];
  const trail = `<g fill="${GOLD}" opacity=".5"><path d="M98 112 L2 198 L24 200Z"/><path d="M112 94 L8 168 L20 178Z"/><path d="M88 128 L30 200 L48 200Z"/></g>`;
  return `<g transform="translate(100 100) rotate(-42) scale(1.55 .68) rotate(42) translate(-100 -100)">${trail}${lit(LAUNCH.cape, bodyOf({ ...LAUNCH, arms }))}</g>`;
}

/** At the top of the jump: knees tucked, one fist cocked, the cape billowing. */
const HANG = {
  head: [112, 64], neck: [106, 78], hip: [96, 116],
  arms: [[[110, 80], [88, 96], [102, 102]], [[104, 80], [126, 90], [146, 88]]],
  legs: [[[96, 116], [124, 126], [108, 150]], [[96, 116], [106, 142], [86, 156]]],
} as const;
const HANG_1: Pose = { ...HANG, cape: 'M104 76 C84 46 50 28 14 36 C34 48 40 62 40 80 C54 92 70 104 98 112 Z' };
const HANG_2: Pose = { ...HANG, cape: 'M104 76 C80 50 44 40 8 52 C30 60 38 76 40 92 C56 102 74 110 98 112 Z' };
const BACKLIT: readonly Pt[] = [[2.6, -2.6], [-2.6, -2.6]];

/** The punch at the camera: seen from the front, the fist foreshortened and huge. */
const PUNCH_CAPE = 'M100 68 C70 64 36 82 8 120 C30 116 40 128 32 152 C56 134 76 130 96 124 L104 124 C124 130 144 134 168 152 C160 128 170 116 192 120 C164 82 130 64 100 68 Z';
const PUNCH_BODY =
  dot([100, 54], 11) + seg([100, 62], [100, 76], 9) + seg([86, 76], [114, 76], 16) + seg([100, 76], [100, 108], 24) +
  seg([94, 108], [86, 134], 14) + seg([86, 134], [84, 156], 11) + seg([106, 108], [116, 132], 14) + seg([116, 132], [124, 150], 11) +
  seg([86, 78], [70, 94], 12) + seg([70, 94], [72, 110], 10) + dot([72, 110], 7);
const FIST =
  '<path d="M108 74 L121 79 L154 114 L96 118 Z"/>' +
  '<path d="M80 124 Q86 104 100 110 Q108 98 120 106 Q130 98 140 106 Q154 100 162 120 L164 150 Q162 176 134 176 L106 176 Q80 174 80 150 Z"/>';
const KNUCKLES = ['M100 112 L101 142', 'M120 108 L120 142', 'M140 108 L140 142', 'M86 150 Q112 140 146 150 Q152 154 148 160 Q116 158 88 162'];
const knuckles = (stroke: string): string =>
  `<g fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round">${KNUCKLES.map((d) => `<path d="${d}"/>`).join('')}</g>`;
const PUNCH = lit(PUNCH_CAPE, PUNCH_BODY, BACKLIT, `<g fill="${SIL}" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round">${FIST}</g>${knuckles(GOLD)}`);
/** The same drawing in solid gold with black edges, for the impact frame. */
const PUNCH_GOLD =
  `<g fill="${GOLD}" stroke="${GOLD}" stroke-linecap="round" stroke-linejoin="round"><path d="${PUNCH_CAPE}"/>${PUNCH_BODY}</g>` +
  `<g fill="${GOLD}" stroke="#0a0405" stroke-width="3" stroke-linejoin="round">${FIST}</g>${knuckles('#0a0405')}`;

/** The landing, for the cover: one knee down, a fist on the ground, the cape spread. */
const LAND: Pose = {
  head: [106, 110], neck: [103, 122], hip: [95, 150],
  arms: [[[108, 124], [118, 152], [116, 186]], [[98, 124], [78, 132], [56, 122]]],
  legs: [[[95, 150], [128, 152], [132, 190]], [[95, 150], [84, 184], [54, 190]]],
  cape: 'M103 120 C76 116 40 140 20 190 L58 192 C70 172 84 160 96 152 C110 160 126 168 150 190 L184 192 C168 150 136 124 104 120 Z',
};

/** The figure the eggs use (the streak egg's flyer). */
const HERO = drawn(LAUNCH);

/** A jagged starburst in a 200 x 200 box. */
function burst(points = 14, outer = 98, inner = 64, src: () => number = Math.random): string {
  const list: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = (i % 2 === 0 ? outer : inner) * (0.9 + src() * 0.14);
    const a = (Math.PI * i) / points;
    list.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`);
  }
  return list.join(' ');
}

const STAR = (word: string, fill = GOLD, src?: () => number): string => {
  const points = burst(14, 98, 64, src);
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
  <polygon points="${points}" transform="translate(7 8)" fill="${INK}"/>
  <polygon points="${points}" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  ${word ? `<text x="100" y="119" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="${word.length > 4 ? 50 : 62}" fill="#d1301c" stroke="${INK}" stroke-width="3" paint-order="stroke" transform="rotate(-6 100 100)">${word}</text>` : ''}
</svg>`;
};

/** A plain hammer, hanging by its strap at the top. Not any character's. */
const HAMMER = `<svg viewBox="0 0 34 58" aria-hidden="true">
  <defs>
    <linearGradient id="mshSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f5f9"/><stop offset=".5" stop-color="#9aa4b4"/><stop offset="1" stop-color="#4f5868"/></linearGradient>
    <linearGradient id="mshWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b57a3c"/><stop offset="1" stop-color="#5c3a18"/></linearGradient>
  </defs>
  <ellipse cx="17" cy="4.5" rx="4.6" ry="3.6" fill="none" stroke="#5c3a18" stroke-width="2"/>
  <rect x="14" y="7" width="6" height="26" rx="2" fill="url(#mshWood)" stroke="${INK}" stroke-width="1"/>
  <rect x="13" y="26" width="8" height="4" fill="${GOLD}" stroke="${INK}" stroke-width="1"/>
  <rect x="2" y="30" width="30" height="21" rx="3" fill="url(#mshSteel)" stroke="${INK}" stroke-width="1.6"/>
  <rect x="2" y="30" width="5.5" height="21" rx="2" fill="#5d6677" stroke="${INK}" stroke-width="1"/>
  <rect x="26.5" y="30" width="5.5" height="21" rx="2" fill="#5d6677" stroke="${INK}" stroke-width="1"/>
  <path d="M10 34 L24 34" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
</svg>`;

/** A comic cover or page's skyline, as dark blocks with lit windows. Drawn along the bottom of a 400-wide box. */
function skyline(base: number, windows = true): string {
  const blocks = [
    [0, 70, 120], [66, 54, 170], [116, 66, 110], [178, 50, 190], [224, 72, 130], [292, 52, 160], [340, 70, 104],
  ] as const;
  let out = '';
  for (const [x, w, h] of blocks) {
    out += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 40}" fill="#140606"/>`;
    if (!windows) continue;
    for (let wy = base - h + 12; wy < base - 8; wy += 17) {
      for (let wx = x + 8; wx < x + w - 10; wx += 14) {
        if ((wx * 7 + wy * 3) % 5 < 2) out += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="${GOLD}" opacity=".85"/>`;
      }
    }
  }
  return out;
}

/** Rays from a point, like the burst behind a cover. */
function rays(cx: number, cy: number, count: number, fill: string, opacity: number): string {
  let out = `<g fill="${fill}" opacity="${opacity}">`;
  for (let i = 0; i < count; i += 2) {
    const a0 = ((i * 360) / count) * (Math.PI / 180);
    const a1 = (((i + 1) * 360) / count) * (Math.PI / 180);
    out += `<polygon points="${cx},${cy} ${(cx + 900 * Math.cos(a0)).toFixed(0)},${(cy + 900 * Math.sin(a0)).toFixed(0)} ${(cx + 900 * Math.cos(a1)).toFixed(0)},${(cy + 900 * Math.sin(a1)).toFixed(0)}"/>`;
  }
  return `${out}</g>`;
}

const COVER = `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <radialGradient id="mshBg" cx="50%" cy="58%" r="78%"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".42" stop-color="#d1301c"/><stop offset="1" stop-color="#4f0b0e"/></radialGradient>
    <radialGradient id="mshGlow"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#ffc531" stop-opacity=".75"/><stop offset="1" stop-color="#ffc531" stop-opacity="0"/></radialGradient>
    <pattern id="mshDot" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.8" fill="#2a0707" opacity=".42"/></pattern>
    <linearGradient id="mshFade" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="mshMask"><rect width="400" height="600" fill="url(#mshFade)"/></mask>
  </defs>
  <rect width="400" height="600" fill="url(#mshBg)"/>
  ${rays(200, 340, 28, '#ffe08a', 0.2)}
  <rect width="400" height="600" fill="url(#mshDot)" mask="url(#mshMask)"/>
  <circle cx="300" cy="330" r="150" fill="url(#mshGlow)"/>
  ${skyline(560)}
  <g transform="translate(304 322) rotate(10) scale(.84)">
    <rect x="-64" y="-90" width="128" height="180" rx="10" fill="#fff3c4" stroke="${INK}" stroke-width="5"/>
    <rect x="-52" y="-78" width="104" height="156" rx="6" fill="#2b1450" stroke="${INK}" stroke-width="3"/>
    <path d="M0 -40 L28 0 L0 40 L-28 0Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
  </g>
  <g stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M10 350 L64 344"/><path d="M0 390 L52 384"/><path d="M18 430 L70 422"/></g>
  <circle cx="138" cy="470" r="150" fill="url(#mshGlow)"/>
  ${rays(138, 470, 20, '#fff6c8', 0.22)}
  <g transform="translate(4 314) scale(1.3)">${drawn(LAND)}</g>
</svg>`;

// ---- The opening --------------------------------------------------------------
// Cut like a TV anime opening (shot list: design/msh-opening-shot-list.md). Our hero is
// drawn as key poses that change on twos: a crouch on a rooftop with the city in
// layers, the wind-up, the launch, a smear; a cut to the top of the jump against the
// moon; the punch at the camera; an impact frame; the "WHAM!" with debris and shake on
// twos; a panel cut onto our cover (his landing pose) whose words slam in; a push with
// rim light and rack focus; and a whiteout, under which the page changes. Generic
// comic-book language and our own drawings only.

const W = 1600;
const H = 900;
const SAFETY_MS = 8000;
let introActive = false;

const svg = (cls: string, body: string, view = `0 0 ${W} ${H}`, fit = 'xMidYMid slice'): string =>
  `<svg class="${cls}" viewBox="${view}" preserveAspectRatio="${fit}" aria-hidden="true">${body}</svg>`;
const n = (v: number): string => v.toFixed(0);

/** Shot 1's layers, back to front. Each is its own SVG so each can pan at its own speed. */
function city(): string {
  const fit = 'xMidYMax slice';
  const stars = starField(seeded(201), 70, W, 560, [0.8, 2.2]);
  const sky = svg(
    'msh-i-l0',
    `<defs>
      <linearGradient id="mshCSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b2c"/><stop offset=".7" stop-color="#3a1950"/><stop offset="1" stop-color="#6e2449"/></linearGradient>
      <radialGradient id="mshCHalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
      <pattern id="mshCDot" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.2" fill="#fff3c4" opacity=".1"/></pattern>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#mshCSky)"/><rect width="${W}" height="${H}" fill="url(#mshCDot)"/>
    <g fill="#fff3c4" opacity=".8">${stars}</g>
    <circle cx="1060" cy="210" r="300" fill="url(#mshCHalo)"/><circle cx="1060" cy="210" r="104" fill="#fff3c4"/>
    <g fill="#ecd9a6" opacity=".6"><circle cx="1030" cy="190" r="16"/><circle cx="1092" cy="236" r="11"/><circle cx="1076" cy="168" r="7"/></g>`,
    undefined,
    fit,
  );

  const r1 = seeded(202);
  let far = '';
  for (let x = -140; x < W + 160; ) {
    const w = 50 + r1() * 60;
    const h = 200 + r1() * 240;
    far += `<rect x="${n(x)}" y="${n(720 - h)}" width="${n(w)}" height="${n(h + 200)}"/>`;
    if (r1() < 0.3) far += `<rect x="${n(x + w / 2 - 2)}" y="${n(720 - h - 40 - r1() * 30)}" width="4" height="70"/>`;
    x += w + r1() * 14 - 4;
  }
  const farSvg = svg(
    'msh-i-l1',
    `<defs><linearGradient id="mshCHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e2449" stop-opacity="0"/><stop offset="1" stop-color="#6e2449" stop-opacity=".85"/></linearGradient></defs>
    <g fill="#2a1c56">${far}</g><rect y="420" width="${W}" height="480" fill="url(#mshCHaze)"/>`,
    undefined,
    fit,
  );

  const r2 = seeded(203);
  let near = '';
  let lights = '';
  for (let x = -160; x < W + 180; ) {
    const w = 100 + r2() * 80;
    const h = 150 + r2() * 200;
    const top = 820 - h;
    near += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h + 120)}"/>`;
    for (let wy = top + 16; wy < 800; wy += 24) {
      for (let wx = x + 12; wx < x + w - 16; wx += 20) {
        if (r2() < 0.26) lights += `<rect x="${n(wx)}" y="${n(wy)}" width="9" height="12" opacity="${(0.45 + r2() * 0.5).toFixed(2)}"/>`;
      }
    }
    x += w + 6 + r2() * 26;
  }
  const nearSvg = svg('msh-i-l2', `<g fill="#160b2b">${near}</g><g fill="${GOLD}">${lights}</g>`, undefined, fit);

  // The rooftop, the hero on its edge, and the dust he kicks up.
  const r3 = seeded(204);
  let dust = '';
  for (let i = 0; i < 9; i++) {
    dust += `<circle cx="${n(900 + r3() * 90)}" cy="${n(620 + r3() * 14)}" r="${n(10 + r3() * 16)}" style="--dx:${n(-120 + r3() * 90)}px"/>`;
  }
  const actor =
    `<svg x="710" y="340" width="300" height="300" viewBox="0 0 200 200" overflow="visible"><g class="msh-i-actor">` +
    `<g class="k k-a"><g class="f1">${drawn(CROUCH_1)}</g><g class="f2">${drawn(CROUCH_2)}</g></g>` +
    `<g class="k k-b">${drawn(WIND)}</g>` +
    `<g class="k k-c">${drawn(LAUNCH)}</g>` +
    `<g class="k k-d">${smear()}</g>` +
    `</g></svg>`;
  const roof = svg(
    'msh-i-l3',
    `<path d="M640 628 L${W + 200} 628 L${W + 200} ${H + 40} L640 ${H + 40} Z" fill="#0b0510"/>
    <rect x="640" y="616" width="${W + 200 - 640}" height="16" fill="#140a1e"/>
    <path d="M640 616 L${W + 200} 616" stroke="${GOLD}" stroke-width="3" opacity=".75"/>
    <g fill="#0b0510" stroke="#0b0510" stroke-width="8"><path d="M1290 616 L1300 520 M1390 616 L1380 520 M1300 560 L1380 560"/><rect x="1272" y="430" width="136" height="96" rx="8"/><path d="M1262 432 L1340 380 L1418 432 Z" stroke-linejoin="round"/></g>
    <path d="M1409 440 L1409 520" stroke="${GOLD}" stroke-width="3" opacity=".6"/>
    <path d="M1500 616 L1500 420 M1480 470 L1520 470 M1486 510 L1514 510" stroke="#0b0510" stroke-width="7"/>
    <circle class="msh-i-blink" cx="1500" cy="414" r="7" fill="#ff3b3b"/>
    <g class="msh-i-dust" fill="#c9b8e6">${dust}</g>
    ${actor}`,
    undefined,
    fit,
  );

  const r4 = seeded(205);
  let wisps = '';
  for (let i = 0; i < 5; i++) {
    const y = 60 + r4() * 260;
    wisps += `<ellipse cx="${n(200 + i * 330 + r4() * 120)}" cy="${n(y)}" rx="${n(160 + r4() * 160)}" ry="${n(14 + r4() * 14)}"/>`;
  }
  const cloud = svg('msh-i-l4', `<g fill="#2a1a4c" opacity=".75">${wisps}</g>`, undefined, fit);

  const r5 = seeded(206);
  let streaks = '';
  for (let i = 0; i < 16; i++) {
    const x = 760 + r5() * 900;
    const y = 80 + r5() * 560;
    const len = 160 + r5() * 260;
    streaks += `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x - len * 0.74)}" y2="${n(y + len * 0.67)}" stroke-width="${(2 + r5() * 5).toFixed(1)}"/>`;
  }
  const speed = svg('msh-i-speed', `<g stroke="#fff3c4" stroke-linecap="round" opacity=".8">${streaks}</g>`, undefined, fit);

  return sky + farSvg + nearSvg + roof + cloud + speed;
}

/** Shot 2: the top of the jump, against a huge moon, with clouds falling past. */
function apex(): string {
  const moon = svg(
    'msh-i-moon',
    `<defs>
      <linearGradient id="mshASky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0922"/><stop offset="1" stop-color="#2d1452"/></linearGradient>
      <radialGradient id="mshAHalo"><stop offset=".55" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#mshASky)"/>
    <g fill="#fff3c4" opacity=".7">${starField(seeded(211), 60, W, H, [0.8, 2])}</g>
    <circle cx="800" cy="470" r="520" fill="url(#mshAHalo)"/><circle cx="800" cy="470" r="330" fill="#fff3c4"/>
    <g fill="#ecd9a6" opacity=".55"><circle cx="700" cy="380" r="46"/><circle cx="900" cy="560" r="30"/><circle cx="880" cy="330" r="18"/><circle cx="640" cy="590" r="22"/></g>`,
  );
  const r = seeded(212);
  let clouds = '';
  for (let i = 0; i < 9; i++) {
    clouds += `<ellipse cx="${n(r() * W)}" cy="${n(r() * 1800)}" rx="${n(180 + r() * 260)}" ry="${n(22 + r() * 22)}"/>`;
  }
  const cloudSvg = svg('msh-i-clouds', `<g fill="#241544" opacity=".8">${clouds}</g>`, `0 0 ${W} 1800`);
  const hero = `<svg class="msh-i-rise" viewBox="0 0 200 200" aria-hidden="true"><g class="f1">${drawn(HANG_1, BACKLIT)}</g><g class="f2">${drawn(HANG_2, BACKLIT)}</g></svg>`;
  return moon + cloudSvg + hero;
}

/** Shots 3 and 5 share the comic burst behind. */
const RAYS = `<svg class="msh-i-rays" viewBox="-900 -900 1800 1800" aria-hidden="true">${rays(0, 0, 36, '#ffd36a', 0.28)}</svg>`;

function debris(): string {
  const r = seeded(221);
  let out = '';
  for (let i = 0; i < 22; i++) {
    const a = r() * Math.PI * 2;
    const d = 420 + r() * 520;
    const x = 800 + Math.cos(a) * (40 + r() * 60);
    const y = 450 + Math.sin(a) * (30 + r() * 50);
    const s = 10 + r() * 22;
    const pts = [0, 1, 2].map((k) => {
      const b = a + k * 2.2 + r() * 0.6;
      return `${n(x + Math.cos(b) * s)},${n(y + Math.sin(b) * s * 0.8)}`;
    });
    const fill = r() < 0.5 ? '#1b0a0a' : r() < 0.5 ? GOLD : '#fff3c4';
    out += `<polygon points="${pts.join(' ')}" fill="${fill}" style="--dx:${n(Math.cos(a) * d)}px;--dy:${n(Math.sin(a) * d)}px;--r:${n(-300 + r() * 600)}deg"/>`;
  }
  return out;
}

function introMarkup(): string {
  const lines = radialLines(seeded(101), 48, { w: W, h: H, inner: [240, 440], weight: [2, 9] });
  const ink = radialLines(seeded(103), 52, { w: W, h: H, inner: [200, 420], weight: [3, 12] });
  const punch = (cls: string, body: string): string => `<svg class="msh-i-punch ${cls}" viewBox="0 0 200 200" aria-hidden="true">${body}</svg>`;
  return (
    `<div class="msh-i-c1">${city()}<span class="msh-i-cap"></span></div>` +
    `<div class="msh-i-c2">${apex()}</div>` +
    `<div class="msh-i-c3">${RAYS}${svg('msh-i-lines', lines)}${punch('', PUNCH)}</div>` +
    `<div class="msh-i-impact">${svg('msh-i-lines ink', ink)}${punch('ink', PUNCH_GOLD)}</div>` +
    `<div class="msh-i-c5">${RAYS}` +
    svg('msh-i-rings', `<g fill="none" stroke="#fff3c4" stroke-width="10"><circle cx="800" cy="450" r="40"/><circle cx="800" cy="450" r="40"/></g>`) +
    svg('msh-i-debris', debris()) +
    `<div class="msh-i-pow">${STAR('WHAM!', GOLD, seeded(97))}</div></div>` +
    `<div class="msh-i-cover"><div class="msh-book"><div class="msh-front">${COVER}
      <span class="msh-issue">Issue #1</span>
      <span class="msh-free">Free</span>
      <b class="msh-title"></b>
      <span class="msh-tag">Shuffle up. Draw seven.</span>
      <span class="msh-when"></span>
    </div></div></div>` +
    `<div class="msh-i-flash"></div>`
  );
}

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = div('msh-intro', introMarkup());
  // Words that officers can change go in as text, never as markup.
  root.querySelector('.msh-title')!.textContent = club.name;
  const days = club.nights.map((n) => `${n.day}s`).join(' and ');
  const when = [days, club.nights[0]?.time, club.city].filter(Boolean).join(' · ');
  root.querySelector('.msh-when')!.textContent = when;
  root.querySelector('.msh-i-cap')!.textContent = [club.city, club.nights[0]?.time].filter(Boolean).join('. ') || 'Meanwhile...';
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.msh-i-flash')!;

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

  // The whiteout fills the screen: change the page under it, then fade the light.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'msh-i-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'msh-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}


// ---- The hammer ---------------------------------------------------------------

function startHammer(): () => void {
  // A hammer on a pointer only makes sense with a pointer: not on touch screens.
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};

  const el = div('msh-hammer', HAMMER);
  document.body.append(el);
  let px = 0; // the pointer
  let py = 0;
  let x = 0; // where the strap hangs, trailing the pointer
  let y = 0;
  let angle = 0;
  let spin = 0;
  let raf = 0;
  let placed = false;
  let lastSpark = 0;

  const frame = (): void => {
    raf = 0;
    const dx = px - x;
    const dy = py - y;
    x += dx * 0.32;
    y += dy * 0.32;
    // The head lags behind the move: pointer going right swings it left, then it settles.
    const target = Math.max(-62, Math.min(62, dx * 1.25));
    spin += (target - angle) * 0.16;
    spin *= 0.78;
    angle += spin;
    el.style.transform = `translate3d(${(x + 12 - 23).toFixed(1)}px, ${(y + 14 - 5.5).toFixed(1)}px, 0) rotate(${angle.toFixed(2)}deg)`;
    el.classList.toggle('hot', Math.abs(dx) + Math.abs(dy) > 38);
    if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3 || Math.abs(spin) > 0.05 || Math.abs(angle) > 0.1) raf = requestAnimationFrame(frame);
    else el.classList.remove('hot');
  };
  const kick = (): void => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  const onMove = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') return;
    px = e.clientX;
    py = e.clientY;
    if (!placed) {
      placed = true;
      x = px;
      y = py;
      el.classList.add('on');
    }
    kick();
  };
  const onDown = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastSpark < 150) return;
    lastSpark = now;
    const spark = div('msh-spark', STAR(''));
    spark.style.left = `${e.clientX}px`;
    spark.style.top = `${e.clientY}px`;
    document.body.append(spark);
    window.setTimeout(() => spark.remove(), 420);
  };
  const onLeave = (): void => el.classList.remove('on');
  const onEnter = (): void => {
    if (placed) el.classList.add('on');
  };
  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerdown', onDown, { passive: true });
  html.addEventListener('mouseleave', onLeave);
  html.addEventListener('mouseenter', onEnter);

  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerdown', onDown);
    html.removeEventListener('mouseleave', onLeave);
    html.removeEventListener('mouseenter', onEnter);
    el.remove();
    document.querySelectorAll('.msh-spark').forEach((node) => node.remove());
  };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'pow' | 'streak' | 'caption' | 'variant' | 'teamup' | 'origin';
const EGGS: Egg[] = ['pow', 'streak', 'caption', 'variant', 'teamup', 'origin'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`msh-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

/** A card the visitor can see right now. */
function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

const WORDS = ['POW!', 'ZAP!', 'WHAM!', 'BAM!', 'KRAK!', 'ZOOM!'];

function pow(): void {
  hold(2100);
  const node = layer('msh-pow', STAR(pick(WORDS)), 2100);
  node.style.setProperty('--x', `${rand(16, 84).toFixed(1)}vw`);
  node.style.setProperty('--y', `${rand(30, 72).toFixed(1)}vh`);
  node.style.setProperty('--r', `${rand(-14, 14).toFixed(1)}deg`);
}

function streak(): void {
  hold(2400);
  const lines = Array.from({ length: 12 }, () => {
    const c = pick(['#ffc531', '#fff3c4', '#ff7a45']);
    return `<i style="--y:${rand(8, 92).toFixed(1)}vh;--w:${rand(18, 46).toFixed(0)}vw;--d:${rand(0, 0.5).toFixed(2)}s;--c:${c}"></i>`;
  }).join('');
  const flyer = `<span class="msh-flyer" style="--fy:${rand(24, 66).toFixed(0)}vh"><svg viewBox="0 0 200 200" aria-hidden="true">${HERO}</svg></span>`;
  layer('msh-speed', lines + flyer, 2300);
  const cards = visibleCards();
  const card = cards.length > 0 ? pick(cards) : null;
  if (card) {
    card.classList.add('msh-shake');
    window.setTimeout(() => card.classList.remove('msh-shake'), 1500);
  }
}

const CAPTIONS = [
  'Meanwhile, someone is still shuffling.',
  'Next issue: someone topdecks a land.',
  'To be continued...',
  'Meanwhile, at the table...',
  'Our hero draws seven and keeps all of them.',
];

function caption(text?: string): void {
  hold(4100);
  const node = layer('msh-cap', '', 4100);
  node.textContent = text ?? pick(CAPTIONS); // text, never markup: the origin line carries officer-edited words
}

function variant(): void {
  const cards = visibleCards();
  if (cards.length === 0) {
    caption('Variant cover. Look closer.');
    return;
  }
  hold(3300);
  const card = pick(cards);
  card.classList.add('msh-variant');
  window.setTimeout(() => card.classList.remove('msh-variant'), 3200);
}

function teamup(): void {
  hold(2900);
  visibleCards().forEach((card, i) => {
    card.style.setProperty('--i', String(i));
    card.classList.add('msh-hop');
    window.setTimeout(() => card.classList.remove('msh-hop'), 1800);
  });
  layer('msh-team', '<span>Team-up!</span>', 2400);
}

function origin(): void {
  const night = club.nights[0];
  caption(night ? `Every hero has an origin story. Ours is a ${night.day} at ${night.venue}.` : 'Every hero has an origin story.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'pow':
      pow();
      break;
    case 'streak':
      streak();
      break;
    case 'caption':
      caption();
      break;
    case 'variant':
      variant();
      break;
    case 'teamup':
      teamup();
      break;
    case 'origin':
      origin();
      break;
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
  const stopHammer = startHammer();

  const schedule = (ms: number): void => {
    timer = window.setTimeout(tick, ms);
  };
  const tick = (): void => {
    if (stopped) return;
    if (!canPlay()) return schedule(EGG_RETRY_MS);
    const pool: Egg[] = ['pow', 'pow', 'streak', 'caption', 'caption', 'variant'];
    const choices = pool.filter((e) => e !== last);
    last = pick(choices);
    play(last);
    schedule(EGG_EVERY_MS);
  };

  // Hidden ways in.
  let typed: string[] = [];
  const onKey = (e: KeyboardEvent): void => {
    typed = [...typed, e.key.toLowerCase()].slice(-KONAMI.length);
    if (typed.length === KONAMI.length && typed.every((k, i) => k === KONAMI[i])) {
      typed = [];
      if (canPlay()) teamup();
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
    stopHammer();
    document.querySelectorAll('.msh-egg').forEach((node) => node.remove());
    document.querySelectorAll('.msh-variant, .msh-shake, .msh-hop').forEach((card) => card.classList.remove('msh-variant', 'msh-shake', 'msh-hop'));
    busy = false;
  };
}

// Development only: play an egg at a chosen moment (window.__mshEgg('pow')), or
// freeze the opening at a moment to look at one frame: __mshIntroAt(1500), then
// __mshIntroEnd(). __mshPoses() shows every key pose side by side (click to close).
if (import.meta.env.DEV) {
  let frozen: { skip: () => void } | null = null;
  const at = (ms: number): number => {
    if (!document.querySelector('.msh-intro')) frozen = intro(() => {});
    const anims = document.querySelector('.msh-intro')?.getAnimations({ subtree: true }) ?? [];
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
    document.querySelector('.msh-poses')?.remove();
    const list = [drawn(CROUCH_1), drawn(CROUCH_2), drawn(WIND), drawn(LAUNCH), smear(), drawn(HANG_1, BACKLIT), drawn(HANG_2, BACKLIT), PUNCH, PUNCH_GOLD, drawn(LAND)];
    const box = div('msh-poses', list.map((p) => `<svg viewBox="-20 -20 240 240">${p}</svg>`).join(''));
    box.style.cssText = 'position:fixed;inset:0;z-index:200;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px;background:#2d1452';
    box.addEventListener('click', () => box.remove());
    document.body.append(box);
  };
  Object.assign(window, { __mshEgg: play, __mshIntroAt: at, __mshIntroEnd: stop, __mshPoses: poses });
}

const extras: Extras = { intro, startEggs };
export default extras;
