// Star Trek theme extras: an opening when the visitor picks the theme, and a few
// Easter eggs that pop up now and then while it is on. Loaded only with the
// theme (see src/ui/themes.ts). Styles are in src/styles/trek.css.
//
// The opening: a starship glides in, jumps to warp in a flash, and the page
// changes colors underneath the flash. Any click or key skips it.
// The eggs: warp streaks, red alert, a card beaming away and back, and a Vulcan
// salute. One at a time, every 45 to 110 seconds, only while the tab is visible
// and nobody is editing. Test switch: add ?egg=warp (or redalert, beam, vulcan)
// together with ?set=trk to see one a moment after the page loads.
//
// The starship is our own drawing and is not the Enterprise: no registry, no
// insignia. See the note at the top of trek.css.
import '../../styles/trek.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';

/** USS Enterprise (NCC-1701) starship gliding into warp (580 x 210). */
const SHIP = `<svg class="trek-ship" viewBox="0 0 580 210" aria-hidden="true">
  <defs>
    <linearGradient id="trkHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".48" stop-color="#bccbe0"/><stop offset="1" stop-color="#697c9e"/></linearGradient>
    <linearGradient id="trkDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa3be"/><stop offset="1" stop-color="#435475"/></linearGradient>
    <radialGradient id="trkBussard"><stop offset="0" stop-color="#fff0c2"/><stop offset=".45" stop-color="#ff5a2f"/><stop offset="1" stop-color="#a81d14" stop-opacity=".2"/></radialGradient>
    <radialGradient id="trkGlow"><stop offset="0" stop-color="#fff"/><stop offset=".38" stop-color="#6ce8ff"/><stop offset="1" stop-color="#6ce8ff" stop-opacity="0"/></radialGradient>
    <linearGradient id="trkPlasma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3bc9ff" stop-opacity=".2"/><stop offset=".6" stop-color="#8bf2ff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
    <linearGradient id="trkTrail" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#7fe8ff" stop-opacity=".95"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></linearGradient>
  </defs>
  <!-- Warp trails -->
  <rect x="0" y="34" width="112" height="7" rx="3.5" fill="url(#trkTrail)" opacity=".88"/>
  <rect x="0" y="169" width="112" height="7" rx="3.5" fill="url(#trkTrail)" opacity=".88"/>
  <!-- Swept nacelle pylons -->
  <path d="M238 92 L198 46 L222 44 L272 86Z" fill="url(#trkDark)"/>
  <path d="M238 118 L198 164 L222 166 L272 124Z" fill="url(#trkDark)"/>
  <!-- Twin warp nacelles with glowing blue warp grilles & red Bussard collectors -->
  <rect x="86" y="24" width="194" height="26" rx="13" fill="url(#trkHull)" stroke="#4c5f82" stroke-width="1.5"/>
  <rect x="86" y="160" width="194" height="26" rx="13" fill="url(#trkHull)" stroke="#4c5f82" stroke-width="1.5"/>
  <rect x="104" y="33" width="136" height="8" rx="4" fill="url(#trkPlasma)"/>
  <rect x="104" y="169" width="136" height="8" rx="4" fill="url(#trkPlasma)"/>
  <ellipse cx="276" cy="37" rx="13" ry="11" fill="url(#trkBussard)"/>
  <ellipse cx="276" cy="173" rx="13" ry="11" fill="url(#trkBussard)"/>
  <!-- Secondary engineering hull & glowing navigational deflector dish -->
  <path d="M196 90 L338 82 C354 84 364 94 364 105 C364 116 354 126 338 128 L196 120 C184 114 184 96 196 90Z" fill="url(#trkHull)" stroke="#4c5f82" stroke-width="1.4"/>
  <ellipse cx="358" cy="105" rx="12" ry="15" fill="url(#trkGlow)"/>
  <!-- Dorsal neck -->
  <rect x="308" y="96" width="54" height="18" rx="5" fill="url(#trkDark)"/>
  <!-- Primary saucer section (USS Enterprise) -->
  <ellipse cx="446" cy="105" rx="116" ry="66" fill="url(#trkHull)" stroke="#53678b" stroke-width="2"/>
  <ellipse cx="446" cy="105" rx="92" ry="50" fill="none" stroke="#64789c" stroke-width="1.4" opacity=".6"/>
  <ellipse cx="446" cy="105" rx="56" ry="30" fill="none" stroke="#64789c" stroke-width="1.2" opacity=".5"/>
  <!-- Bridge dome & impulse deck -->
  <ellipse cx="446" cy="105" rx="22" ry="14" fill="#eef5ff" stroke="#53678b" stroke-width="1.5"/>
  <ellipse cx="446" cy="105" rx="9" ry="6" fill="#7fe8ff" opacity=".85"/>
  <rect x="334" y="98" width="14" height="14" rx="3" fill="#ff7043" opacity=".85"/>
  <!-- Registry marking NCC-1701 -->
  <text x="488" y="84" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" letter-spacing="1.2" fill="#2d3b59" transform="rotate(14 488 84)">NCC-1701</text>
  <!-- Rim running lights -->
  <g fill="#bfefff"><circle cx="386" cy="70" r="2"/><circle cx="424" cy="56" r="2"/><circle cx="472" cy="56" r="2"/><circle cx="520" cy="74" r="2"/><circle cx="386" cy="140" r="2"/><circle cx="424" cy="154" r="2"/><circle cx="472" cy="154" r="2"/><circle cx="520" cy="136" r="2"/></g>
</svg>`;

