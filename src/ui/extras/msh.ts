// Marvel Super Heroes extras: a comic-book opening when the visitor picks the
// theme, and, while it is on, a hammer that hangs from the pointer, a few comic
// eggs and two hidden ones. Loaded only with the theme (src/ui/themes.ts).
// Styles, including the printed-comic look, are in src/styles/msh.css.
//
// The opening: a comic cover fills the screen between cinema bars and pushes in
// slowly. The cover turns like a page to a strip of comic panels, a flash of
// light goes off, and we fall into the page: the theme changes under the light
// and the page is the comic. Any click or key skips it.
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

/** A nameless caped silhouette, mid-leap. Drawn in a 200 x 160 box. */
const HERO = `<g fill="#140606" stroke="${GOLD}" stroke-width="1.6" stroke-linejoin="round">
  <path d="M70 70 C40 60 14 78 2 108 C30 98 52 100 74 96Z"/>
  <path d="M72 70 L40 92 L46 102 L80 84Z"/>
  <path d="M76 106 L58 136 L44 160 L58 162 L74 138 L88 112Z"/>
  <path d="M68 64 L96 58 L106 98 L76 106Z"/>
  <path d="M98 100 L132 120 L152 148 L140 154 L120 132 L92 116Z"/>
  <path d="M94 66 L148 40 L154 50 L104 80Z"/>
  <circle cx="152" cy="44" r="7"/>
  <circle cx="88" cy="46" r="13"/>
</g>`;

