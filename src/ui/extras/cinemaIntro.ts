// Pure DOM + CSS 3D + SVG + GSAP ufotable / MAPPA-inspired Anime Entrance Director
// (ZERO <canvas>, ZERO Three.js, ZERO chase cards).
//
// Layers theatrical painted anime key-art plates with signature Japanese studio
// `satsuei` (digital compositing): volumetric god-rays, horizontal anamorphic
// lens flares, drifting luminous mana/ember motes, RGB chromatic aberration
// impact punches, stark B&W ink sakuga impact frames, animated SVG lightning &
// energy smear arcs, speed-ramped camera whips, and pure CSS 3D painted
// screen-shatter reveals (Tarkir / Ugin & Reality Fracture).
import gsap from 'gsap';
import '../../styles/cinema-intro.css';

export interface IntroHandle {
  done: Promise<void>;
  skip(): void;
}

type SmearKind = 'lightning' | 'slash' | 'flame' | 'wave';

interface SmearBeat {
  at: number;
  kind: SmearKind;
  color?: string;
  flip?: boolean;
}

interface CinemaCut {
  file?: string;
  bgGradient?: string;
  startSec: number;
  endSec: number;
  fromScale: number;
  toScale: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  fromRot?: number;
  toRot?: number;
  filterFrom?: string;
  filterTo?: string;
  ease?: string;
  speedlines?: boolean;
  shakeAt?: number[];
  shakePower?: number;
  shockAt?: number[];
  flareAt?: number[];
  chromaAt?: number[];
  smears?: SmearBeat[];
  word?: string;
  wordGlow?: string;
  impactAtEnd?: boolean;
}

interface CssShatterSpec {
  atSec: number;
  file?: string;
  tint?: string;
  glowColor: string;
  durationSec: number;
}

type DecorKind = 'ugin' | 'blackhole' | 'eclipse' | 'lights' | 'rift' | 'tlaOrbs';

interface CinemaSceneSpec {
  code: string;
  bg: string;
  accent: string;
  flash: string;
  totalSec: number;
  flashStartSec: number;
  embers?: number;
  decor?: DecorKind;
  cuts: CinemaCut[];
  shatter?: CssShatterSpec;
}

