// Secrets of Strixhaven extras: an owl-post opening when the visitor picks the
// theme, and, while it is on, a few school eggs and two hidden ones. Loaded only
// with the theme (src/ui/themes.ts). Styles, including the notebook look, are in
// src/styles/sos.css.
//
// The opening (design/sos-opening-shot-list.md, about 5.1 s): our student, up late in
// a tower study, writes a spell with a quill; the page inks its circle; the student
// springs up and strikes (key poses and a smear); an impact frame; the spell erupts
// (books flap away, pages swirl, sparks spiral); a page inks "Welcome, new student."
// and the club's name and nights; a warm whiteout, under which the page changes. Any
// click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   owl      an owl crosses the screen
//   ink      an ink blot spreads and dries
//   fractal  a fractal blooms from a bottom corner, branch by branch
//   paint    bright paint sweeps across in arcs
//   books    books flap across like birds
//   quiz     a pop quiz on an index card, a real Commander rules question, with
//            the answer a beat later
// Hidden: the Konami code sets off finals-week fireworks, and pressing the club
// mark in the nav three times shows "office hours" built from the first night.
// Test switch: ?set=sos&egg=owl (or ink, fractal, paint, books, quiz, finals, office).
//
// Everything is our own drawing and generic school imagery: no set symbol, card
// art, logo or typeface from the set.
import { club } from '../../content';
import '../../styles/sos.css';
import type { Extras } from '../themes';
import { bodyOf, lit, type Limb, type Look, type Pose, type Pt } from './rig';
import { radialLines, seeded, starField } from './seeded';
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

/** The five pairs of colors the sparks and fireworks use. */
const PAIRS: Array<[string, string]> = [
  ['#fdf8ea', '#2a2f4f'], // ink and paper
  ['#4b8cff', '#ff5a3c'], // sea and fire
  ['#3fae5a', '#3b2140'], // swamp and shade
  ['#ff7a3c', '#f6e7bf'], // flame and sandstone
  ['#2fd59a', '#4b8cff'], // growth and number
];

// ---- Our own drawings ---------------------------------------------------------

/** An owl in flight, wings out, in a 140 x 90 box. The wings flap from (70, 44). */
const OWL = (letter = true): string => `<svg viewBox="0 0 140 90" aria-hidden="true">
  <g fill="#141a38" stroke="#c9d6ff" stroke-width="1.4" stroke-opacity=".5">
    <g class="sos-wing sos-wing-l"><path d="M68 42 C56 24 34 16 10 20 C6 21 4 25 8 27 C4 29 4 33 9 34 C5 36 6 40 11 41 C8 44 10 47 15 47 C30 50 46 52 60 52Z"/></g>
    <g class="sos-wing sos-wing-r"><path d="M72 42 C84 24 106 16 130 20 C134 21 136 25 132 27 C136 29 136 33 131 34 C135 36 134 40 129 41 C132 44 130 47 125 47 C110 50 94 52 80 52Z"/></g>
    <ellipse cx="70" cy="52" rx="15" ry="19"/>
    <path d="M58 22 C58 14 64 12 66 20 L74 20 C76 12 82 14 82 22 C84 30 80 38 70 40 C60 38 56 30 58 22Z"/>
  </g>
  <circle cx="65" cy="27" r="3.6" fill="#ffd681"/><circle cx="75" cy="27" r="3.6" fill="#ffd681"/>
  <path d="M70 30 L67.5 34 L72.5 34Z" fill="#d9a441"/>
  ${letter ? '<rect x="62" y="66" width="18" height="12" rx="1.5" fill="#f1e6cc" stroke="#141a38"/><path d="M62 66 L71 73 L80 66" fill="none" stroke="#141a38"/>' : ''}
</svg>`;

