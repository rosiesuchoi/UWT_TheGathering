// Final Fantasy extras: a crystal opening when the visitor picks the theme, and,
// while it is on, a few role-playing-game eggs and two hidden ones. Loaded only
// with the theme (src/ui/themes.ts). Styles, including the menu-window look, are
// in src/styles/fin.css.
//
// The opening (about 4.4 s, then the fade): a calm sea at night under stars; a
// crystal of our own rises from the water and glows; a dialogue window slides up
// and types "{club} has joined your party." and the nights; the screen bursts
// into crystal shards, a flash fills it, and the page changes under the light.
// Any click or key skips it.
//
// The eggs, one every 20 seconds while the tab is visible and nobody is editing:
//   damage    numbers pop and bounce off a card on screen, which flinches
//   levelup   a "Level up!" window with three joke stats
//   airship   our own airship drifts across, propellers turning
//   crystals  small crystals float up from the bottom and glint
//   chest     a treasure chest pops up and opens on a joke prize
//   caption   a dialogue window with a Magic joke
// Hidden: the Konami code is a victory (every card on screen hops), and pressing
// the club mark in the nav three times saves your progress and shows the next night.
// Test switch: ?set=fin&egg=damage (or levelup, airship, crystals, chest, caption,
// victory, save).
//
// Final Fantasy belongs to Square Enix, and the Fan Content Policy does not cover
// it. Everything here is generic role-playing-game imagery and our own drawings:
// menu windows, a triangle cursor, damage numbers, a gem-shaped crystal, a
// balloon airship, a wooden chest. No characters, creatures, logos, typefaces,
// music, item or spell names, or interface designs from the games.
import { club } from '../../content';
import '../../styles/fin.css';
import type { Extras } from '../themes';
import { EGG_EVERY_MS, EGG_RETRY_MS } from './timing';

const html = document.documentElement;

const rand = (min: number, max: number): number => min + Math.random() * (max - min);
const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]!;
const shuffled = <T>(list: readonly T[]): T[] => [...list].sort(() => Math.random() - 0.5);

const div = (className: string, markup = ''): HTMLDivElement => {
  const node = document.createElement('div');
  node.className = className;
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = markup;
  return node;
};

/** A line of text inside a window, set as text (it can carry officer-edited words). */
const line = (className: string, text: string): HTMLParagraphElement => {
  const p = document.createElement('p');
  p.className = className;
  p.textContent = text;
  p.style.setProperty('--n', String(Math.max(1, text.length)));
  return p;
};

// ---- Our own drawings ---------------------------------------------------------

/** A plain gem: a six-sided crystal with lit and shaded facets (120 x 240). */
const CRYSTAL = `<svg viewBox="0 0 120 240" aria-hidden="true">
  <path d="M60 4 L14 96 L42 110Z" fill="#e4f6ff"/><path d="M60 4 L42 110 L78 110Z" fill="#b5e2fd"/><path d="M60 4 L78 110 L106 96Z" fill="#7cbdf0"/>
  <path d="M14 96 L42 110 L60 236Z" fill="#62aae6"/><path d="M42 110 L78 110 L60 236Z" fill="#3f88d2"/><path d="M78 110 L106 96 L60 236Z" fill="#2a62ad"/>
  <path d="M60 4 L14 96 L60 236 L106 96Z M14 96 L42 110 L78 110 L106 96 M60 4 L42 110 L60 236 L78 110 L60 4" fill="none" stroke="#f2fbff" stroke-width="1.6" stroke-linejoin="round" opacity=".85"/>
</svg>`;