export const CINEMA_SCENES: Record<string, CinemaSceneSpec> = {
  /**
   * Tarkir: Dragonstorm — Ugin, the Spirit Dragon (ufotable / MAPPA Flagship Climax)
   * Twilight Tarkir storm steppe -> Ugin manifests inside 3D planeswalker rings ->
   * Colorless Ghostfire beam overload -> Pure CSS 3D painted screen shatter!
   */
  tdm: {
    code: 'tdm',
    bg: '#060c18',
    accent: '#7af4ff',
    flash: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #c8fbff 44%, #38dcff 82%, transparent 100%)',
    totalSec: 5.15,
    flashStartSec: 3.88,
    embers: 22,
    decor: 'ugin',
    cuts: [
      {
        file: 'tdm-steppe.webp',
        startSec: 0,
        endSec: 1.24,
        fromScale: 1.04,
        toScale: 1.32,
        fromY: 2.2,
        toY: -2.4,
        fromRot: -0.6,
        toRot: 0.7,
        filterFrom: 'brightness(0.92) contrast(1.16) saturate(1.18)',
        filterTo: 'brightness(1.18) contrast(1.26) saturate(1.3)',
        ease: 'power3.in',
        shakeAt: [0.68, 1.06],
        shakePower: 10,
        flareAt: [0.7],
        chromaAt: [0.7],
        smears: [{ at: 0.64, kind: 'lightning', color: '#8efcff' }],
        impactAtEnd: true,
      },
      {
        file: 'tdm-ugin-rise.webp',
        startSec: 1.24,
        endSec: 2.66,
        fromScale: 1.26,
        toScale: 1.06,
        fromY: -2.2,
        toY: 1.2,
        fromRot: 1.0,
        toRot: -0.6,
        filterFrom: 'brightness(1.38) contrast(1.24) saturate(1.28)',
        filterTo: 'brightness(1.12) contrast(1.18) saturate(1.22)',
        ease: 'power3.out',
        shakeAt: [0.04, 1.15],
        shakePower: 13,
        shockAt: [0.05, 1.18],
        flareAt: [0.06, 1.16],
        chromaAt: [0.04, 1.16],
        smears: [
          { at: 0.14, kind: 'slash', color: '#a8ffff' },
          { at: 1.1, kind: 'lightning', color: '#78f4ff', flip: true },
        ],
        impactAtEnd: true,
      },
      {
        file: 'tdm-ugin-blast.webp',
        startSec: 2.66,
        endSec: 3.88,
        fromScale: 1.08,
        toScale: 1.44,
        fromX: -1.4,
        toX: 1.4,
        fromRot: -1.2,
        toRot: 1.4,
        filterFrom: 'brightness(1.42) contrast(1.28) saturate(1.35)',
        filterTo: 'brightness(1.68) contrast(1.36) saturate(1.42)',
        ease: 'power4.in',
        speedlines: true,
        shakeAt: [0.04, 0.48, 0.88, 1.06],
        shakePower: 17,
        shockAt: [0.05, 0.56, 0.96],
        flareAt: [0.05, 0.58, 0.98],
        chromaAt: [0.04, 0.54, 0.96],
        smears: [
          { at: 0.08, kind: 'lightning', color: '#ffffff' },
          { at: 0.55, kind: 'slash', color: '#6ef2ff', flip: true },
          { at: 0.92, kind: 'lightning', color: '#a8ffff' },
        ],
        impactAtEnd: true,
      },
    ],
    shatter: {
      atSec: 3.88,
      file: 'tdm-ugin-blast.webp',
      glowColor: '#8efcff',
      durationSec: 1.26,
    },
  },

  /**
   * Innistrad Remastered — Gothic moonrise & lightning-torn cathedral sky.
   */
  inr: {
    code: 'inr',
    bg: '#0c0710',
    accent: '#f0cc7a',
    flash: 'radial-gradient(circle at 50% 42%, #ffffff 0%, #fff6e0 46%, #d9b26a 80%, #3d1228 100%)',
    totalSec: 4.5,
    flashStartSec: 3.9,
    embers: 16,
    cuts: [
      {
        file: 'inr-manor.webp',
        startSec: 0,
        endSec: 4.35,
        fromScale: 1.04,
        toScale: 1.36,
        fromY: 2.4,
        toY: -2.4,
        filterFrom: 'brightness(0.95) contrast(1.18) saturate(1.14)',
        filterTo: 'brightness(1.2) contrast(1.28) saturate(1.26)',
        ease: 'power2.in',
        speedlines: true,
        shakeAt: [1.45, 3.15],
        shakePower: 11,
        shockAt: [1.48, 3.18],
        flareAt: [1.48, 3.22],
        chromaAt: [1.46, 3.18],
        smears: [
          { at: 1.4, kind: 'lightning', color: '#ffe5a3' },
          { at: 3.12, kind: 'slash', color: '#ff8ea8', flip: true },
        ],
        impactAtEnd: true,
      },
    ],
  },

  /**
   * Aetherdrift — Rain-slick cyber night starting grid & supersonic nitro launch.
   */
  dft: {
    code: 'dft',
    bg: '#061318',
    accent: '#ff9f2e',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff2c4 46%, #ff9f2e 82%, #0a3a45 100%)',
    totalSec: 4.6,
    flashStartSec: 4.0,
    embers: 20,
    decor: 'lights',
    cuts: [
      {
        file: 'dft-grid.webp',
        startSec: 0,
        endSec: 1.85,
        fromScale: 1.04,
        toScale: 1.2,
        fromX: 1.4,
        toX: -1.6,
        filterFrom: 'brightness(1.04) contrast(1.16) saturate(1.22)',
        filterTo: 'brightness(1.18) contrast(1.24) saturate(1.3)',
        ease: 'power2.in',
        shakeAt: [0.5, 1.0, 1.5],
        shakePower: 9,
        impactAtEnd: true,
      },
      {
        file: 'dft-grid.webp',
        startSec: 1.85,
        endSec: 4.45,
        fromScale: 1.2,
        toScale: 1.62,
        fromX: -1.8,
        toX: 3.4,
        fromRot: -1.2,
        toRot: 1.5,
        filterFrom: 'brightness(1.32) contrast(1.24) saturate(1.32)',
        filterTo: 'brightness(1.22) contrast(1.3) saturate(1.4)',
        ease: 'power3.in',
        speedlines: true,
        word: 'Go!',
        wordGlow: 'rgba(67, 255, 122, .95)',
        shakeAt: [0.05, 0.95, 1.75],
        shakePower: 16,
        shockAt: [0.06, 1.15],
        flareAt: [0.06, 1.2, 2.0],
        chromaAt: [0.05, 1.15, 1.95],
        smears: [
          { at: 0.08, kind: 'flame', color: '#ffae3b' },
          { at: 1.1, kind: 'slash', color: '#43ff9c', flip: true },
        ],
        impactAtEnd: true,
      },
    ],
  },

  /**
   * Edge of Eternities — Ringed gas giant -> Sothera Black Hole Singularity.
   */
  eoe: {
    code: 'eoe',
    bg: '#050614',
    accent: '#5fd3e6',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #d8faff 45%, #5fd3e6 80%, #151842 100%)',
    totalSec: 4.7,
    flashStartSec: 4.1,
    embers: 18,
    decor: 'blackhole',
    cuts: [
      {
        file: 'eoe-nebula.webp',
        startSec: 0,
        endSec: 2.25,
        fromScale: 1.04,
        toScale: 1.28,
        fromX: -1.6,
        toX: 1.8,
        ease: 'power2.inOut',
        flareAt: [0.9],
        impactAtEnd: true,
      },
      {
        bgGradient: 'radial-gradient(58% 58% at 50% 48%, #212e70 0%, #090b24 54%, #03040d 100%)',
        startSec: 2.25,
        endSec: 4.55,
        fromScale: 1.0,
        toScale: 1.28,
        ease: 'power3.in',
        speedlines: true,
        shakeAt: [0.08, 1.35],
        shakePower: 14,
        shockAt: [0.1, 1.15, 1.85],
        flareAt: [0.1, 1.35, 1.95],
        chromaAt: [0.08, 1.35],
        smears: [{ at: 1.22, kind: 'wave', color: '#78e8ff' }],
        impactAtEnd: true,
      },
    ],
  },

  /**
   * Lorwyn Eclipsed — Sunlit fairytale meadow -> Twilight Solar Eclipse corona.
   */
  ecl: {
    code: 'ecl',
    bg: '#101d18',
    accent: '#f5cdea',
    flash: 'radial-gradient(circle at 50% 38%, #ffffff 0%, #fae6f6 48%, #c798e6 82%, #173d33 100%)',
    totalSec: 4.8,
    flashStartSec: 4.2,
    embers: 20,
    decor: 'eclipse',
    cuts: [
      {
        file: 'ecl-meadow.webp',
        startSec: 0,
        endSec: 4.65,
        fromScale: 1.04,
        toScale: 1.32,
        fromY: 1.4,
        toY: -1.6,
        filterFrom: 'brightness(1.08) saturate(1.16)',
        filterTo: 'brightness(0.42) contrast(1.28) saturate(1.48) hue-rotate(-48deg)',
        ease: 'power2.inOut',
        shockAt: [1.95, 3.45],
        flareAt: [3.42, 3.95],
        chromaAt: [3.44],
        smears: [{ at: 3.4, kind: 'wave', color: '#f5cdea' }],
        impactAtEnd: true,
      },
    ],
  },

  /**
   * Reality Fracture — Neon Dimensional Rift + Pure CSS 3D Screen Shatter.
   */
  fra: {
    code: 'fra',
    bg: '#10061c',
    accent: '#3be0d0',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #c8fff9 44%, #ff86de 80%, rgba(16, 6, 28, 0) 100%)',
    totalSec: 4.9,
    flashStartSec: 3.7,
    embers: 20,
    decor: 'rift',
    cuts: [
      {
        bgGradient: 'radial-gradient(68% 62% at 50% 50%, #521a85 0%, #1d0938 54%, #090312 100%)',
        startSec: 0,
        endSec: 3.7,
        fromScale: 1.0,
        toScale: 1.24,
        ease: 'power3.in',
        speedlines: true,
        shakeAt: [0.85, 2.15, 3.25],
        shakePower: 15,
        shockAt: [0.85, 2.15, 3.25],
        flareAt: [0.85, 2.2, 3.3],
        chromaAt: [0.85, 2.15, 3.25],
        smears: [
          { at: 0.8, kind: 'lightning', color: '#3be0d0' },
          { at: 2.1, kind: 'slash', color: '#ff86de', flip: true },
          { at: 3.18, kind: 'lightning', color: '#ffffff' },
        ],
        impactAtEnd: true,
      },
    ],
    shatter: {
      atSec: 3.7,
      tint: 'linear-gradient(135deg, #32115c 0%, #15072b 52%, #0e3240 100%)',
      glowColor: '#3be0d0',
      durationSec: 1.2,
    },
  },

  /**
   * Avatar: The Last Airbender — ufotable 4-Element Painted Sakuga Sequence.
   */
  tla: {
    code: 'tla',
    bg: '#08121b',
    accent: '#ffd783',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff6dd 44%, #bfe9ff 82%, #164e63 100%)',
    totalSec: 4.9,
    flashStartSec: 4.35,
    embers: 22,
    decor: 'tlaOrbs',
    cuts: [
      {
        file: 'tla-fire.webp',
        startSec: 0,
        endSec: 0.92,
        fromScale: 1.08,
        toScale: 1.3,
        fromY: 3.5,
        toY: -3.5,
        ease: 'power2.out',
        word: 'Fire',
        wordGlow: 'rgba(255, 122, 42, .94)',
        shakeAt: [0.06],
        shakePower: 10,
        flareAt: [0.12],
        chromaAt: [0.06],
        smears: [{ at: 0.16, kind: 'flame', color: '#ff8b38' }],
        impactAtEnd: true,
      },
      {
        file: 'tla-earth.webp',
        startSec: 0.92,
        endSec: 1.84,
        fromScale: 1.14,
        toScale: 1.32,
        fromY: 4.2,
        toY: -2.2,
        ease: 'power3.out',
        word: 'Earth',
        wordGlow: 'rgba(143, 211, 106, .92)',
        shakeAt: [0.04, 0.34],
        shakePower: 15,
        shockAt: [0.06],
        chromaAt: [0.04],
        smears: [{ at: 0.12, kind: 'slash', color: '#9ee878', flip: true }],
        impactAtEnd: true,
      },
      {
        file: 'tla-water.webp',
        startSec: 1.84,
        endSec: 2.76,
        fromScale: 1.08,
        toScale: 1.26,
        fromX: -3.4,
        toX: 3.4,
        fromRot: -1.0,
        toRot: 1.0,
        ease: 'power2.inOut',
        word: 'Water',
        wordGlow: 'rgba(94, 200, 255, .96)',
        flareAt: [0.18],
        smears: [{ at: 0.14, kind: 'wave', color: '#6cd2ff' }],
        impactAtEnd: true,
      },
      {
        file: 'tla-air.webp',
        startSec: 2.76,
        endSec: 3.68,
        fromScale: 1.06,
        toScale: 1.32,
        fromRot: -1.8,
        toRot: 2.4,
        ease: 'power2.in',
        speedlines: true,
        word: 'Air',
        wordGlow: 'rgba(235, 248, 255, .98)',
        flareAt: [0.22],
        chromaAt: [0.06],
        smears: [{ at: 0.18, kind: 'wave', color: '#eefaff', flip: true }],
        impactAtEnd: true,
      },
      {
        bgGradient: 'radial-gradient(60% 60% at 50% 50%, #19445c 0%, #07111c 62%, #03080e 100%)',
        startSec: 3.68,
        endSec: 4.85,
        fromScale: 1.0,
        toScale: 1.14,
        ease: 'power2.in',
        speedlines: true,
        flareAt: [0.42],
        chromaAt: [0.52],
      },
    ],
  },
};