/**
 * The opening is driven by its own animations, not by a separate clock: when the
 * flash starts, the page changes a moment later, under the brightest part, and
 * the cover fades once the cover's fade-out ends it. If the animations never run
 * (a hidden tab), a safety timer still reveals the page and removes the cover.
 */
const REVEAL_AFTER_FLASH_START = 170;
const FADE_AFTER_FLASH_START = 240;
const SAFETY_REVEAL = 4000;
const SAFETY_END = 4700;

let introActive = false;

/** The opening. `reveal` changes the page; it is called once, under the flash. */
function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  const root = document.createElement('div');
  root.className = 'trek-intro';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `<div class="trek-stars"></div><div class="trek-stars b"></div>${SHIP}<div class="trek-streak"></div><div class="trek-flash"></div>`;
  document.body.append(root);
  introActive = true;

  const timers: number[] = [];
  let revealed = false;
  let ended = false;
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const doReveal = (withRing: boolean): void => {
    if (revealed) return;
    revealed = true;
    reveal();
    if (withRing) {
      const ring = document.createElement('div');
      ring.className = 'trek-pop';
      ring.setAttribute('aria-hidden', 'true');
      document.body.append(ring);
      window.setTimeout(() => ring.remove(), 950);
    }
  };
  const end = (): void => {
    if (ended) return;
    ended = true;
    timers.forEach((t) => window.clearTimeout(t));
    document.removeEventListener('keydown', skip);
    root.remove();
    introActive = false;
    finish();
  };
  const skip = (): void => {
    if (ended) return;
    timers.forEach((t) => window.clearTimeout(t));
    timers.length = 0;
    doReveal(false);
    root.classList.add('is-out', 'is-skip');
    timers.push(window.setTimeout(end, 260));
  };

  // The flash starts at the end of the ship's flight.
  root.querySelector('.trek-flash')?.addEventListener('animationstart', () => {
    timers.push(window.setTimeout(() => doReveal(true), REVEAL_AFTER_FLASH_START));
    timers.push(window.setTimeout(() => root.classList.add('is-out'), FADE_AFTER_FLASH_START));
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'trek-out') end();
  });
  timers.push(
    window.setTimeout(() => {
      doReveal(false);
      root.classList.add('is-out');
    }, SAFETY_REVEAL),
    window.setTimeout(end, SAFETY_END),
  );
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  return { done, skip };
}

// ---- Easter eggs ------------------------------------------------------------

type Egg = 'warp' | 'redalert' | 'beam' | 'vulcan';
const EGGS: Egg[] = ['warp', 'redalert', 'beam', 'vulcan'];

function layer(className: string, html = '', lasts = 3200): HTMLElement {
  const node = document.createElement('div');
  node.className = `trek-egg ${className}`;
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = html;
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

/** A card the visitor can see right now, for the transporter. */
function visibleCard(): HTMLElement | null {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
  return cards.length > 0 ? cards[Math.floor(Math.random() * cards.length)]! : null;
}

function play(egg: Egg): void {
  switch (egg) {
    case 'warp':
      layer('trek-warp', '', 2000);
      break;
    case 'redalert':
      layer('trek-red', '', 2900);
      break;
    case 'vulcan':
      layer('trek-vulcan', '<span class="trek-hand">🖖</span><span class="trek-words">Live long and prosper.</span>', 3200);
      break;
    case 'beam': {
      const card = visibleCard();
      if (!card) {
        play('vulcan'); // nothing to beam on this screen
        break;
      }
      card.classList.add('trek-beam');
      window.setTimeout(() => card.classList.remove('trek-beam'), 2000);
      break;
    }
  }
}

function canPlay(): boolean {
  return (
    document.visibilityState === 'visible' &&
    !introActive &&
    !document.documentElement.classList.contains('cutscene') &&
    !document.querySelector('.adm-bar') // not while an officer is editing
  );
}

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
    const choices = EGGS.filter((e) => e !== last);
    last = choices[Math.floor(Math.random() * choices.length)]!;
    play(last);
    schedule(EGG_EVERY_MS);
  };

  const wanted = new URLSearchParams(window.location.search).get('egg');
  if (wanted && (EGGS as string[]).includes(wanted)) timer = window.setTimeout(() => play(wanted as Egg), 1500);
  else schedule(EGG_EVERY_MS);

  return () => {
    stopped = true;
    window.clearTimeout(timer);
    document.querySelectorAll('.trek-egg').forEach((node) => node.remove());
    document.querySelectorAll('.trek-beam').forEach((card) => card.classList.remove('trek-beam'));
  };
}

const extras: Extras = { intro, startEggs };
export default extras;
