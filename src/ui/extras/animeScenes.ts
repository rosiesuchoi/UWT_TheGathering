// Declarative anime entrance storyboards for Favorite Set themes.
//
// Each enabled set pairs original painted theatrical anime key-art plates
// (`public/intros/*.webp`) with GSAP 2.5D camera choreography, a real-time
// Three.js 3D VFX layer (`anime3d.ts`), Canvas 2D sakuga VFX (`animeFx.ts`),
// stark 2-frame anime impact frames, and either a climax light bloom or a true
// UV-mapped 3D screen-shatter reveal that exposes the themed site underneath.
//
// Test switches:
//   ?set=tdm&intro               plays the hybrid 3D anime entrance
//   ?set=tdm&intro&introMode=svg forces the legacy SVG/CSS intro for comparison
import type { ThreeMode } from './anime3d';
import type { FxMode } from './animeFx';

export interface CameraMove {
  fromScale: number;
  toScale: number;
  fromX?: number;
  toX?: number;
  fromY?: number;
  toY?: number;
  fromRot?: number;
  toRot?: number;
  ease?: string;
  /** Relative seconds inside the cut to fire an impact camera shake. */
  shakeAt?: number[];
  shakePower?: number;
}

export interface AnimeCut {
  /** Image filename inside `public/intros/` (e.g. "tdm-ugin-rise.webp"). */
  file: string;
  /** Absolute timeline start & end in seconds. */
  startSec: number;
  endSec: number;
  fxMode: FxMode;
  fxIntensity?: number;
  /** Optional Three.js 3D volumetric effect active during this cut. */
  threeMode?: ThreeMode;
  threeSubMode?: string;
  threeIntensity?: number;
  speedlines?: boolean;
  focal?: [number, number];
  /** Relative times (seconds into this cut) when lightning bolts strike. */
  boltsAt?: number[];
  /** Optional plain-text chapter/element callout (e.g. "Fire", "Earth"). */
  word?: string;
  wordGlow?: string;
  /** Flash a stark 2-frame anime impact silhouette right at the end of this cut. */
  impactAtEnd?: boolean;
  camera: CameraMove;
}

export interface AnimeFinale {
  startSec: number;
  endSec: number;
  fxMode: FxMode;
  threeMode?: ThreeMode;
  threeSubMode?: string;
  speedlines?: boolean;
  bg?: string;
}

export interface ShatterReveal {
  /** Timeline second when the screen cracks and shatters into 3D shards. */
  atSec: number;
  /** Index into `cuts` whose artwork is UV-mapped onto the 3D glass shards. */
  cutIndex: number;
  /** Glowing fracture edge color in 0xRRGGBB hex. */
  edgeColor: number;
  /** Duration of crack hit-stop + 3D shard explosion (seconds). */
  durationSec: number;
}

export interface AnimeSceneSpec {
  code: string;
  enabled: boolean;
  bg: string;
  flash: string;
  /** Total timeline length (seconds). */
  totalSec: number;
  /** When the climax bloom begins swelling (used when `shatterReveal` is absent). */
  flashStartSec: number;
  cuts: AnimeCut[];
  finale?: AnimeFinale;
  /** Optional true 3D screen-shatter transition that cracks open into the live site. */
  shatterReveal?: ShatterReveal;
}