export function getCinemaScene(code: string): CinemaSceneSpec | null {
  const mode = new URLSearchParams(window.location.search).get('introMode');
  if (mode === 'svg') return null;
  return Object.hasOwn(CINEMA_SCENES, code) ? CINEMA_SCENES[code]! : null;
}

const PRELOAD_TIMEOUT_MS = 3500;
const FADE_OUT_SEC = 0.54;
const SKIP_FADE_MS = 240;

const SVG_NS = 'http://www.w3.org/2000/svg';

function introAssetUrl(file: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}intros/${file}`;
}

function preloadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function preloadAll(urls: Array<string | null>): Promise<Array<HTMLImageElement | null>> {
  const unique = Array.from(new Set(urls.filter((u): u is string => Boolean(u))));
  if (unique.length === 0) return Promise.resolve(urls.map(() => null));
  const map = new Map<string, Promise<HTMLImageElement | null>>();
  for (const u of unique) map.set(u, preloadImage(u));
  const all = Promise.all(urls.map((u) => (u ? map.get(u)! : Promise.resolve(null))));
  const timer = new Promise<never>((_, reject) => window.setTimeout(() => reject(new Error('Preload timeout')), PRELOAD_TIMEOUT_MS));
  return Promise.race([all, timer]);
}

/** Deterministic PRNG for ember placement and polygonal shatter mesh. */
function makeRng(seedStart: number): (min: number, max: number) => number {
  let seed = seedStart;
  return (min: number, max: number): number => {
    seed = (seed * 16807) % 2147483647;
    return min + ((seed - 1) / 2147483646) * (max - min);
  };
}

/** Populates ufotable-style drifting luminous bokeh/ember particles (pure CSS). */
function buildEmbers(count: number): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.className = 'cinema-embers';
  const rnd = makeRng(137);
  for (let i = 0; i < count; i++) {
    const mote = document.createElement('i');
    const size = rnd(3, 10);
    const blur = size > 7 ? rnd(1, 2.8) : 0;
    mote.style.cssText = [
      `--ex:${rnd(4, 96).toFixed(1)}%`,
      `--es:${size.toFixed(1)}px`,
      `--eb:${blur.toFixed(1)}px`,
      `--ed:${rnd(2.0, 4.2).toFixed(2)}s`,
      `--edelay:${(-rnd(0, 3.4)).toFixed(2)}s`,
      `--edrift:${rnd(-70, 85).toFixed(0)}px`,
      `--eo:${rnd(0.5, 0.95).toFixed(2)}`,
    ].join(';');
    wrap.append(mote);
  }
  return wrap;
}

/** Builds a stark MAPPA / yutapon B&W ink-burst sakuga impact frame SVG. */
function buildImpactSvg(): string {
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <g stroke="#ffffff" stroke-linecap="round" fill="none" opacity="0.92">
      <path d="M800 450 L120 40 M800 450 L460 10 M800 450 L1160 20 M800 450 L1520 70 M800 450 L1580 430 M800 450 L1490 830 M800 450 L1080 890 M800 450 L510 890 M800 450 L90 820 M800 450 L20 460" stroke-width="5"/>
      <path d="M800 450 L620 260 L540 280 L280 90 M800 450 L1020 250 L1140 275 L1410 120 M800 450 L590 640 L450 615 L170 790 M800 450 L1040 650 L1210 620 L1460 800" stroke-width="8"/>
    </g>
    <polygon points="800,190 842,378 1030,340 886,450 1045,565 846,522 800,715 754,522 555,565 714,450 570,340 758,378" fill="#ffffff" opacity="0.86"/>
  </svg>`;
}