/** A castle skyline at the bottom of the sky: towers, pointed roofs, a few lit windows. */
const CASTLE = `<svg class="sos-castle" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 400 L0 300 C200 280 360 310 520 290 C700 268 900 300 1100 280 C1300 262 1460 290 1600 276 L1600 400Z" fill="#070a1e"/>
  <g fill="#0b0f2a">
    <rect x="560" y="170" width="480" height="140"/>
    <rect x="600" y="110" width="70" height="200"/><path d="M590 112 L635 30 L680 112Z"/>
    <rect x="770" y="70" width="80" height="240"/><path d="M758 72 L810 -20 L862 72Z"/>
    <rect x="940" y="120" width="64" height="190"/><path d="M930 122 L972 44 L1014 122Z"/>
    <rect x="480" y="210" width="90" height="100"/><path d="M470 212 L525 150 L580 212Z"/>
    <rect x="1030" y="200" width="100" height="110"/><path d="M1020 202 L1080 136 L1140 202Z"/>
  </g>
  <g fill="#ffd681">
    <rect x="624" y="150" width="10" height="16" rx="5"/><rect x="800" y="120" width="12" height="18" rx="6"/><rect x="964" y="160" width="10" height="16" rx="5"/>
    <rect x="700" y="230" width="10" height="14" rx="5"/><rect x="880" y="240" width="10" height="14" rx="5"/><rect x="510" y="250" width="9" height="13" rx="4"/>
    <rect x="1070" y="240" width="9" height="13" rx="4"/>
  </g>
</svg>`;

/** A flying book: two covers that flap around the spine at (50, 40). */
const BOOK = (cover: string): string => `<svg viewBox="0 0 100 70" aria-hidden="true">
  <g class="sos-cover sos-cover-l"><path d="M50 40 L8 26 L10 52 L50 62Z" fill="${cover}" stroke="#141a38" stroke-width="2"/><path d="M50 42 L14 30 L15 49 L50 58Z" fill="#fbf7ec"/></g>
  <g class="sos-cover sos-cover-r"><path d="M50 40 L92 26 L90 52 L50 62Z" fill="${cover}" stroke="#141a38" stroke-width="2"/><path d="M50 42 L86 30 L85 49 L50 58Z" fill="#fbf7ec"/></g>
</svg>`;

// ---- The opening --------------------------------------------------------------
// Cut like a TV anime opening (shot list: design/sos-opening-shot-list.md). Our student,
// up late in a tower study, writes a spell with a quill and it comes alive: the study
// (the writing hand and the candle swap on twos, an owl glides past outside), the page
// inking its circle, the student springing up and striking (key poses, a smear), an
// impact frame, the spell erupting (books flap away, pages swirl, sparks spiral, shake on
// twos), a page that inks the club's welcome, and a warm whiteout under which the page
// changes. Our own drawings and generic school imagery only.

const W = 1600;
const H = 900;
const SAFETY_MS = 8000;
let introActive = false;

const svg = (cls: string, body: string, view = `0 0 ${W} ${H}`, fit = 'xMidYMid slice'): string =>
  `<svg class="${cls}" viewBox="${view}" preserveAspectRatio="${fit}" aria-hidden="true">${body}</svg>`;
const n = (v: number): string => v.toFixed(0);

// ---- Our student --------------------------------------------------------------
// A plain hooded robe in club purple (no crest, scarf or house colors) and a quill.
// Rim-lit gold by the candle and blue by the moon.

const LOOK: Look = { sil: '#0b0e22', cloth: '#3b1670', rims: [[[2.6, -2.2], '#ffd681'], [[-2.4, -1.6], '#9fb6ff']] };
const INK = '#1d2347';
const INKED: Look = { sil: INK, cloth: INK, rims: [] };

/** A quill in the hand at h, pointing along deg. */
const quill = (h: Pt, deg: number): string =>
  `<g transform="translate(${h[0]} ${h[1]}) rotate(${deg})"><path d="M-4 0 C4 -6 20 -11 36 -10 C26 -4 12 1 -4 0Z" fill="#f3ecd8" stroke="#c9b98f" stroke-width="1"/><path d="M-4 0 L-12 2" stroke="#1d2347" stroke-width="2.4"/></g>`;

