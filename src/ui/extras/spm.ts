// Marvel's Spider-Man extras: a rooftop-dive opening when the visitor picks the
// theme, and, while it is on, a few city eggs and two hidden ones. Loaded only
// with the theme (src/ui/themes.ts). Styles, including the night-city look, are in
// src/styles/spm.css.
//
// The opening (about 5.5 s), following design/spm-opening-shot-list.md: a
// newsroom at night. Our own newspaper editor (bald, round glasses, a bow tie and
// suspenders) slams the desk and yells for photos of the club; a whip pan to our own
// young club photographer (a purple club hoodie with a gold W, seen from behind),
// who posts the club's photos, then pulls up the website; the camera pushes into the
// laptop's screen and a flash hands over to the page. The bubbles and the post are
// built from club.json as text. Any click or key skips it. Neither character is
// from the comics or films, and nobody is named.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   spider   a small spider drops on its thread, bobs and climbs back
//   corner   a web is spun in a corner, spokes first, then the spiral
//   news     a newspaper spins in with a joke Magic headline
//   camera   a photographer's flash from a corner (a single flash)
//   smash    our own armored brute bursts through a screen edge and charges across
//   chase    our own red goblin on a rocket streaks across, our club photographer
//            swinging after it on a plain line
//   boss     the editor from the opening pops up from the bottom edge and yells
// Hidden: the Konami code spins webs in all four corners, and pressing the club
// mark in the nav three times spins in a newspaper about the club's first night.
// Test switch: ?set=spm&egg=spider (or corner, news, camera, smash, chase, boss, webs, paper).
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