export const ANIME_SCENES: Record<string, AnimeSceneSpec> = {
  /**
   * Tarkir: Dragonstorm — Ugin, the Spirit Dragon (5.75s):
   * Cut 1 (0.0–1.55s): Wind-swept twilight steppe under the gathering storm vortex.
   * Cut 2 (1.55–3.25s): Ugin unfurls spectral wings surrounded by 3D planeswalker astral
   *                     rings and orbiting 3D colorless spirit-fire crystal shards.
   * Cut 3 (3.25–4.45s): Ugin unleashes a blinding torrent of planeswalker ghostfire straight
   *                     at the camera with speed-ramped lunge, radial speed lines & 3D rings.
   * Climax (4.45–5.75s): Glowing turquoise-white cracks sear across the screen and shatter
   *                      the frame into ~70 real 3D shards flying past the camera, exposing
   *                      the live Tarkir-themed website underneath!
   */
  tdm: {
    code: 'tdm',
    enabled: true,
    bg: '#080d1a',
    flash: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #c8fbff 42%, #4ce0ff 78%, rgba(12, 30, 56, 0) 100%)',
    totalSec: 5.75,
    flashStartSec: 4.35,
    cuts: [
      {
        file: 'tdm-steppe.webp',
        startSec: 0,
        endSec: 1.55,
        fxMode: 'storm',
        fxIntensity: 0.9,
        threeMode: 'ugin',
        threeIntensity: 0.45,
        focal: [0.64, 0.24],
        boltsAt: [0.68, 1.24],
        impactAtEnd: true,
        camera: {
          fromScale: 1.04,
          toScale: 1.18,
          fromX: 0,
          toX: -2.2,
          fromY: 2,
          toY: -2.4,
          fromRot: -0.35,
          toRot: 0.45,
          ease: 'power2.in',
          shakeAt: [0.7, 1.26],
          shakePower: 8,
        },
      },
      {
        file: 'tdm-ugin-rise.webp',
        startSec: 1.55,
        endSec: 3.25,
        fxMode: 'storm',
        fxIntensity: 0.85,
        threeMode: 'ugin',
        threeIntensity: 1.1,
        focal: [0.5, 0.4],
        boltsAt: [0.15, 1.3],
        impactAtEnd: true,
        camera: {
          fromScale: 1.03,
          toScale: 1.16,
          fromY: 1.8,
          toY: -1.6,
          fromRot: 0.5,
          toRot: -0.5,
          ease: 'power2.out',
          shakeAt: [0.05],
          shakePower: 9,
        },
      },
      {
        file: 'tdm-ugin-blast.webp',
        startSec: 3.25,
        endSec: 4.45,
        fxMode: 'storm',
        fxIntensity: 1.4,
        threeMode: 'ugin',
        threeIntensity: 1.65,
        speedlines: true,
        focal: [0.5, 0.52],
        boltsAt: [0.08, 0.58, 0.96],
        impactAtEnd: true,
        camera: {
          fromScale: 1.02,
          toScale: 1.24,
          fromY: 0.8,
          toY: -0.8,
          fromRot: -0.9,
          toRot: 1.1,
          ease: 'power3.in',
          shakeAt: [0.06, 0.6, 0.98],
          shakePower: 16,
        },
      },
    ],
    shatterReveal: {
      atSec: 4.45,
      cutIndex: 2,
      edgeColor: 0x8efcff,
      durationSec: 1.3,
    },
  },

  /**
   * Avatar: The Last Airbender (4.9s, pure natural elements per CLAUDE.md):
   * Four rapid elemental sakuga cuts — Fire, Earth (with 3D tumbling basalt shards),
   * Water, Air — punctuated by crisp impact frames, then a 3D + 2D convergence finale
   * where four glowing 3D elemental orbs & torus rings spiral into a warm white-gold bloom.
   */
  tla: {
    code: 'tla',
    enabled: true,
    bg: '#08121b',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff6dd 44%, #bfe9ff 82%, #164e63 100%)',
    totalSec: 4.9,
    flashStartSec: 4.35,
    cuts: [
      {
        file: 'tla-fire.webp',
        startSec: 0,
        endSec: 0.92,
        fxMode: 'fire',
        fxIntensity: 1.2,
        word: 'Fire',
        wordGlow: 'rgba(255, 122, 42, .9)',
        impactAtEnd: true,
        camera: {
          fromScale: 1.08,
          toScale: 1.26,
          fromY: 3.5,
          toY: -3.5,
          ease: 'power2.out',
          shakeAt: [0.08],
          shakePower: 8,
        },
      },
      {
        file: 'tla-earth.webp',
        startSec: 0.92,
        endSec: 1.84,
        fxMode: 'earth',
        fxIntensity: 1.2,
        threeMode: 'elements',
        threeSubMode: 'earth',
        threeIntensity: 1.25,
        word: 'Earth',
        wordGlow: 'rgba(143, 211, 106, .88)',
        impactAtEnd: true,
        camera: {
          fromScale: 1.12,
          toScale: 1.28,
          fromY: 4,
          toY: -2,
          ease: 'power3.out',
          shakeAt: [0.04, 0.34],
          shakePower: 14,
        },
      },
      {
        file: 'tla-water.webp',
        startSec: 1.84,
        endSec: 2.76,
        fxMode: 'water',
        fxIntensity: 1.15,
        word: 'Water',
        wordGlow: 'rgba(94, 200, 255, .92)',
        impactAtEnd: true,
        camera: {
          fromScale: 1.08,
          toScale: 1.22,
          fromX: -3.2,
          toX: 3.2,
          fromRot: -0.8,
          toRot: 0.8,
          ease: 'power2.inOut',
        },
      },
      {
        file: 'tla-air.webp',
        startSec: 2.76,
        endSec: 3.68,
        fxMode: 'air',
        fxIntensity: 1.25,
        speedlines: true,
        focal: [0.5, 0.48],
        word: 'Air',
        wordGlow: 'rgba(235, 248, 255, .95)',
        impactAtEnd: true,
        camera: {
          fromScale: 1.06,
          toScale: 1.28,
          fromRot: -1.6,
          toRot: 2.2,
          ease: 'power2.in',
        },
      },
    ],
    finale: {
      startSec: 3.68,
      endSec: 4.8,
      fxMode: 'converge',
      threeMode: 'elements',
      threeSubMode: 'converge',
      speedlines: true,
      bg: '#07111c',
    },
  },
};

/** Returns the active hybrid anime scene for a set, or null to use its legacy SVG/CSS intro. */
export function getAnimeScene(code: string): AnimeSceneSpec | null {
  const mode = new URLSearchParams(window.location.search).get('introMode');
  if (mode === 'svg') return null;
  const spec = Object.hasOwn(ANIME_SCENES, code) ? ANIME_SCENES[code] : undefined;
  return spec?.enabled ? spec : null;
}