interface Drawn {
  pose: Pose;
  cloth: readonly string[];
  quill: readonly [Pt, number];
}
const draw = (d: Drawn, look = LOOK): string => lit(d.cloth, bodyOf(d.pose), look, quill(d.quill[0], d.quill[1]));

/** At the desk, writing: two drawings of the hand that swap on twos. */
const SEATED = {
  head: [96, 58], neck: [96, 72], hip: [90, 130],
  legs: [[[90, 130], [124, 134], [124, 180]], [[90, 130], [118, 140], [114, 182]]],
} as const;
const SEAT_CLOTH = [
  'M84 66 C74 98 72 132 78 162 L132 162 C128 146 120 138 104 130 C104 110 106 88 106 70 Z',
  'M84 62 C80 42 96 34 108 42 C114 50 112 62 106 68 L88 74 Z',
];
const WRITE_1: Drawn = {
  pose: { ...SEATED, arms: [[[100, 76], [118, 102], [140, 112]], [[94, 78], [112, 108], [130, 118]]] },
  cloth: SEAT_CLOTH,
  quill: [[140, 112], -60],
};
const WRITE_2: Drawn = {
  pose: { ...SEATED, arms: [[[100, 76], [120, 100], [146, 108]], [[94, 78], [112, 108], [130, 118]]] },
  cloth: SEAT_CLOTH,
  quill: [[146, 108], -50],
};

/** Springing up, quill raised high: the held anticipation. */
const RAISE: Drawn = {
  pose: {
    head: [104, 40], neck: [102, 54], hip: [96, 112],
    arms: [[[104, 58], [122, 36], [134, 14]], [[98, 58], [84, 80], [78, 100]]],
    legs: [[[96, 112], [110, 150], [112, 190]], [[96, 112], [86, 150], [80, 190]]],
  },
  cloth: ['M88 50 C78 90 70 150 64 190 L134 190 C126 150 116 110 110 54 Z', 'M90 46 C86 26 104 20 114 28 C118 36 116 48 110 54 L94 58 Z'],
  quill: [[134, 14], -80],
};

/** The strike: a lunge, the quill thrust forward at the camera's side. */
const STRIKE: Drawn = {
  pose: {
    head: [118, 52], neck: [110, 64], hip: [90, 116],
    arms: [[[112, 66], [140, 76], [166, 92]], [[104, 68], [80, 74], [60, 68]]],
    legs: [[[90, 116], [124, 140], [134, 190]], [[90, 116], [70, 152], [46, 190]]],
  },
  cloth: ['M100 60 C86 92 66 140 28 188 L80 190 C96 162 108 142 120 132 C112 110 110 84 112 64 Z', 'M104 56 C102 36 120 30 130 40 C134 48 130 58 122 62 L106 66 Z'],
  quill: [[166, 92], 30],
};

/** The smear between them: the arm drawn three times along its sweep, with a trail. */
function smear(): string {
  const arms: Limb[] = [...STRIKE.pose.arms, [[112, 66], [134, 50], [156, 40]], [[112, 66], [130, 36], [146, 14]]];
  const trail = `<path d="M150 6 C186 26 196 60 170 98 C178 62 168 34 140 18 Z" fill="#ffd681" opacity=".55"/>`;
  return `<g transform="translate(100 100) scale(1.12 .94) translate(-100 -100)">${trail}${lit(STRIKE.cloth, bodyOf({ ...STRIKE.pose, arms }), LOOK, quill([166, 92], 30))}</g>`;
}

// ---- The scenes ---------------------------------------------------------------