/** J. Jonah Jameson at his Daily Bugle desk, furious and slamming for pictures (600 x 700). */
const SKIN = '#d9a07a';
const EDITOR = `<svg viewBox="0 0 600 700" aria-hidden="true">
  <g class="bod" stroke="#14101f" stroke-width="6" stroke-linejoin="round">
    <path d="M120 700 C130 520 190 452 300 452 C410 452 470 520 480 700Z" fill="#e9e4f2"/>
    <path d="M226 470 L240 700 M374 470 L360 700" stroke="#7d2230" stroke-width="22"/>
    <rect x="272" y="400" width="56" height="62" fill="${SKIN}"/>
    <path d="M255 454 L300 492 L345 454" fill="#f6f3fb" stroke-width="5"/>
    <!-- Classic loosened necktie -->
    <path d="M286 488 L314 488 L322 612 L300 638 L278 612Z" fill="#8f242e" stroke-width="5"/>
    <polygon points="282,472 318,472 312,494 288,494" fill="#701822" stroke-width="4"/>
    <ellipse cx="196" cy="330" rx="18" ry="28" fill="${SKIN}"/><ellipse cx="404" cy="330" rx="18" ry="28" fill="${SKIN}"/>
    <ellipse cx="300" cy="318" rx="104" ry="116" fill="${SKIN}"/>
    <!-- Iconic JJJ flat-top dark hair with silver temples -->
    <path d="M196 294 L204 206 C214 196 386 196 396 206 L404 294 L382 288 L374 238 L226 238 L218 288Z" fill="#1e1c24"/>
    <path d="M198 298 L222 296 L220 258 L199 262Z M402 298 L378 296 L380 258 L401 262Z" fill="#b4bac8" stroke-width="4"/>
    <!-- Furrowed brows & glaring eyes -->
    <path d="M234 274 L292 298 M366 274 L308 298" stroke="#1e1c24" stroke-width="15" stroke-linecap="round"/>
    <ellipse cx="262" cy="316" rx="18" ry="12" fill="#fff"/><ellipse cx="338" cy="316" rx="18" ry="12" fill="#fff"/>
    <circle cx="264" cy="318" r="6" fill="#14101f" stroke="none"/><circle cx="336" cy="318" r="6" fill="#14101f" stroke="none"/>
    <path d="M300 324 Q318 350 300 358" fill="none" stroke-width="5"/>
    <!-- Classic bushy JJJ mustache -->
    <rect x="272" y="362" width="56" height="18" rx="3" fill="#1e1c24"/>
    <!-- Yelling mouth + cigar -->
    <g class="mouth"><path d="M250 384 Q300 376 350 384 Q342 452 300 456 Q258 452 250 384Z" fill="#3a0d18"/>
      <path d="M257 387 Q300 380 343 387 L339 400 Q300 394 261 400Z" fill="#fff" stroke-width="3"/>
      <ellipse cx="300" cy="438" rx="26" ry="10" fill="#c8485a" stroke="none"/>
      <path d="M332 414 L410 436 L404 452 L326 428Z" fill="#6b4022" stroke-width="4"/>
      <circle cx="408" cy="444" r="8" fill="#ff6a2b" stroke="none"/>
    </g>
    <g fill="none" stroke="#e0283c" stroke-width="8" stroke-linecap="round"><path d="M372 170 Q386 180 400 170 M372 194 Q386 184 400 194 M376 166 Q386 182 376 198 M396 166 Q386 182 396 198"/></g>
  </g>
  <g class="desk" stroke="#14101f" stroke-width="6">
    <rect x="-20" y="600" width="640" height="110" fill="#5a3a2a"/><rect x="-20" y="600" width="640" height="16" fill="#7a5238"/>
    <rect x="18" y="556" width="116" height="46" fill="#f3efe6"/><path d="M30 572 H122 M30 588 H110" stroke="#9aa0b8" stroke-width="4"/>
    <!-- Daily Bugle brass desk nameplate -->
    <rect x="206" y="622" width="188" height="42" rx="4" fill="#d9b24c" stroke="#14101f" stroke-width="4"/>
    <text x="300" y="650" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" letter-spacing="1.5" fill="#14101f" stroke="none">DAILY BUGLE · J.J.J.</text>
    <rect x="474" y="546" width="58" height="56" rx="6" fill="#c9a23f"/><path d="M532 560 Q556 572 532 590" fill="none"/>
  </g>
  <g class="bod" stroke="#14101f" stroke-width="6">
    <path d="M168 560 C120 580 100 612 112 636 L178 636 C184 612 196 594 210 582Z" fill="#e9e4f2"/>
    <path d="M432 560 C480 580 500 612 488 636 L422 636 C416 612 404 594 390 582Z" fill="#e9e4f2"/>
    <ellipse cx="146" cy="640" rx="46" ry="30" fill="${SKIN}"/><ellipse cx="454" cy="640" rx="46" ry="30" fill="${SKIN}"/>
    <path d="M124 630 V650 M146 628 V652 M168 630 V650 M432 630 V650 M454 628 V652 M476 630 V650" stroke-width="4"/>
  </g>
</svg>`;

/** The editor's office wall: a filing cabinet, a framed front page with no words, the floor (1600 x 900). */
const OFFICE = `<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="1600" height="900" fill="#1a2148"/>
  <rect x="90" y="420" width="230" height="400" fill="#2a3060" stroke="#121735" stroke-width="8"/>
  <path d="M90 553 H320 M90 686 H320" stroke="#121735" stroke-width="8"/>
  <rect x="180" y="476" width="50" height="14" rx="4" fill="#6a72a0"/><rect x="180" y="610" width="50" height="14" rx="4" fill="#6a72a0"/>
  <rect x="1250" y="140" width="240" height="310" fill="#f3efe6" stroke="#0c0f24" stroke-width="14"/>
  <rect x="1278" y="168" width="184" height="34" fill="#1b1033"/><rect x="1278" y="216" width="110" height="90" fill="#9aa0b8"/>
  <path d="M1400 222 H1462 M1400 244 H1462 M1400 266 H1462 M1400 288 H1462 M1278 330 H1462 M1278 352 H1462 M1278 374 H1440 M1278 396 H1462 M1278 418 H1420" stroke="#5a5f78" stroke-width="7"/>
  <rect y="780" width="1600" height="120" fill="#120d22"/>
</svg>`;