/** Our own airship: a ribbed balloon, a wooden hull on ropes, a plain pennant, two propellers (320 x 190). */
const AIRSHIP = `<svg viewBox="0 0 320 190" aria-hidden="true"><g stroke="#1a1430" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M40 58 L12 34 L14 60 L12 86Z" fill="#b8543c"/>
  <ellipse cx="160" cy="60" rx="128" ry="46" fill="#e9dcc0"/>
  <path d="M60 30 Q160 4 262 34 M40 60 H282 M60 90 Q160 116 262 86" fill="none" stroke="#b9a684" stroke-width="2.5"/>
  <path d="M110 18 Q102 60 110 102 M160 14 V106 M210 18 Q218 60 210 102" fill="none" stroke="#b9a684" stroke-width="2.5"/>
  <path d="M160 14 V-2" /><path d="M160 -2 L188 6 L160 12Z" fill="#c9453a"/>
  <path d="M96 100 L110 140 M160 106 V142 M224 100 L210 140" fill="none" stroke="#5a3d26" stroke-width="2.5"/>
  <path d="M80 138 H240 L226 166 Q160 180 94 166Z" fill="#8a5632"/><path d="M86 150 H234" fill="none" stroke="#5a3d26" stroke-width="2.5"/>
  <circle cx="124" cy="156" r="5" fill="#ffd98a"/><circle cx="160" cy="158" r="5" fill="#ffd98a"/><circle cx="196" cy="156" r="5" fill="#ffd98a"/>
  <path d="M80 150 H58" fill="none"/><g class="prop"><ellipse cx="52" cy="150" rx="5" ry="20" fill="#cfd6e6"/></g>
  <path d="M240 150 H262" fill="none"/><g class="prop"><ellipse cx="268" cy="150" rx="5" ry="20" fill="#cfd6e6"/></g>
</g></svg>`;

/** A wooden chest with iron bands and a lid that opens (160 x 150). */
const CHEST = `<svg viewBox="0 0 160 150" aria-hidden="true"><g stroke="#1a1430" stroke-width="4" stroke-linejoin="round">
  <rect x="14" y="66" width="132" height="76" rx="6" fill="#8a5632"/>
  <path d="M14 88 H146" fill="none" stroke="#5a3d26" stroke-width="3"/>
  <rect x="34" y="66" width="14" height="76" fill="#b7bcc9"/><rect x="112" y="66" width="14" height="76" fill="#b7bcc9"/>
  <rect x="68" y="78" width="24" height="26" rx="3" fill="#e3b84a"/><circle cx="80" cy="90" r="4" fill="#1a1430" stroke="none"/>
  <g class="lid"><path d="M14 66 V44 Q80 0 146 44 V66Z" fill="#9b6238"/><path d="M34 66 V34 M126 66 V34" stroke="#b7bcc9" stroke-width="12"/><path d="M14 66 V44 Q80 0 146 44 V66Z" fill="none"/></g>
</g></svg>`;

/** The days and time of the club's nights, from club.json ("Thursdays and Fridays, 6 PM."). */
function nightsLine(): string {
  const nights = club.nights;
  if (nights.length === 0) return 'Commander nights, every week.';
  const days = nights.map((n) => `${n.day}s`).join(' and ');
  const times = Array.from(new Set(nights.map((n) => n.time)));
  return times.length === 1 ? `${days}, ${times[0]}.` : `${nights.map((n) => `${n.day}s ${n.time}`).join(', ')}.`;
}

// ---- The opening --------------------------------------------------------------

const SAFETY_MS = 8000;
let introActive = false;