/** Shelves of book spines between x0 and x1, from seeded heights and colors. */
function shelves(rand: () => number, x0: number, x1: number): string {
  const colors = ['#3b2140', '#23356b', '#5a1f2a', '#1f3b33', '#4a3a1a', '#2a2f4f'];
  let out = '';
  for (const top of [150, 310, 470]) {
    out += `<rect x="${x0 - 10}" y="${top + 136}" width="${x1 - x0 + 20}" height="14" fill="#1a1430"/>`;
    for (let x = x0; x < x1 - 14; ) {
      const w = 14 + rand() * 20;
      const h = 90 + rand() * 44;
      const c = colors[Math.floor(rand() * colors.length)]!;
      out += `<rect x="${n(x)}" y="${n(top + 136 - h)}" width="${n(w - 2)}" height="${n(h)}" fill="${c}"/>`;
      if (rand() < 0.5) out += `<rect x="${n(x + 2)}" y="${n(top + 146 - h)}" width="${n(w - 6)}" height="3" fill="#c9a23f" opacity=".6"/>`;
      x += w + (rand() < 0.1 ? 18 : 0);
    }
  }
  return out;
}

const WINDOW = 'M560 640 L560 300 A240 240 0 0 1 1040 300 L1040 640 Z';
const CASTLE_G = `<g transform="translate(400 420) scale(.5)">${CASTLE.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;

function study(): string {
  const stars = starField(seeded(301), 40, 480, 340, [0.8, 2]);
  const owl = OWL(false).replace('<svg ', '<svg x="1060" y="160" width="110" height="71" ');
  const student =
    `<svg x="620" y="430" width="300" height="300" viewBox="0 0 200 200" overflow="visible">` +
    `<g class="f1">${draw(WRITE_1)}</g><g class="f2">${draw(WRITE_2)}</g></svg>`;
  return svg(
    'sos-i-study',
    `<defs>
      <linearGradient id="sosISky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1238"/><stop offset="1" stop-color="#2b4282"/></linearGradient>
      <radialGradient id="sosICandle"><stop offset="0" stop-color="#ffd681" stop-opacity=".55"/><stop offset="1" stop-color="#ffd681" stop-opacity="0"/></radialGradient>
      <clipPath id="sosIWin"><path d="${WINDOW}"/></clipPath>
    </defs>
    <rect width="${W}" height="${H}" fill="#0c1028"/>
    <g clip-path="url(#sosIWin)">
      <rect x="560" y="60" width="480" height="580" fill="url(#sosISky)"/>
      <g transform="translate(560 60)" fill="#fff" opacity=".85">${stars}</g>
      <circle cx="930" cy="250" r="56" fill="#fff6d8"/><circle cx="930" cy="250" r="96" fill="#fff6d8" opacity=".14"/>
      ${CASTLE_G}
      <g class="sos-i-owl">${owl}</g>
    </g>
    <g fill="none" stroke="#1a1f3d"><path d="${WINDOW}" stroke-width="22"/><path d="M800 64 L800 640 M560 470 L1040 470" stroke-width="12"/></g>
    <path d="M560 700 L1040 700 L1220 900 L420 900 Z" fill="#9fb6ff" opacity=".06"/>
    ${shelves(seeded(302), 40, 480)}${shelves(seeded(303), 1120, 1560)}
    <rect y="700" width="${W}" height="200" fill="#080a1c"/>
    <g fill="#120c24"><path d="M738 560 L746 560 L746 700 L738 700 Z"/><rect x="690" y="620" width="96" height="10"/><path d="M700 630 L700 700 M776 630 L776 700" stroke="#120c24" stroke-width="8"/></g>
    <circle cx="1084" cy="540" r="170" fill="url(#sosICandle)"/>
    <g fill="#120c24"><rect x="790" y="604" width="340" height="16"/><path d="M806 620 L806 700 M1114 620 L1114 700" stroke="#120c24" stroke-width="12"/></g>
    <path d="M830 604 L900 590 L980 604 Z" fill="#e9dfc6" opacity=".8"/>
    <rect x="1072" y="556" width="18" height="48" rx="3" fill="#efe3c4"/><rect x="1062" y="600" width="38" height="6" rx="3" fill="#8a6a2c"/>
    <g class="f1"><path d="M1081 524 C1072 538 1074 552 1081 556 C1089 552 1090 538 1081 524 Z" fill="#ffd681"/></g>
    <g class="f2"><path d="M1083 520 C1071 536 1075 552 1081 556 C1090 551 1089 536 1083 520 Z" fill="#ffe7a8"/></g>
    ${student}`,
    undefined,
    'xMidYMax slice',
  );
}

/** Shot 2: the notebook page, the spell circle inking itself in, then glowing gold.
 *  Without paper, only the glowing circle: shot 5's spell rushing at the camera. */
function page(paper = true): string {
  const r = seeded(311);
  let ruled = '';
  for (let y = 70; y < H; y += 44) ruled += `<path d="M0 ${y} L${W} ${y}"/>`;
  const cx = 860;
  const cy = 450;
  const star = [0, 1, 2, 3, 4].map((k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI * 2) / 5;
    return `${n(cx + Math.cos(a) * 236)},${n(cy + Math.sin(a) * 236)}`;
  });
  const dots = PAIRS.map(([a, b], k) => {
    const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    return `<circle cx="${n(cx + Math.cos(ang) * 236)}" cy="${n(cy + Math.sin(ang) * 236)}" r="22" fill="${a}" stroke="${b}" stroke-width="6" style="--t:${(1.42 + k * 0.03).toFixed(2)}s" class="sos-i-dot"/>`;
  }).join('');
  // A ring of random strokes between the circles: not any real script.
  let marks = '';
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const x = cx + Math.cos(a) * 270;
    const y = cy + Math.sin(a) * 270;
    const d = `M${n(x + (r() - 0.5) * 10)} ${n(y + (r() - 0.5) * 10)} l${n((r() - 0.5) * 18)} ${n((r() - 0.5) * 18)} l${n((r() - 0.5) * 14)} ${n((r() - 0.5) * 14)}`;
    marks += `<path d="${d}" pathLength="1" style="--t:${(1.28 + (i / 36) * 0.18).toFixed(2)}s"/>`;
  }
  const sigil = (cls: string): string =>
    `<g class="${cls}" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="${cx}" cy="${cy}" r="300" pathLength="1" style="--t:1.1s" stroke-width="7"/>
      <circle cx="${cx}" cy="${cy}" r="236" pathLength="1" style="--t:1.18s" stroke-width="5"/>
      <polygon points="${star.join(' ')}" pathLength="1" style="--t:1.24s" stroke-width="5"/>
      <circle cx="${cx}" cy="${cy}" r="84" pathLength="1" style="--t:1.34s" stroke-width="5"/>
      <g stroke-width="4">${marks}</g>
    </g>`;
  if (!paper) return svg('sos-i-spell', `<g class="sos-i-gold">${sigil('')}</g>${dots}`);
  return svg(
    'sos-i-page',
    `<defs><radialGradient id="sosIGlow" cx="70%" cy="40%" r="80%"><stop offset="0" stop-color="#ffd681" stop-opacity=".25"/><stop offset="1" stop-color="#0c1028" stop-opacity=".55"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="#fbf7ec"/>
    <g stroke="#23356b" stroke-opacity=".16" stroke-width="2">${ruled}</g>
    <path d="M300 0 L300 ${H}" stroke="#d2434a" stroke-opacity=".5" stroke-width="3"/>
    ${sigil('sos-i-ink')}
    <g class="sos-i-gold">${sigil('')}</g>
    ${dots}
    <rect width="${W}" height="${H}" fill="url(#sosIGlow)"/>`,
  );
}

/** Shot 3's backdrop: the window huge behind the student. */
function backdrop(): string {
  return svg(
    'sos-i-back',
    `<defs><linearGradient id="sosIBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1238"/><stop offset="1" stop-color="#3a5aa0"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="#0c1028"/>
    <path d="M300 ${H} L300 420 A500 500 0 0 1 1300 420 L1300 ${H} Z" fill="url(#sosIBack)"/>
    <g transform="translate(300 -80)" fill="#fff" opacity=".8">${starField(seeded(321), 50, 1000, 700, [1, 2.4])}</g>
    <circle cx="1020" cy="300" r="120" fill="#fff6d8"/>
    <g fill="none" stroke="#1a1f3d"><path d="M300 ${H} L300 420 A500 500 0 0 1 1300 420 L1300 ${H}" stroke-width="40"/><path d="M800 -80 L800 ${H}" stroke-width="22"/></g>`,
  );
}

/** Shot 5: books flapping away, loose pages and sparks, from fixed seeds. */
function eruption(): string {
  const r = seeded(331);
  const covers = ['#7a1e2c', '#23356b', '#2f6b3a', '#8a5a1c', '#3b2140', '#5a1f2a', '#1f3b33', '#4a3a1a'];
  const books = covers
    .map((c, i) => {
      const a = (i / covers.length) * Math.PI * 2 + r() * 0.4;
      const d = 52 + r() * 20;
      return `<span style="--dx:${n(Math.cos(a) * d)}vw;--dy:${n(Math.sin(a) * d * 0.8)}vh;--r:${n(-40 + r() * 80)}deg;--d:${(r() * 0.12).toFixed(2)}s">${BOOK(c)}</span>`;
    })
    .join('');
  let pages = '';
  for (let i = 0; i < 14; i++) {
    const a = r() * Math.PI * 2;
    const d = 30 + r() * 40;
    pages += `<i style="--dx:${n(Math.cos(a) * d)}vw;--dy:${n(Math.sin(a) * d)}vh;--r:${n(-400 + r() * 800)}deg;--d:${(r() * 0.2).toFixed(2)}s"></i>`;
  }
  const sparks = PAIRS.map(([a, b], k) => {
    const ang = (k / PAIRS.length) * Math.PI * 2;
    return `<b style="--a:${a};--b:${b};--dx:${n(Math.cos(ang) * 44)}vw;--dy:${n(Math.sin(ang) * 38)}vh"></b>`;
  }).join('');
  return `<div class="sos-i-books">${books}</div><div class="sos-i-pages">${pages}</div><div class="sos-i-sparks">${sparks}</div>`;
}

function introMarkup(): string {
  const lines = radialLines(seeded(341), 46, { w: W, h: H, inner: [260, 460], weight: [2, 8] });
  const ink = radialLines(seeded(343), 50, { w: W, h: H, inner: [220, 420], weight: [3, 11] });
  const student = (cls: string, body: string): string => `<svg class="sos-i-student ${cls}" viewBox="0 0 200 200" aria-hidden="true">${body}</svg>`;
  const pose = (k: string, body: string): string => `<g class="k ${k}">${body}</g>`;
  return (
    `<div class="sos-i-c1">${study()}</div>` +
    `<div class="sos-i-c2">${page()}</div>` +
    `<div class="sos-i-c3">${backdrop()}${svg('sos-i-lines', lines)}${student('', pose('k-raise', draw(RAISE)) + pose('k-smear', smear()) + pose('k-strike', draw(STRIKE)))}</div>` +
    `<div class="sos-i-impact">${svg('sos-i-lines ink', ink)}${student('ink', draw(STRIKE, INKED))}</div>` +
    `<div class="sos-i-c5">${page(false)}${eruption()}</div>` +
    `<div class="sos-i-c6"><div class="sos-i-note"><p class="sos-p1">Welcome, new student.</p><p class="sos-p2"></p><p class="sos-p3"></p></div></div>` +
    `<div class="sos-i-flash"></div>`
  );
}

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = div('sos-intro', introMarkup());
  // Words that officers can change go in as text, never as markup.
  root.querySelector('.sos-i-note .sos-p2')!.textContent = club.name;
  const days = club.nights.map((night) => `${night.day}s`).join(' and ');
  root.querySelector('.sos-i-note .sos-p3')!.textContent = [days, club.nights[0]?.time, club.city].filter(Boolean).join(' · ');
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.sos-i-flash')!;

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
    if (e.animationName !== 'sos-i-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'sos-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'owl' | 'ink' | 'fractal' | 'paint' | 'books' | 'quiz' | 'finals' | 'office';
const EGGS: Egg[] = ['owl', 'ink', 'fractal', 'paint', 'books', 'quiz', 'finals', 'office'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`sos-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