/** Our own young club photographer from behind: a purple club hoodie with a gold W and a gold beanie (400 x 500). */
const KID = `<svg viewBox="0 0 400 500" aria-hidden="true"><g stroke="#14101f" stroke-width="6" stroke-linejoin="round">
  <path d="M10 510 C22 360 108 298 200 298 C292 298 378 360 390 510Z" fill="#4b2e83"/>
  <path d="M118 322 C150 284 250 284 282 322 C250 348 150 348 118 322Z" fill="#3a2266"/>
  <path d="M150 384 L174 454 L200 410 L226 454 L250 384" fill="none" stroke="#c9a23f" stroke-width="15"/>
  <path d="M104 346 L312 490" stroke="#14101f" stroke-width="10"/>
  <ellipse cx="132" cy="226" rx="12" ry="18" fill="${SKIN}"/><ellipse cx="268" cy="226" rx="12" ry="18" fill="${SKIN}"/>
  <ellipse cx="200" cy="222" rx="70" ry="82" fill="#2a1a14"/>
  <path d="M128 204 C128 108 272 108 272 204Z" fill="#c9a23f"/>
  <rect x="122" y="190" width="156" height="30" rx="10" fill="#b08a2c"/>
</g></svg>`;

/** Our own armored brute, charging (300 x 300): a ram-horned helmet and steel plates. Not any character from the comics. */
const BRUTE = `<svg viewBox="0 0 300 300" aria-hidden="true"><g stroke="#14101f" stroke-width="6" stroke-linejoin="round">
  <path d="M60 300 L82 214 L122 222 L112 300Z M240 300 L218 214 L178 222 L188 300Z" fill="#3a4060"/>
  <path d="M40 150 C40 108 92 92 150 92 C208 92 260 108 260 150 L246 230 C210 246 90 246 54 230Z" fill="#6a7290"/>
  <path d="M96 128 L204 128 L192 206 L108 206Z" fill="#828aa8"/>
  <path d="M70 150 L40 214 L72 236 L98 180Z M230 150 L260 214 L228 236 L202 180Z" fill="#555c7c"/>
  <circle cx="54" cy="236" r="26" fill="#8a90ac"/><circle cx="246" cy="236" r="26" fill="#8a90ac"/>
  <path d="M112 60 C112 30 188 30 188 60 L192 112 C170 124 130 124 108 112Z" fill="#555c7c"/>
  <path d="M118 74 L182 74 L176 92 L124 92Z" fill="#14101f"/>
  <path d="M128 80 L146 84 M172 80 L154 84" stroke="#ffb84d" stroke-width="7" stroke-linecap="round"/>
  <path d="M112 54 C78 34 62 66 82 86 C96 98 110 86 100 74 C94 68 86 74 90 80" fill="none" stroke="#d8c8a0" stroke-width="16" stroke-linecap="round"/>
  <path d="M188 54 C222 34 238 66 218 86 C204 98 190 86 200 74 C206 68 214 74 210 80" fill="none" stroke="#d8c8a0" stroke-width="16" stroke-linecap="round"/>
  <g fill="#c9cfe4" stroke="none"><circle cx="110" cy="140" r="5"/><circle cx="190" cy="140" r="5"/><circle cx="116" cy="194" r="5"/><circle cx="184" cy="194" r="5"/></g>
</g></svg>`;

/** A hole punched in the screen's edge, with cracks running out of it (300 x 440). */
const HOLE = `<svg viewBox="0 0 300 440" aria-hidden="true">
  <path d="M0 60 L60 40 L90 90 L150 70 L170 140 L230 150 L200 220 L250 290 L170 300 L160 370 L90 350 L60 400 L0 380Z" fill="#07091a" stroke="#d9def0" stroke-width="5" stroke-linejoin="round"/>
  <path d="M230 150 L290 120 M250 290 L300 330 M160 370 L190 430 M150 70 L180 10 M200 220 L270 214" fill="none" stroke="#d9def0" stroke-width="4" stroke-linecap="round"/>
</svg>`;