/** SVG path data for ufotable / MAPPA animated sakuga energy smear overlays. */
const SMEAR_PATHS: Record<SmearKind, string[]> = {
  lightning: [
    'M 40 120 L 290 215 L 255 260 L 520 355 L 485 405 L 820 495 L 785 550 L 1160 655 L 1130 705 L 1560 830',
    'M 290 215 L 455 110 L 580 140 L 670 85',
    'M 520 355 L 710 250 L 845 275 L 980 190',
    'M 820 495 L 670 615 L 540 605 L 410 725',
  ],
  slash: [
    'M -40 720 Q 560 440 1640 130',
    'M 40 790 Q 640 500 1620 210',
  ],
  flame: [
    'M -60 760 C 260 660 420 340 760 390 C 1060 435 1220 180 1660 120',
    'M 80 860 C 420 690 610 470 960 510 C 1220 540 1380 340 1650 260',
  ],
  wave: [
    'M -40 560 C 280 280 620 700 980 390 C 1240 170 1440 420 1660 280',
    'M -20 650 C 340 390 680 780 1040 480 C 1300 260 1480 480 1640 360',
  ],
};

/** Animates a crisp ufotable/MAPPA stroke-dashoffset energy smear across the screen. */
function scheduleSmear(host: HTMLDivElement, master: gsap.core.Timeline, beat: SmearBeat, atSec: number, defaultColor: string): void {
  const color = beat.color ?? defaultColor;
  const isBolt = beat.kind === 'lightning';
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1600 900');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  if (beat.flip) svg.style.transform = 'scaleX(-1)';

  const g = document.createElementNS(SVG_NS, 'g');
  g.setAttribute('fill', 'none');
  g.setAttribute('stroke-linecap', isBolt ? 'butt' : 'round');
  g.setAttribute('stroke-linejoin', isBolt ? 'miter' : 'round');
  svg.append(g);
  host.append(svg);

  const strokes: SVGPathElement[] = [];
  SMEAR_PATHS[beat.kind].forEach((d, pathIdx) => {
    const isBranch = isBolt && pathIdx > 0;
    // Glowing outer aura stroke
    const aura = document.createElementNS(SVG_NS, 'path');
    aura.setAttribute('d', d);
    aura.setAttribute('stroke', color);
    aura.setAttribute('stroke-width', isBolt ? (isBranch ? '5' : '9') : beat.kind === 'slash' ? '20' : '14');
    aura.setAttribute('opacity', isBranch ? '0.62' : '0.74');
    aura.style.filter = `drop-shadow(0 0 18px ${color})`;

    // White-hot anime core filament
    const core = document.createElementNS(SVG_NS, 'path');
    core.setAttribute('d', d);
    core.setAttribute('stroke', '#ffffff');
    core.setAttribute('stroke-width', isBolt ? (isBranch ? '1.6' : '2.6') : beat.kind === 'slash' ? '5' : '3.8');
    core.style.filter = `drop-shadow(0 0 8px #ffffff)`;

    g.append(aura, core);
    strokes.push(aura, core);
  });

  master.set(svg, { opacity: 0 }, 0);
  master.set(svg, { opacity: 1 }, atSec);
  strokes.forEach((p, idx) => {
    const len = 2400;
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
    const delay = (idx >> 1) * 0.035;
    master.fromTo(
      p,
      { strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 0.24, ease: 'power3.out' },
      atSec + delay,
    );
    master.to(
      p,
      { strokeDashoffset: -len, opacity: 0, duration: 0.26, ease: 'power2.in' },
      atSec + delay + 0.16,
    );
  });
  master.set(svg, { opacity: 0 }, atSec + 0.56);
}