function owl(): void {
  hold(3200);
  const node = layer('sos-owlpass', OWL(), 3200);
  node.style.setProperty('--y', `${rand(10, 30).toFixed(0)}vh`);
}

/** A blot: a lumpy round shape with a few splashes around it. */
function blot(): string {
  const lumps = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    const r = rand(30, 44);
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  });
  const drops = Array.from({ length: 6 }, () => {
    const a = rand(0, Math.PI * 2);
    const d = rand(46, 58);
    return `<circle cx="${(50 + Math.cos(a) * d).toFixed(1)}" cy="${(50 + Math.sin(a) * d).toFixed(1)}" r="${rand(2, 5).toFixed(1)}"/>`;
  }).join('');
  return `<svg viewBox="-10 -10 120 120" aria-hidden="true"><g fill="#151a33"><polygon points="${lumps.join(' ')}" stroke="#151a33" stroke-width="9" stroke-linejoin="round"/>${drops}</g></svg>`;
}

function ink(): void {
  hold(3000);
  const node = layer('sos-ink', blot(), 3000);
  node.style.setProperty('--x', `${rand(15, 85).toFixed(0)}vw`);
  node.style.setProperty('--y', `${rand(30, 75).toFixed(0)}vh`);
  node.style.setProperty('--r', `${rand(0, 360).toFixed(0)}deg`);
}