/** A jagged starburst in a 200 x 200 box. */
function burst(points = 14, outer = 98, inner = 64): string {
  const list: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = (i % 2 === 0 ? outer : inner) * rand(0.9, 1.04);
    const a = (Math.PI * i) / points;
    list.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`);
  }
  return list.join(' ');
}

const STAR = (word: string, fill = GOLD): string => {
  const points = burst();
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
  <circle cx="262" cy="356" r="150" fill="url(#mshGlow)"/>
  ${skyline(560)}
  <g transform="translate(262 356) rotate(10)">
    <rect x="-64" y="-90" width="128" height="180" rx="10" fill="#fff3c4" stroke="${INK}" stroke-width="5"/>
    <rect x="-52" y="-78" width="104" height="156" rx="6" fill="#2b1450" stroke="${INK}" stroke-width="3"/>
    <path d="M0 -40 L28 0 L0 40 L-28 0Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>
  </g>
  <g stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M10 350 L64 344"/><path d="M0 390 L52 384"/><path d="M18 430 L70 422"/></g>
  <g transform="translate(34 300) scale(1.18)">${HERO}</g>
</svg>`;

function pageSvg(): string {
  const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const city = esc((club.city.trim() || 'TACOMA').toUpperCase());
  const time = club.nights[0]?.time ? ` · ${esc(club.nights[0].time.toUpperCase())}` : '';
  const clubUp = esc(club.name.toUpperCase());
  const days = esc(club.nights.map((n) => n.day.slice(0, 3).toUpperCase()).join(' & ') || 'THU & FRI');
  const cap = (x: number, y: number, w: number, text: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="22" fill="${GOLD}" stroke="${INK}" stroke-width="2.4"/><text x="${x + 7}" y="${y + 16}" font-family="Anton, Impact, sans-serif" font-size="12.5" letter-spacing="1" fill="${INK}">${text}</text>`;
  return `<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="mshNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14184a"/><stop offset="1" stop-color="#6e2046"/></linearGradient>
    <radialGradient id="mshBurstBg" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="#ffd35c"/><stop offset=".6" stop-color="#e6451f"/><stop offset="1" stop-color="#7a1010"/></radialGradient>
    <linearGradient id="mshPrizeBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#281054"/><stop offset=".55" stop-color="#4b2e83"/><stop offset="1" stop-color="#180a33"/></linearGradient>
    <pattern id="mshDot2" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.5" fill="#3a1010" opacity=".16"/></pattern>
  </defs>
  <rect width="400" height="600" fill="#f6ecd6"/>
  <rect width="400" height="600" fill="url(#mshDot2)"/>

  <!-- Panel 1: Tacoma skyline & club assembly -->
  <g class="msh-pn" style="--i:0">
    <svg x="20" y="20" width="174" height="172" viewBox="0 0 174 172" overflow="hidden">
      <rect width="174" height="172" fill="url(#mshNight)"/>
      <polygon points="36,172 96,10 132,10" fill="#ffe9a8" opacity=".18"/>
      <circle cx="136" cy="40" r="18" fill="#fff3c4"/>
      <g transform="translate(-6 0) scale(.46 .46) translate(0 198)">${skyline(250)}</g>
      ${cap(8, 8, 128, `${city}${time}`)}
      ${cap(8, 142, 152, 'THE POD ASSEMBLES!')}
    </svg>
    <rect x="20" y="20" width="174" height="172" fill="none" stroke="${INK}" stroke-width="5"/>
  </g>

  <!-- Panel 2: Heroic Commander deck action -->
  <g class="msh-pn" style="--i:1">
    <svg x="206" y="20" width="174" height="172" viewBox="0 0 174 172" overflow="hidden">
      <rect width="174" height="172" fill="url(#mshBurstBg)"/>
      ${rays(87, 86, 22, '#fff3c4', 0.24)}
      <g stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".82"><path d="M6 54 L50 50"/><path d="M2 102 L44 98"/><path d="M10 132 L52 128"/></g>
      <g transform="translate(26 24) scale(.76)">${HERO}</g>
      ${cap(8, 8, 156, `${days} · COMMANDER!`)}
      ${cap(46, 142, 120, 'SHUFFLE UP!')}
    </svg>
    <rect x="206" y="20" width="174" height="172" fill="none" stroke="${INK}" stroke-width="5"/>
  </g>

  <!-- Panel 3: Club weekly raffles & giveaways action strip -->
  <g class="msh-pn" style="--i:1">
    <svg x="20" y="204" width="360" height="132" viewBox="0 0 360 132" overflow="hidden">
      <rect width="360" height="132" fill="url(#mshPrizeBg)"/>
      ${rays(265, 66, 20, '#ffd35c', 0.22)}
      <!-- Flying glowing Commander cards -->
      <g transform="translate(232 66) rotate(-14)"><rect x="-24" y="-34" width="48" height="68" rx="5" fill="#1b1033" stroke="${GOLD}" stroke-width="3"/></g>
      <g transform="translate(268 62) rotate(4)"><rect x="-24" y="-34" width="48" height="68" rx="5" fill="#4b2e83" stroke="${GOLD}" stroke-width="3"/><polygon points="0,-16 12,0 0,16 -12,0" fill="${GOLD}"/></g>
      <g transform="translate(304 68) rotate(18)"><rect x="-24" y="-34" width="48" height="68" rx="5" fill="#1b1033" stroke="${GOLD}" stroke-width="3"/></g>
      <text x="16" y="66" font-family="Anton, Impact, sans-serif" font-size="30" fill="#fff3c4" stroke="${INK}" stroke-width="2.5" paint-order="stroke">RAFFLES &amp; PRIZES!</text>
      ${cap(12, 10, 174, 'WEEKLY GIVEAWAYS')}
      ${cap(12, 98, 198, 'OPEN TO EVERY PLAYER!')}
    </svg>
    <rect x="20" y="204" width="360" height="132" fill="none" stroke="${INK}" stroke-width="5"/>
  </g>

  <!-- Panel 4: Heroic club splash burst into the live site -->
  <g class="msh-pn" style="--i:2">
    <svg x="20" y="348" width="360" height="230" viewBox="0 0 360 230" overflow="hidden">
      <rect width="360" height="230" fill="${GOLD}"/>
      ${rays(180, 115, 30, '#ff8a3c', 0.32)}
      <rect width="360" height="230" fill="url(#mshDot2)"/>
      <g transform="translate(66 -12) scale(1.14)">
        <polygon points="${burst(16, 98, 66)}" transform="translate(7 8)" fill="${INK}"/>
        <polygon points="${burst(16, 98, 66)}" fill="#fff3c4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <text x="180" y="128" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="52" fill="#d1301c" stroke="${INK}" stroke-width="3" paint-order="stroke" transform="rotate(-4 180 115)">DRAW SEVEN!</text>
      ${cap(10, 196, 250, `JOIN ${clubUp} — GAME ON!`)}
    </svg>
    <rect x="20" y="348" width="360" height="230" fill="none" stroke="${INK}" stroke-width="5"/>
  </g>
</svg>`;
}

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 7000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = div(
    'msh-intro',
    `<div class="msh-dolly"><div class="msh-book">
      <div class="msh-page">${pageSvg()}</div>
      <div class="msh-cover">
        <div class="msh-front">${COVER}
          <span class="msh-issue">Issue #1</span>
          <span class="msh-free">Free</span>
          <b class="msh-title"></b>
          <span class="msh-tag">Shuffle up. Draw seven.</span>
          <span class="msh-when"></span>
        </div>
        <div class="msh-back"></div>
      </div>
    </div></div>
    <div class="msh-flash"></div>`,
  );
  // Words that officers can change go in as text, never as markup.
  root.querySelector('.msh-title')!.textContent = club.name;
  const days = club.nights.map((n) => `${n.day}s`).join(' and ');
  const when = [days, club.nights[0]?.time, club.city].filter(Boolean).join(' · ');
  root.querySelector('.msh-when')!.textContent = when;
  document.body.append(root);
  introActive = true;
  const dolly = root.querySelector<HTMLElement>('.msh-dolly')!;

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

  // The move into the page ends: the screen is full of light, so change the page now and fade.
  dolly.addEventListener('animationend', (e) => {
    if (e.target !== dolly || e.animationName !== 'msh-zoom') return;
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
  const flyer = `<span class="msh-flyer" style="--fy:${rand(24, 66).toFixed(0)}vh"><svg viewBox="0 0 200 160" aria-hidden="true">${HERO}</svg></span>`;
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

// Development only: lets a test play an egg at a chosen moment (window.__mshEgg('pow')).
if (import.meta.env.DEV) Object.assign(window, { __mshEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