/** Builds jagged CSS clip-path polygonal shards + fracture SVG lines (pure DOM, zero canvas!). */
function buildCssShatter(spec: CssShatterSpec): { wrap: HTMLDivElement; cracks: HTMLDivElement; shards: Array<{ el: HTMLDivElement; cx: number; cy: number }> } {
  const wrap = document.createElement('div');
  wrap.className = 'cinema-shatter';
  const cracks = document.createElement('div');
  cracks.className = 'cinema-cracks';

  const cols = 5;
  const rows = 4;
  const grid: Array<Array<[number, number]>> = [];
  const rnd = makeRng(42);

  for (let r = 0; r <= rows; r++) {
    const row: Array<[number, number]> = [];
    for (let c = 0; c <= cols; c++) {
      let x = (c / cols) * 100;
      let y = (r / rows) * 100;
      if (c > 0 && c < cols) x += rnd(-6.5, 6.5);
      if (r > 0 && r < rows) y += rnd(-7.5, 7.5);
      row.push([x, y]);
    }
    grid.push(row);
  }

  const shards: Array<{ el: HTMLDivElement; cx: number; cy: number }> = [];
  const linePaths: string[] = [];
  const bgStyle = spec.file
    ? `background-image:url("${introAssetUrl(spec.file)}");`
    : `background:${spec.tint ?? 'linear-gradient(135deg,#250c44,#0d2533)'};`;

  const pushTri = (a: [number, number], b: [number, number], c: [number, number]): void => {
    const cx = (a[0] + b[0] + c[0]) / 3;
    const cy = (a[1] + b[1] + c[1]) / 3;
    const el = document.createElement('div');
    el.className = 'cinema-shard';
    el.style.cssText = `${bgStyle}--ox:${cx.toFixed(1)}%;--oy:${cy.toFixed(1)}%;--cs-shard-glow:${spec.glowColor};clip-path:polygon(${a[0].toFixed(1)}% ${a[1].toFixed(1)}%, ${b[0].toFixed(1)}% ${b[1].toFixed(1)}%, ${c[0].toFixed(1)}% ${c[1].toFixed(1)}%);`;
    wrap.append(el);
    shards.push({ el, cx, cy });
    linePaths.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`);
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tl = grid[r]![c]!;
      const tr = grid[r]![c + 1]!;
      const bl = grid[r + 1]![c]!;
      const br = grid[r + 1]![c + 1]!;
      if ((r + c) % 2 === 0) {
        pushTri(tl, tr, br);
        pushTri(tl, br, bl);
      } else {
        pushTri(tl, tr, bl);
        pushTri(tr, br, bl);
      }
    }
  }

  cracks.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${linePaths.join(' ')}" fill="none" stroke="${spec.glowColor}" stroke-width=".48" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 8px ${spec.glowColor})"/></svg>`;
  return { wrap, cracks, shards };
}

function mountDecor(decor: DecorKind | undefined, host: HTMLDivElement, master: gsap.core.Timeline, spec: CinemaSceneSpec): void {
  if (!decor) return;
  if (decor === 'ugin') {
    const rings = document.createElement('div');
    rings.className = 'cs-ugin-rings';
    rings.innerHTML = '<i></i><i></i><i></i>';
    host.append(rings);
    master.fromTo(rings, { opacity: 0, scale: 0.72 }, { opacity: 0.96, scale: 1.04, duration: 0.55, ease: 'power3.out' }, 1.26);
    master.to(rings, { scale: 1.48, opacity: 1, duration: 1.15, ease: 'power4.in' }, 2.68);
  } else if (decor === 'blackhole') {
    const bh = document.createElement('div');
    bh.className = 'cs-blackhole';
    bh.innerHTML = '<div class="cs-bh-disk"></div><div class="cs-bh-core"></div>';
    host.append(bh);
    master.fromTo(bh, { opacity: 0, scale: 0.32 }, { opacity: 0.98, scale: 1.42, duration: 2.2, ease: 'power3.in' }, 2.35);
  } else if (decor === 'eclipse') {
    const ec = document.createElement('div');
    ec.className = 'cs-eclipse';
    ec.innerHTML = '<div class="cs-eclipse-sun"></div><div class="cs-eclipse-moon"></div><div class="cs-eclipse-bead"></div>';
    host.append(ec);
    const moon = ec.querySelector<HTMLElement>('.cs-eclipse-moon')!;
    const bead = ec.querySelector<HTMLElement>('.cs-eclipse-bead')!;
    master.to(ec, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.35);
    master.to(moon, { xPercent: 90, duration: 2.8, ease: 'power2.inOut' }, 0.65);
    master.to(bead, { opacity: 1, scale: 2.0, duration: 0.45, ease: 'power2.out' }, 3.4);
  } else if (decor === 'lights') {
    const box = document.createElement('div');
    box.className = 'cs-lights';
    box.innerHTML = '<i></i><i></i><i></i><i></i><i></i>';
    host.append(box);
    const bulbs = Array.from(box.querySelectorAll('i'));
    master.to(box, { opacity: 1, duration: 0.2 }, 0.06);
    bulbs.forEach((b, idx) => master.call(() => b.classList.add('is-red'), undefined, 0.22 + idx * 0.27));
    master.call(() => box.classList.add('is-go'), undefined, 1.78);
    master.to(box, { opacity: 0, y: -18, duration: 0.3 }, 2.1);
  } else if (decor === 'rift') {
    const web = document.createElement('div');
    web.className = 'cs-rift-web';
    web.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M800 450 L620 260 L440 290 L160 80 M800 450 L1020 230 L1260 270 L1520 70 M800 450 L560 620 L310 580 L80 820 M800 450 L1060 640 L1320 610 L1540 840" stroke="#3be0d0" stroke-width="5.5" style="filter:drop-shadow(0 0 16px #3be0d0)"/>
        <path d="M800 450 L740 160 L860 40 M800 450 L880 710 L760 880 M800 450 L360 430 L40 480 M800 450 L1240 470 L1560 410" stroke="#ff86de" stroke-width="4" style="filter:drop-shadow(0 0 14px #ff86de)"/>
      </g></svg>`;
    host.append(web);
    master.fromTo(web, { opacity: 0, scale: 0.65 }, { opacity: 0.98, scale: 1.24, duration: 3.6, ease: 'power3.in' }, 0.15);
  } else if (decor === 'tlaOrbs') {
    const orbs = document.createElement('div');
    orbs.className = 'cs-tla-orbs';
    orbs.innerHTML = '<i style="--c:#ff7a2a;--a:0deg"></i><i style="--c:#8fd36a;--a:90deg"></i><i style="--c:#5ec8ff;--a:180deg"></i><i style="--c:#f4f8ff;--a:270deg"></i>';
    host.append(orbs);
    const items = Array.from(orbs.querySelectorAll<HTMLElement>('i'));
    master.set(orbs, { opacity: 1 }, 3.68);
    master.fromTo(orbs, { rotation: 0, scale: 1.05 }, { rotation: 540, scale: 0.14, duration: 0.85, ease: 'power3.in' }, 3.68);
    items.forEach((it) => master.to(it, { '--r': '0px', duration: 0.82, ease: 'power3.in' }, 3.68));
    master.to(orbs, { opacity: 0, duration: 0.15 }, spec.flashStartSec + 0.1);
  }
}

export function playCinemaIntro(
  spec: CinemaSceneSpec,
  reveal: () => void,
  fallback?: (reveal: () => void) => IntroHandle,
): IntroHandle {
  const root = document.createElement('div');
  root.className = 'cinema-stage';
  root.setAttribute('aria-hidden', 'true');
  root.style.setProperty('--cs-bg', spec.bg);
  root.style.setProperty('--cs-accent', spec.accent);
  root.style.setProperty('--cs-flash', spec.flash);

  const cam = document.createElement('div');
  cam.className = 'cinema-cam';
  const godrays = document.createElement('div');
  godrays.className = 'cinema-godrays';
  const vignette = document.createElement('div');
  vignette.className = 'cinema-vignette';
  const embers = buildEmbers(spec.embers ?? 18);
  const aura = document.createElement('div');
  aura.className = 'cinema-aura';
  const auraGlow = document.createElement('div');
  auraGlow.className = 'cinema-aura-glow';
  aura.append(auraGlow);
  const speed = document.createElement('div');
  speed.className = 'cinema-speed';
  const decor = document.createElement('div');
  decor.className = 'cinema-decor';
  const sakuga = document.createElement('div');
  sakuga.className = 'cinema-sakuga';
  const anamorphic = document.createElement('div');
  anamorphic.className = 'cinema-anamorphic';
  const chroma = document.createElement('div');
  chroma.className = 'cinema-chroma';
  const impact = document.createElement('div');
  impact.className = 'cinema-impact';
  impact.innerHTML = buildImpactSvg();
  const grain = document.createElement('div');
  grain.className = 'cinema-grain';
  const word = document.createElement('p');
  word.className = 'cinema-word';
  const barTop = document.createElement('div');
  barTop.className = 'cinema-bar top';
  const barBot = document.createElement('div');
  barBot.className = 'cinema-bar bot';
  const hint = document.createElement('span');
  hint.className = 'cinema-skip';
  hint.textContent = 'Click or press any key to skip';
  const flash = document.createElement('div');
  flash.className = 'cinema-flash';

  root.append(
    cam,
    godrays,
    vignette,
    embers,
    aura,
    speed,
    decor,
    sakuga,
    anamorphic,
    chroma,
    impact,
    grain,
    word,
    barTop,
    barBot,
    hint,
    flash,
  );
  document.body.append(root);

  let revealed = false;
  let ended = false;
  let tl: gsap.core.Timeline | null = null;
  let fallbackHandle: IntroHandle | null = null;
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const doReveal = (): void => {
    if (revealed) return;
    revealed = true;
    reveal();
  };

  const cleanup = (): void => {
    tl?.kill();
    tl = null;
    document.removeEventListener('keydown', skip);
  };

  const end = (): void => {
    if (ended) return;
    ended = true;
    cleanup();
    doReveal();
    root.remove();
    finish();
  };

  const skip = (): void => {
    if (fallbackHandle) {
      fallbackHandle.skip();
      return;
    }
    if (ended) return;
    cleanup();
    doReveal();
    root.classList.add('is-out');
    gsap.to(root, { opacity: 0, duration: SKIP_FADE_MS / 1000, ease: 'power2.in', onComplete: end });
  };

  const triggerFallback = (): void => {
    if (ended || fallbackHandle) return;
    cleanup();
    root.remove();
    if (fallback) {
      fallbackHandle = fallback(doReveal);
      void fallbackHandle.done.then(() => {
        if (!ended) {
          ended = true;
          doReveal();
          finish();
        }
      });
    } else {
      ended = true;
      doReveal();
      finish();
    }
  };

  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  gsap.to(root, { opacity: 1, duration: 0.22, ease: 'power2.out' });

  const cutUrls = spec.cuts.map((c) => (c.file ? introAssetUrl(c.file) : null));
  const shatterUrl = spec.shatter?.file ? introAssetUrl(spec.shatter.file) : null;

  void preloadAll([...cutUrls, shatterUrl])
    .then((loaded) => loaded.slice(0, cutUrls.length))
    .then((cutImgs) => {
      if (ended) return;

      const master = gsap.timeline({ onComplete: end });
      tl = master;

      const addShake = (atSec: number, power: number): void => {
        const steps = 6;
        for (let k = 0; k < steps; k++) {
          const decay = 1 - k / steps;
          master.to(
            cam,
            { x: (Math.random() * 2 - 1) * power * decay, y: (Math.random() * 2 - 1) * power * decay, duration: 0.034, ease: 'none' },
            atSec + k * 0.034,
          );
        }
        master.to(cam, { x: 0, y: 0, duration: 0.05, ease: 'power2.out' }, atSec + steps * 0.034);
      };

      const addImpactFrame = (atSec: number): void => {
        master.set(impact, { opacity: 0.94 }, atSec);
        master.set(impact, { opacity: 0 }, atSec + 0.075);
      };

      const addShockwave = (atSec: number): void => {
        const ring = document.createElement('div');
        ring.className = 'cinema-shock';
        aura.append(ring);
        master.fromTo(ring, { opacity: 0.96, scale: 0.22 }, { opacity: 0, scale: 5.0, duration: 0.6, ease: 'power3.out' }, atSec);
        master.fromTo(auraGlow, { opacity: 0.56 }, { opacity: 0.14, duration: 0.52, ease: 'power2.out' }, atSec);
      };

      const addAnamorphicFlare = (atSec: number): void => {
        master.fromTo(
          anamorphic,
          { opacity: 0, scaleX: 0.25, scaleY: 0.45 },
          { opacity: 0.96, scaleX: 1.18, scaleY: 1.12, duration: 0.14, ease: 'power3.out' },
          atSec,
        );
        master.to(
          anamorphic,
          { opacity: 0, scaleX: 1.55, scaleY: 0.22, duration: 0.36, ease: 'power2.in' },
          atSec + 0.14,
        );
      };

      const addChromaPunch = (atSec: number): void => {
        master.fromTo(
          chroma,
          { opacity: 0.95, scale: 1.03 },
          { opacity: 0, scale: 1.0, duration: 0.22, ease: 'power2.out' },
          atSec,
        );
      };

      // Full-bleed theatrical painted cuts with ufotable / MAPPA compositing cues
      spec.cuts.forEach((cut, i) => {
        const el = document.createElement('div');
        el.className = 'cinema-cut';
        const img = cutImgs[i] ?? null;
        let target: HTMLElement;
        if (img) {
          const node = img.parentNode ? (img.cloneNode() as HTMLImageElement) : img;
          node.alt = '';
          el.append(node);
          target = node;
        } else {
          const bg = document.createElement('div');
          bg.className = 'cinema-bg';
          bg.style.background = cut.bgGradient ?? spec.bg;
          el.append(bg);
          target = bg;
        }
        cam.append(el);

        const dur = Math.max(0.2, cut.endSec - cut.startSec);
        master.set(el, { opacity: 1 }, cut.startSec);
        master.fromTo(
          target,
          {
            scale: cut.fromScale,
            xPercent: cut.fromX ?? 0,
            yPercent: cut.fromY ?? 0,
            rotation: cut.fromRot ?? 0,
            filter: cut.filterFrom ?? 'brightness(1.24) contrast(1.14) saturate(1.18)',
          },
          {
            scale: cut.toScale,
            xPercent: cut.toX ?? 0,
            yPercent: cut.toY ?? 0,
            rotation: cut.toRot ?? 0,
            filter: cut.filterTo ?? 'brightness(1.06) contrast(1.12) saturate(1.16)',
            duration: dur,
            ease: cut.ease ?? 'power2.inOut',
          },
          cut.startSec,
        );
        if (cut.endSec < spec.totalSec - 0.2) master.set(el, { opacity: 0 }, cut.endSec);

        if (cut.speedlines) {
          master.to(speed, { opacity: 0.92, duration: 0.14 }, cut.startSec);
          master.to(speed, { opacity: 0, duration: 0.16 }, Math.max(cut.startSec + 0.14, cut.endSec - 0.1));
        }
        if (cut.shakeAt) {
          for (const rel of cut.shakeAt) addShake(cut.startSec + rel, cut.shakePower ?? 10);
        }
        if (cut.shockAt) {
          for (const rel of cut.shockAt) addShockwave(cut.startSec + rel);
        }
        if (cut.flareAt) {
          for (const rel of cut.flareAt) addAnamorphicFlare(cut.startSec + rel);
        }
        if (cut.chromaAt) {
          for (const rel of cut.chromaAt) addChromaPunch(cut.startSec + rel);
        }
        if (cut.smears) {
          for (const sm of cut.smears) scheduleSmear(sakuga, master, sm, cut.startSec + sm.at, spec.accent);
        }
        if (cut.word) {
          const txt = cut.word;
          const glow = cut.wordGlow ?? 'rgba(255, 214, 129, .95)';
          master.call(
            () => {
              word.textContent = txt;
              root.style.setProperty('--cs-word-glow', glow);
            },
            undefined,
            cut.startSec + 0.04,
          );
          master.fromTo(word, { opacity: 0, scale: 1.24, y: 12 }, { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: 'power3.out' }, cut.startSec + 0.05);
          master.to(word, { opacity: 0, scale: 0.94, y: -10, duration: 0.16, ease: 'power2.in' }, Math.max(cut.startSec + 0.3, cut.endSec - 0.16));
        }
        if (cut.impactAtEnd) addImpactFrame(Math.max(cut.startSec + 0.1, cut.endSec - 0.08));
      });

      mountDecor(spec.decor, decor, master, spec);

      // Climax reveal: Pure CSS 3D Painted Screen Shatter OR Climax Light Bloom
      if (spec.shatter) {
        const sh = spec.shatter;
        const { wrap, cracks, shards } = buildCssShatter(sh);
        root.append(wrap, cracks);

        master.call(
          () => {
            doReveal();
            root.classList.add('is-shatter', 'is-out');
          },
          undefined,
          sh.atSec,
        );
        // Hit-stop crack flash before the 3D painted shards explode outward!
        master.fromTo(cracks, { opacity: 0 }, { opacity: 1, duration: 0.09, ease: 'power2.out' }, sh.atSec);
        master.to(cracks, { opacity: 0, duration: 0.22, ease: 'power2.in' }, sh.atSec + 0.16);
        master.fromTo(flash, { opacity: 0 }, { opacity: 0.72, duration: 0.08, ease: 'power2.out' }, sh.atSec);
        master.to(flash, { opacity: 0, duration: 0.26, ease: 'power2.out' }, sh.atSec + 0.09);
        master.to(barTop, { yPercent: -100, duration: 0.36, ease: 'power2.inOut' }, sh.atSec + 0.05);
        master.to(barBot, { yPercent: 100, duration: 0.36, ease: 'power2.inOut' }, sh.atSec + 0.05);

        shards.forEach(({ el, cx, cy }) => {
          const dx = cx - 50;
          const dy = cy - 48;
          const dist = Math.hypot(dx, dy) + 1;
          const spread = 1.68 + (60 / dist) * 0.48;
          master.to(
            el,
            {
              x: `${(dx * spread * 1.18).toFixed(1)}vw`,
              y: `${(dy * spread * 1.08 + 18).toFixed(1)}vh`,
              z: Math.round(300 + (75 / dist) * 240),
              rotationX: (Math.random() * 2 - 1) * 145,
              rotationY: (Math.random() * 2 - 1) * 165,
              rotationZ: (Math.random() * 2 - 1) * 95,
              opacity: 0,
              duration: Math.max(0.68, sh.durationSec - 0.16),
              ease: 'power2.out',
            },
            sh.atSec + 0.16 + Math.min(0.1, dist * 0.0014),
          );
        });
      } else {
        master.to(flash, { opacity: 1, duration: 0.38, ease: 'power2.in' }, spec.flashStartSec);
        master.to(barTop, { yPercent: -100, duration: 0.44, ease: 'power2.inOut' }, spec.flashStartSec + 0.05);
        master.to(barBot, { yPercent: 100, duration: 0.44, ease: 'power2.inOut' }, spec.flashStartSec + 0.05);
        master.call(
          () => {
            doReveal();
            root.classList.add('is-out');
          },
          undefined,
          spec.flashStartSec + 0.34,
        );
        master.to(root, { opacity: 0, duration: FADE_OUT_SEC, ease: 'power2.inOut' }, spec.flashStartSec + 0.42);
      }
    })
    .catch(triggerFallback);

  return { done, skip };
}