/** A branching fractal tree: every branch splits in two, seven times. */
function tree(): string {
  const paths: string[] = [];
  const grow = (x: number, y: number, angle: number, length: number, depth: number): void => {
    if (depth === 0) return;
    const x2 = x + length * Math.cos(angle);
    const y2 = y - length * Math.sin(angle);
    paths.push(`<path pathLength="1" style="--k:${7 - depth}" stroke-width="${(depth * 0.9).toFixed(1)}" d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`);
    grow(x2, y2, angle + 0.44, length * 0.72, depth - 1);
    grow(x2, y2, angle - 0.44, length * 0.72, depth - 1);
  };
  grow(70, 300, Math.PI / 2.6, 84, 7);
  return `<svg viewBox="0 0 300 300" aria-hidden="true">${paths.join('')}</svg>`;
}

function fractal(): void {
  hold(3800);
  layer(`sos-fractal ${Math.random() < 0.5 ? 'left' : 'right'}`, tree(), 3800);
}

function paint(): void {
  hold(2800);
  const strokes = [
    ['#4b8cff', '#ff5a3c', 'M-10 70 C25 30 60 90 110 40', 0],
    ['#ff5a3c', '#ffd681', 'M-10 30 C30 60 70 10 110 55', 0.25],
    ['#2fd59a', '#4b8cff', 'M-10 85 C40 70 60 95 110 75', 0.45],
  ] as const;
  const defs = strokes.map(([a, b], i) => `<linearGradient id="sosPaint${i}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
  const paths = strokes
    .map(([, , d, delay], i) => `<path pathLength="1" d="${d}" stroke="url(#sosPaint${i})" stroke-width="${(5 - i).toFixed(0)}" vector-effect="non-scaling-stroke" style="--d:${delay}s;stroke-width:${26 - i * 6}px"/>`)
    .join('');
  layer('sos-paint', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs>${defs}</defs>${paths}</svg>`, 2800);
}