function intro(reveal: () => void): { done: Promise<void>; skip: () => void } {
  // Crystal shards that burst out from the middle when the battle starts.
  const shards = Array.from({ length: 34 }, (_, i) => {
    const a = (i / 34) * 360 + rand(-5, 5);
    return `<i style="--a:${a.toFixed(0)}deg;--r:${rand(40, 85).toFixed(0)}vmax;--spin:${rand(-540, 540).toFixed(0)}deg;--w:${rand(4, 11).toFixed(1)}vmin;--d:${rand(0, 0.12).toFixed(2)}s"></i>`;
  }).join('');
  const root = div(
    'fin-intro',
    `<div class="fin-stars"></div><div class="fin-sea"></div><div class="fin-glow"></div><div class="fin-crystal"><div class="fin-rays"></div>${CRYSTAL}</div><div class="fin-win fin-say"><span class="fin-more">▼</span></div><div class="fin-swirl"></div><div class="fin-shards">${shards}</div><div class="fin-flash"></div>`,
  );
  const say = root.querySelector<HTMLElement>('.fin-say')!;
  say.prepend(line('fin-l1', `${club.name} has joined your party.`), line('fin-l2', nightsLine()));
  document.body.append(root);
  introActive = true;
  const flash = root.querySelector<HTMLElement>('.fin-flash')!;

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

  // The flash fills the screen: change the page now and fade.
  flash.addEventListener('animationend', (e) => {
    if (e.animationName !== 'fin-flash') return;
    doReveal();
    root.classList.add('is-out');
  });
  root.addEventListener('animationend', (e) => {
    if (e.target === root && e.animationName === 'fin-out') end();
  });
  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  // If the animations never run (a hidden tab), the page still ends up revealed and the cover gone.
  timers.push(window.setTimeout(skip, SAFETY_MS));
  return { done, skip };
}

// ---- Eggs ---------------------------------------------------------------------

type Egg = 'damage' | 'levelup' | 'airship' | 'crystals' | 'chest' | 'caption' | 'victory' | 'save';
const EGGS: Egg[] = ['damage', 'levelup', 'airship', 'crystals', 'chest', 'caption', 'victory', 'save'];
let busy = false;

function hold(ms: number): void {
  busy = true;
  window.setTimeout(() => (busy = false), ms);
}

function layer(className: string, markup: string, lasts: number): HTMLElement {
  const node = div(`fin-egg ${className}`, markup);
  document.body.append(node);
  window.setTimeout(() => node.remove(), lasts);
  return node;
}

/**
 * A dialogue window, its lines typed in one after another. At the bottom of the
 * screen, or at the top (`top`) when something else is showing at the bottom.
 */
function box(lines: string[], lasts = 4600, title?: string, top = false): void {
  hold(lasts + 100);
  const node = layer(`fin-box fin-win${top ? ' top' : ''}`, '<span class="fin-more">▼</span>', lasts);
  node.style.setProperty('--life', `${lasts}ms`);
  const parts = lines.map((text, i) => {
    const p = line('fin-line', text);
    p.style.setProperty('--at', `${(0.25 + i * 0.55).toFixed(2)}s`);
    return p;
  });
  if (title) parts.unshift(line('fin-title', title));
  node.prepend(...parts);
}

function visibleCards(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('main .card:not(.cardback)')).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.width > 80 && r.top > 70 && r.bottom < window.innerHeight && r.left > 0 && r.right < window.innerWidth;
  });
}

/** Numbers that pop off a card. Commander numbers, plus a miss and a heal. */
const HITS = ['40', '21', '13', '7', '3', '99', 'Miss'];

function damage(): void {
  hold(2600);
  const cards = visibleCards();
  const card = cards.length > 0 ? pick(cards) : null;
  const r = card?.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
  const y = r ? r.top + r.height * 0.3 : window.innerHeight * 0.4;
  const pops = [...shuffled(HITS).slice(0, 2), `+${pick([5, 10, 20])}`];
  const node = layer('fin-pops', pops.map((text, i) => `<b class="${text.startsWith('+') ? 'heal' : ''}" style="--i:${i};--dx:${(i - 1) * 84}px"></b>`).join(''), 2500);
  node.style.setProperty('--x', `${x.toFixed(0)}px`);
  node.style.setProperty('--y', `${y.toFixed(0)}px`);
  node.querySelectorAll('b').forEach((b, i) => (b.textContent = pops[i]!));
  if (card) {
    card.classList.add('fin-hit');
    window.setTimeout(() => card.classList.remove('fin-hit'), 1400);
  }
}