/** Our own red goblin riding a rocket (260 x 160): an aviator cap and goggles. Not any character from the comics. */
const GOBLIN = `<svg viewBox="0 0 260 160" aria-hidden="true"><g stroke="#14101f" stroke-width="5" stroke-linejoin="round">
  <path d="M30 96 L20 74 L52 86Z M30 124 L20 146 L52 134Z" fill="#c8283c"/>
  <path d="M30 96 C30 86 200 82 236 100 C252 108 252 116 236 120 C200 138 30 134 30 124Z" fill="#9aa3c4"/>
  <path d="M206 92 C224 96 240 104 246 110 C240 116 224 124 206 128Z" fill="#c8283c"/>
  <path d="M80 92 L84 128 M120 90 L122 130" stroke-width="4"/>
  <path d="M30 100 L6 104 L14 110 L0 116 L14 122 L6 128 L30 122Z" fill="#ffb84d" stroke="#ff7a4a" stroke-width="3"/>
  <path d="M112 92 C104 70 112 52 126 48 L150 50 C162 58 160 78 152 92Z" fill="#6a4a2a"/>
  <path d="M140 56 L176 24 L162 60Z M128 54 L96 30 L114 62Z" fill="#d8553a"/>
  <circle cx="140" cy="58" r="22" fill="#d8553a"/>
  <path d="M120 44 C124 30 158 28 162 44 L160 52 L120 52Z" fill="#6a4a2a"/>
  <circle cx="132" cy="50" r="8" fill="#9fd4ff"/><circle cx="150" cy="50" r="8" fill="#9fd4ff"/>
  <path d="M128 66 Q141 80 156 66Z" fill="#fff" stroke-width="3"/>
  <path d="M150 88 L186 98" stroke-width="8" stroke-linecap="round"/>
</g></svg>`;

/** Our club photographer swinging on a line (200 x 260): purple club hoodie with a gold W, gold beanie, a camera. */
const SWINGER = `<svg viewBox="0 0 200 260" aria-hidden="true"><g stroke="#14101f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M88 100 L100 14" stroke="#4b2e83" stroke-width="18"/><circle cx="100" cy="12" r="10" fill="${SKIN}"/>
  <path d="M86 176 L64 214 L92 238 M136 176 L160 206 L134 236" fill="none" stroke="#2f3a66" stroke-width="20"/>
  <path d="M84 234 L104 240 M128 234 L148 240" stroke="#f1edf9" stroke-width="12"/>
  <path d="M80 98 C80 92 148 92 150 98 L150 180 L80 180Z" fill="#4b2e83"/>
  <path d="M98 122 L106 150 L115 132 L124 150 L132 122" fill="none" stroke="#c9a23f" stroke-width="7"/>
  <path d="M148 106 L178 140" stroke="#4b2e83" stroke-width="16"/>
  <rect x="164" y="130" width="30" height="22" rx="4" fill="#3a3f5c"/><circle cx="179" cy="141" r="7" fill="#9fd4ff"/>
  <circle cx="118" cy="70" r="26" fill="${SKIN}"/>
  <path d="M92 62 C92 34 144 34 144 62Z" fill="#c9a23f"/><rect x="90" y="56" width="56" height="12" rx="5" fill="#b08a2c"/>
  <circle cx="110" cy="76" r="3" fill="#14101f" stroke="none"/><circle cx="128" cy="76" r="3" fill="#14101f" stroke="none"/>
  <path d="M110 88 Q119 94 128 88" fill="none" stroke-width="3"/>
</g></svg>`;