function books(): void {
  hold(4800);
  const covers = ['#7a1e2c', '#23356b', '#2f6b3a', '#8a5a1c'];
  const flock = covers
    .map((c, i) => `<span style="--y:${rand(8, 60).toFixed(0)}vh;--s:${rand(56, 84).toFixed(0)}px;--t:${rand(3, 4).toFixed(2)}s;--d:${(i * 0.25).toFixed(2)}s">${BOOK(c)}</span>`)
    .join('');
  layer('sos-books', flock, 4800);
}

/** Commander rules everyone at the table should know. Facts about the game, not about the club. */
const QUIZ: Array<[string, string]> = [
  ['How many cards are in a Commander deck?', '100, commander included.'],
  ['What is your starting life total in Commander?', '40.'],
  ['How many copies of a card can a Commander deck run (basic lands aside)?', 'One.'],
  ['How much combat damage from a single commander knocks you out?', '21.'],
  ['Where does your commander start the game?', 'The command zone.'],
];

function quiz(): void {
  hold(5600);
  const [question, answer] = pick(QUIZ);
  const node = layer('sos-quiz', '<b>Pop quiz!</b><p></p><p class="sos-answer"></p>', 5600);
  node.querySelector('p')!.textContent = question;
  node.querySelector('.sos-answer')!.textContent = answer;
}