/** Stats that go up on a level up. Magic jokes, not facts about the club. */
const STATS = [
  'Hand size +0',
  'Commander tax +2',
  'Lands in play +1',
  'Life total: still 40',
  'Patience +1',
  'Mulligans taken -1',
  'Cards drawn +7',
];

function levelup(): void {
  box(shuffled(STATS).slice(0, 3), 4800, 'Level up!');
}

function airship(): void {
  hold(9100);
  const node = layer(`fin-airship ${Math.random() < 0.5 ? 'l' : 'r'}`, AIRSHIP, 9000);
  node.style.setProperty('--y', `${rand(10, 40).toFixed(0)}vh`);
}

function crystals(count = 7, lasts = 5000): void {
  hold(lasts + 100);
  const gems = Array.from(
    { length: count },
    () => `<i style="--x:${rand(4, 92).toFixed(0)}vw;--s:${rand(28, 70).toFixed(0)}px;--d:${rand(0, 1.4).toFixed(2)}s;--t:${rand(2.6, 3.6).toFixed(2)}s;--rot:${rand(-40, 40).toFixed(0)}deg">${CRYSTAL}</i>`,
  ).join('');
  layer('fin-gems', gems, lasts);
}

/** What the chest holds. Magic jokes. */
const LOOT = ['one basic land.', 'a sleeve with no card in it.', 'the first turn. Use it wisely.', 'a token. You choose what it is.', 'a dice for counting life. It is a 6.'];

function chest(): void {
  hold(5300);
  layer(`fin-chest ${Math.random() < 0.5 ? 'l' : 'r'}`, `<div class="glow"></div>${CHEST}`, 5200);
  window.setTimeout(() => box([`Received ${pick(LOOT)}`], 3600, undefined, true), 1300);
}

/** Dialogue lines. Magic jokes, not facts about the club. */
const JOKES = [
  'You draw a card. It is a land. It is always a land.',
  'Your opponent casts an instant at end of turn. Classic.',
  'Your party is at full health: 40 each.',
  'The shuffle is complete. Fate is sealed.',
  'Board wipe incoming. Everyone is sad.',
];

function caption(): void {
  box([pick(JOKES)], 4200);
}

function victory(): void {
  hold(3600);
  visibleCards().forEach((card, i) => {
    card.style.setProperty('--i', String(i));
    card.classList.add('fin-hop');
    window.setTimeout(() => card.classList.remove('fin-hop'), 2200);
  });
  layer('fin-victory', '<span>Victory!</span>', 3200);
  crystals(10, 3500);
}

function save(): void {
  const night = club.nights[0];
  layer('fin-savept', '', 4800);
  box([night ? `Progress saved. Next session: ${night.day}s, ${night.time}, at ${night.venue}.` : 'Progress saved.'], 4600);
}

function play(egg: Egg): void {
  switch (egg) {
    case 'damage':
      return damage();
    case 'levelup':
      return levelup();
    case 'airship':
      return airship();
    case 'crystals':
      return crystals();
    case 'chest':
      return chest();
    case 'caption':
      return caption();
    case 'victory':
      return victory();
    case 'save':
      return save();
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
    const pool: Egg[] = ['damage', 'damage', 'levelup', 'airship', 'airship', 'crystals', 'chest', 'chest', 'caption'];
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
      if (canPlay()) play('victory');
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
      if (canPlay()) save();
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
    document.querySelectorAll('.fin-egg').forEach((node) => node.remove());
    document.querySelectorAll('.fin-hit, .fin-hop').forEach((node) => node.classList.remove('fin-hit', 'fin-hop'));
    busy = false;
  };
}

// Development only: lets a test play an egg at a chosen moment (window.__finEgg('damage')).
if (import.meta.env.DEV) Object.assign(window, { __finEgg: play });

const extras: Extras = { intro, startEggs };
export default extras;
