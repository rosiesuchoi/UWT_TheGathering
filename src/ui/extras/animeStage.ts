// Shared GSAP + Three.js 3D + Canvas 2D director for Favorite Set anime entrances.
//
// Preloads the set's painted anime key-art plates (`public/intros/*.webp`), then
// runs a 60fps GSAP timeline + Three.js 3D volumetric rig + Canvas 2D sakuga VFX
// loop with impact frames, camera shakes, widescreen letterbox bars, and either a
// set-tinted climax bloom or a UV-mapped 3D screen-shatter reveal into the live site.
import gsap from 'gsap';
import '../../styles/anime-intro.css';
import { Anime3DStage, type ThreeState } from './anime3d';
import { AnimeFxEngine, type FxState } from './animeFx';
import type { AnimeSceneSpec } from './animeScenes';

export interface IntroHandle {
  done: Promise<void>;
  skip(): void;
}

const PRELOAD_TIMEOUT_MS = 3500;
const FADE_OUT_SEC = 0.56;
const SKIP_FADE_MS = 240;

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

function preloadAll(files: string[]): Promise<HTMLImageElement[]> {
  const unique = Array.from(new Set(files));
  const map = new Map<string, Promise<HTMLImageElement>>();
  for (const f of unique) map.set(f, preloadImage(introAssetUrl(f)));
  const all = Promise.all(files.map((f) => map.get(f)!));
  const timer = new Promise<never>((_, reject) => window.setTimeout(() => reject(new Error('Preload timeout')), PRELOAD_TIMEOUT_MS));
  return Promise.race([all, timer]);
}

/**
 * Plays a hybrid 3D + 2D anime entrance for `spec`, calling `reveal()` once
 * under the climax bloom or right as the 3D screen shatter fractures open.
 */