const CURSOR = '<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M2 2 L2 22 L7 17 L11 26 L14 24 L10 16 L17 16Z" fill="#fff" stroke="#14101f" stroke-width="2"/></svg>';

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
  // Papers flying off the desk on the slam.
  const papers = Array.from({ length: 7 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    return `<i style="--dx:${(side * rand(12, 42)).toFixed(1)}vw;--dy:${(-rand(20, 60)).toFixed(1)}vh;--r:${(side * rand(90, 400)).toFixed(0)}deg"></i>`;
  }).join('');
  const root = div(
    'spm-intro',
    `<div class="spm-shot spm-s2">
       <div class="spm-win">${skylineSvg()}</div><div class="spm-tabletop"></div>
       <div class="spm-laptop"><div class="spm-screen">
         <div class="spm-post"><div class="who"><b>W</b><span class="club"></span></div>
           <div class="pics"><i style="--d:2.5s"></i><i style="--d:2.6s"></i><i style="--d:2.7s"></i></div>
           <div class="cap"><span class="caption"></span><span class="btn"><span class="p">Post</span><span class="d">Posted</span></span></div></div>
         <div class="spm-toast">Posted</div>
         <div class="spm-site"><div class="bar"><span class="club"></span><i></i></div>
           <div class="hero"><h3>Shuffle up. <em>Draw seven.</em></h3><div class="cards"><i></i><i></i><i></i></div></div></div>
         <div class="spm-cursor">${CURSOR}</div>
       </div><div class="spm-base"></div></div>
       <div class="spm-kid">${KID}</div>
     </div>
     <div class="spm-shot spm-s1">${OFFICE}<div class="spm-win">${skylineSvg()}</div><div class="spm-lamp"></div>
       <div class="spm-editor">${EDITOR}</div><div class="spm-papers">${papers}</div>
       <p class="spm-say a"></p><p class="spm-say b"></p>
     </div>
     <div class="spm-whip"></div>
     <div class="spm-dots"></div>
     <div class="spm-flash"></div>`,
  );
  // Words from club.json always go in as text.
  const days = club.nights.map((n) => `${n.day}s`).join(' and ');
  const time = club.nights[0]?.time;
  root.querySelectorAll('.club').forEach((n) => (n.textContent = club.name));
  root.querySelector('.spm-say.a')!.textContent = `PARKER!! Get me pictures of Spider-Man — and ${club.name}!!`;
  root.querySelector('.spm-say.b')!.textContent = `On my desk by ${days || 'Friday'} at ${time || '6 PM'}!!`;
  root.querySelector('.caption')!.textContent = [`${club.format} nights`, days, time].filter(Boolean).join(' · ');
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

type Egg = 'spider' | 'corner' | 'news' | 'camera' | 'smash' | 'chase' | 'boss' | 'webs' | 'paper';
const EGGS: Egg[] = ['spider', 'corner', 'news', 'camera', 'smash', 'chase', 'boss', 'webs', 'paper'];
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

/** A screen edge, picked at random, and how far down the screen it happens. */
const edge = (): 'l' | 'r' => pick(['l', 'r'] as const);

function smash(): void {
  hold(3500);
  const debris = Array.from(
    { length: 10 },
    () => `<i style="--s:${rand(10, 30).toFixed(0)}px;--dx:${rand(6, 40).toFixed(1)}vw;--dy:${rand(-30, 30).toFixed(1)}vh;--r:${rand(-400, 400).toFixed(0)}deg"></i>`,
  ).join('');
  const node = layer(
    `spm-smash ${edge()}`,
    `<div class="flip"><div class="hole">${HOLE}</div><div class="dust"></div><div class="debris">${debris}</div><div class="brute">${BRUTE}</div></div>`,
    3400,
  );
  node.style.setProperty('--y', `${rand(45, 62).toFixed(0)}vh`);
}

function chase(): void {
  hold(3400);
  const node = layer(`spm-chase ${edge()}`, `<div class="flip"><div class="gob">${GOBLIN}</div><div class="swing">${SWINGER}</div></div>`, 3300);
  node.style.setProperty('--y', `${rand(14, 34).toFixed(0)}vh`);
}

/** The editor's lines. Our own words, not any character's catchphrase. */
const BOSS_LINES = ['Where are my photos?!', 'Front page. Now!', 'Deadline was five minutes ago!', 'Was that a board wipe? Get a photo!'];

function boss(): void {
  hold(3400);
  const node = layer(`spm-boss ${edge()}`, `${EDITOR}<p class="spm-say"></p>`, 3300);
  node.querySelector('.spm-say')!.textContent = pick(BOSS_LINES); // text, never markup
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
    case 'smash':
      return smash();
    case 'chase':
      return chase();
    case 'boss':
      return boss();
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
    const pool: Egg[] = ['smash', 'smash', 'chase', 'chase', 'boss', 'boss', 'spider', 'corner', 'news', 'camera'];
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