function caption(text: string): void {
  hold(4100);
  const node = layer('sos-cap', '', 4000);
  node.textContent = text; // text, never markup: it can carry officer-edited words
}

function finals(): void {
  hold(3600);
  const bursts = PAIRS.map(([a, b], k) => {
    const rays = Array.from({ length: 12 }, (_, j) => `<i style="--r:${j * 30}deg;--a:${a};--b:${b};--d:${(k * 0.28).toFixed(2)}s"></i>`).join('');
    return `<span class="sos-burst" style="--x:${rand(14, 86).toFixed(0)}vw;--y:${rand(16, 60).toFixed(0)}vh">${rays}</span>`;
  }).join('');
  layer('sos-finals', bursts, 3600);
  caption('Finals week!');
}

function office(): void {
  const night = club.nights[0];
  caption(night ? `Office hours: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Office hours: see you at the table.');
}

function play(egg: Egg): void {
  switch (egg) {
    case 'owl':
      return owl();
    case 'ink':
      return ink();
    case 'fractal':
      return fractal();
    case 'paint':
      return paint();
    case 'books':
      return books();
    case 'quiz':
      return quiz();
    case 'finals':
      return finals();
    case 'office':
      return office();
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
    const pool: Egg[] = ['owl', 'ink', 'fractal', 'paint', 'books', 'quiz', 'quiz'];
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
      if (canPlay()) finals();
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
      if (canPlay()) office();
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
    document.querySelectorAll('.sos-egg').forEach((node) => node.remove());
    busy = false;
  };
}

// Development only: play an egg at a chosen moment (window.__sosEgg('quiz')), freeze the
// opening at a moment to look at one frame (__sosIntroAt(1500), then __sosIntroEnd()),
// or see every key pose side by side (__sosPoses(); click to close).
if (import.meta.env.DEV) {
  let frozen: { skip: () => void } | null = null;
  const at = (ms: number): number => {
    if (!document.querySelector('.sos-intro')) frozen = intro(() => {});
    const anims = document.querySelector('.sos-intro')?.getAnimations({ subtree: true }) ?? [];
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
    document.querySelector('.sos-poses')?.remove();
    const list = [draw(WRITE_1), draw(WRITE_2), draw(RAISE), smear(), draw(STRIKE), draw(STRIKE, INKED)];
    const box = div('sos-poses', list.map((p) => `<svg viewBox="-20 -20 240 240">${p}</svg>`).join(''));
    box.style.cssText = 'position:fixed;inset:0;z-index:200;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px;background:#2b4282';
    box.addEventListener('click', () => box.remove());
    document.body.append(box);
  };
  Object.assign(window, { __sosEgg: play, __sosIntroAt: at, __sosIntroEnd: stop, __sosPoses: poses });
}

const extras: Extras = { intro, startEggs };
export default extras;