export function playAnimeScene(
  spec: AnimeSceneSpec,
  reveal: () => void,
  fallback?: (reveal: () => void) => IntroHandle,
): IntroHandle {
  const root = document.createElement('div');
  root.className = 'anime-stage';
  root.setAttribute('aria-hidden', 'true');
  root.style.setProperty('--as-bg', spec.bg);
  root.style.setProperty('--as-flash', spec.flash);

  const cam = document.createElement('div');
  cam.className = 'anime-cam';

  const vignette = document.createElement('div');
  vignette.className = 'anime-vignette';

  const grain = document.createElement('div');
  grain.className = 'anime-grain';

  const canvas3d = document.createElement('canvas');
  canvas3d.className = 'anime-3d';

  const canvas = document.createElement('canvas');
  canvas.className = 'anime-fx';

  const impact = document.createElement('div');
  impact.className = 'anime-impact';

  const word = document.createElement('p');
  word.className = 'anime-word';

  const barTop = document.createElement('div');
  barTop.className = 'anime-bar top';
  const barBot = document.createElement('div');
  barBot.className = 'anime-bar bot';

  const hint = document.createElement('span');
  hint.className = 'anime-skip';
  hint.textContent = 'Click or press any key to skip';

  const flash = document.createElement('div');
  flash.className = 'anime-flash';

  root.append(cam, vignette, grain, canvas3d, canvas, impact, word, barTop, barBot, hint, flash);
  document.body.append(root);

  let revealed = false;
  let ended = false;
  let rafId = 0;
  let tl: gsap.core.Timeline | null = null;
  let three: Anime3DStage | null = null;
  let fallbackHandle: IntroHandle | null = null;
  const timers: number[] = [];
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const doReveal = (): void => {
    if (revealed) return;
    revealed = true;
    reveal();
  };

  let onResize: (() => void) | null = null;

  const cleanup = (): void => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    tl?.kill();
    tl = null;
    three?.dispose();
    three = null;
    timers.forEach((t) => window.clearTimeout(t));
    timers.length = 0;
    document.removeEventListener('keydown', skip);
    if (onResize) window.removeEventListener('resize', onResize);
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

  // Fade the dark cinema backdrop in immediately while preloading plates.
  gsap.to(root, { opacity: 1, duration: 0.24, ease: 'power2.out' });

  void preloadAll(spec.cuts.map((c) => c.file))
    .then((images) => {
      if (ended) return;

      const cutEls = spec.cuts.map((cut, i) => {
        const el = document.createElement('div');
        el.className = 'anime-cut';
        const img = images[i]!;
        img.alt = '';
        el.append(img);
        cam.append(el);
        return { el, img, cut };
      });

      const fx = new AnimeFxEngine(canvas);
      try {
        three = new Anime3DStage(canvas3d);
      } catch {
        three = null; // Graceful degradation if WebGL is unavailable
      }

      onResize = () => {
        fx.resize();
        three?.resize();
      };
      window.addEventListener('resize', onResize, { passive: true });

      const boltState = { pulse: 0 };
      const master = gsap.timeline({
        onComplete: end,
      });
      tl = master;

      const addShake = (atSec: number, power: number): void => {
        const steps = 6;
        for (let k = 0; k < steps; k++) {
          const decay = 1 - k / steps;
          const dx = (Math.random() * 2 - 1) * power * decay;
          const dy = (Math.random() * 2 - 1) * power * decay;
          master.to(cam, { x: dx, y: dy, duration: 0.036, ease: 'none' }, atSec + k * 0.036);
        }
        master.to(cam, { x: 0, y: 0, duration: 0.05, ease: 'power2.out' }, atSec + steps * 0.036);
      };

      const addImpactFrame = (atSec: number): void => {
        master.set(impact, { opacity: 0.92 }, atSec);
        master.set(impact, { opacity: 0 }, atSec + 0.075);
      };

      for (const { el, img, cut } of cutEls) {
        const dur = Math.max(0.2, cut.endSec - cut.startSec);
        const c = cut.camera;

        master.set(el, { opacity: 1 }, cut.startSec);
        master.fromTo(
          img,
          {
            scale: c.fromScale,
            xPercent: c.fromX ?? 0,
            yPercent: c.fromY ?? 0,
            rotation: c.fromRot ?? 0,
            filter: 'brightness(1.32) contrast(1.12) saturate(1.16)',
          },
          {
            scale: c.toScale,
            xPercent: c.toX ?? 0,
            yPercent: c.toY ?? 0,
            rotation: c.toRot ?? 0,
            filter: 'brightness(1.04) contrast(1.08) saturate(1.12)',
            duration: dur,
            ease: c.ease ?? 'power2.inOut',
          },
          cut.startSec,
        );

        if (cut.endSec < spec.totalSec - 0.15) {
          master.set(el, { opacity: 0 }, cut.endSec);
        }

        if (c.shakeAt) {
          for (const rel of c.shakeAt) {
            addShake(cut.startSec + rel, c.shakePower ?? 10);
          }
        }

        if (cut.boltsAt) {
          for (const rel of cut.boltsAt) {
            const t = cut.startSec + rel;
            master.set(boltState, { pulse: 1 }, t);
            master.to(boltState, { pulse: 0, duration: 0.28, ease: 'power2.out' }, t + 0.04);
            master.fromTo(
              img,
              { filter: 'brightness(1.48) contrast(1.22)' },
              { filter: 'brightness(1.04) contrast(1.08)', duration: 0.24, ease: 'power2.out', overwrite: 'auto' },
              t,
            );
          }
        }

        if (cut.word) {
          const wordText = cut.word;
          const glow = cut.wordGlow ?? 'rgba(255, 214, 129, .85)';
          master.call(
            () => {
              word.textContent = wordText;
              root.style.setProperty('--as-word-glow', glow);
            },
            undefined,
            cut.startSec + 0.04,
          );
          master.fromTo(
            word,
            { opacity: 0, scale: 1.24, y: 12 },
            { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: 'power3.out' },
            cut.startSec + 0.05,
          );
          master.to(word, { opacity: 0, scale: 0.94, y: -10, duration: 0.16, ease: 'power2.in' }, Math.max(cut.startSec + 0.3, cut.endSec - 0.16));
        }

        if (cut.impactAtEnd) {
          addImpactFrame(Math.max(cut.startSec + 0.1, cut.endSec - 0.08));
        }
      }

      // Climax transition: either true 3D screen shatter OR radiant bloom handoff
      const shatter = spec.shatterReveal;
      if (shatter && three) {
        const targetCut = cutEls[shatter.cutIndex] ?? cutEls[cutEls.length - 1]!;
        const threeRef = three;
        master.call(
          () => {
            // Paint the themed website right behind the transparent WebGL stage,
            // hide the 2D plate, and shatter the climax frame into 70 real 3D shards!
            doReveal();
            root.classList.add('is-shatter', 'is-out');
            threeRef.triggerShatter(targetCut.img, targetCut.cut.camera.toScale, shatter.edgeColor);
          },
          undefined,
          shatter.atSec,
        );
        // Brief luminous fracture flash + letterbox bars opening as glass explodes
        master.fromTo(flash, { opacity: 0 }, { opacity: 0.72, duration: 0.1, ease: 'power2.out' }, shatter.atSec);
        master.to(flash, { opacity: 0, duration: 0.28, ease: 'power2.out' }, shatter.atSec + 0.12);
        master.to(barTop, { yPercent: -100, duration: 0.38, ease: 'power2.inOut' }, shatter.atSec + 0.04);
        master.to(barBot, { yPercent: 100, duration: 0.38, ease: 'power2.inOut' }, shatter.atSec + 0.04);
        // Hold timeline open until the 3D shards finish flying off-screen & fading
        master.to(root, { opacity: 0, duration: 0.22, ease: 'power1.in' }, shatter.atSec + Math.max(0.6, shatter.durationSec - 0.22));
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

      // 60fps render loop synced directly to the GSAP timeline playhead
      let lastNow = performance.now();
      const fxState: FxState = {
        mode: 'none',
        localTime: 0,
        progress: 0,
        intensity: 1,
        speedlines: false,
        focalX: 0.5,
        focalY: 0.5,
        boltPulse: 0,
      };
      const threeState: ThreeState = {
        mode: 'none',
        subMode: undefined,
        localTime: 0,
        progress: 0,
        intensity: 1,
      };

      const tick = (now: number): void => {
        if (ended) return;
        const dt = (now - lastNow) / 1000;
        lastNow = now;
        const t = master.time();

        let matched = false;
        if (shatter && t >= shatter.atSec) {
          fxState.mode = 'none';
          fxState.speedlines = false;
          fxState.boltPulse = 0;
          threeState.mode = 'none';
          matched = true;
        } else if (spec.finale && t >= spec.finale.startSec && t <= spec.finale.endSec + 0.4) {
          const dur = Math.max(0.1, spec.finale.endSec - spec.finale.startSec);
          const local = t - spec.finale.startSec;
          const prog = Math.min(1, Math.max(0, local / dur));
          fxState.mode = spec.finale.fxMode;
          fxState.localTime = local;
          fxState.progress = prog;
          fxState.intensity = 1.25;
          fxState.speedlines = Boolean(spec.finale.speedlines);
          fxState.focalX = 0.5;
          fxState.focalY = 0.5;
          fxState.boltPulse = 0;

          threeState.mode = spec.finale.threeMode ?? 'none';
          threeState.subMode = spec.finale.threeSubMode;
          threeState.localTime = local;
          threeState.progress = prog;
          threeState.intensity = 1.25;
          matched = true;
        } else {
          for (const cut of spec.cuts) {
            if (t >= cut.startSec && t < cut.endSec) {
              const dur = Math.max(0.1, cut.endSec - cut.startSec);
              const local = t - cut.startSec;
              const prog = Math.min(1, Math.max(0, local / dur));
              fxState.mode = cut.fxMode;
              fxState.localTime = local;
              fxState.progress = prog;
              fxState.intensity = cut.fxIntensity ?? 1;
              fxState.speedlines = Boolean(cut.speedlines);
              fxState.focalX = cut.focal?.[0] ?? 0.5;
              fxState.focalY = cut.focal?.[1] ?? 0.5;
              fxState.boltPulse = boltState.pulse;

              threeState.mode = cut.threeMode ?? 'none';
              threeState.subMode = cut.threeSubMode;
              threeState.localTime = local;
              threeState.progress = prog;
              threeState.intensity = cut.threeIntensity ?? 1;
              matched = true;
              break;
            }
          }
        }

        if (!matched) {
          fxState.mode = 'none';
          fxState.speedlines = false;
          fxState.boltPulse = 0;
          threeState.mode = 'none';
        }

        fx.render(dt, fxState);
        three?.render(dt, threeState);
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    })
    .catch(triggerFallback);

  return { done, skip };
}
