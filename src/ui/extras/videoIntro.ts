// Fullscreen drop-in anime <video> entrance player (zero canvas, zero Three.js).
//
// Automatically discovers any `.mp4` or `.webm` placed in `public/intros/`
// (e.g. `public/intros/tdm.mp4`, `public/intros/trk.mp4`) via Vite's
// `virtual:intro-videos` module—so adding a rendered 24fps Dokkan-style anime
// video requires zero code changes.
//
// Features:
//   - Instant click or keypress skip
//   - Smart audio playback (plays sound if triggered by a user pick and allowed,
//     automatically falling back to muted autoplay so playback never stalls)
//   - Per-set climax handoff: pure CSS 3D screen-shatter on Tarkir (`tdm`) &
//     Reality Fracture (`fra`), or set-tinted anime light bloom on all other sets
//   - Seamless fallback to the existing pure-DOM/CSS/SVG entrance if no video
//     exists yet or if video loading/playback fails
//
// Test switches:
//   ?set=tdm&intro                    plays public/intros/tdm.mp4 if present
//   ?set=tdm&intro&introMode=fallback skips video and plays CSS/GSAP fallback
//   ?set=tdm&intro&introMode=svg      plays the original hand-coded SVG intro
import gsap from 'gsap';
import discoveredVideos, { type IntroVideoFiles } from 'virtual:intro-videos';
import '../../styles/video-intro.css';

export interface IntroHandle {
  done: Promise<void>;
  skip(): void;
}

interface VideoMood {
  bg: string;
  flash: string;
  shatter?: { glow: string; shardBg: string };
}

const DEFAULT_MOOD: VideoMood = {
  bg: '#070a14',
  flash: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #eef5ff 55%, #b9d2ff 100%)',
};

const SET_MOODS: Record<string, VideoMood> = {
  tdm: {
    bg: '#080d1a',
    flash: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #c8fbff 46%, #4ce0ff 82%, transparent 100%)',
    shatter: { glow: '#8efcff', shardBg: 'linear-gradient(135deg, #275878 0%, #0d1d33 52%, #19455c 100%)' },
  },
  fra: {
    bg: '#10061c',
    flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #c8fff9 44%, #ff86de 82%, transparent 100%)',
    shatter: { glow: '#3be0d0', shardBg: 'linear-gradient(135deg, #3b1363 0%, #15072b 52%, #0e3240 100%)' },
  },
  inr: { bg: '#0c0710', flash: 'radial-gradient(circle at 50% 42%, #ffffff 0%, #fff6e0 48%, #c9a7b8 84%, #3d1228 100%)' },
  dft: { bg: '#061318', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff2c4 46%, #ff9f2e 82%, #0a3a45 100%)' },
  eoe: { bg: '#050614', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #d8faff 46%, #5fd3e6 82%, #151842 100%)' },
  ecl: { bg: '#101d18', flash: 'radial-gradient(circle at 50% 38%, #ffffff 0%, #fae6f6 48%, #c798e6 82%, #173d33 100%)' },
  sos: { bg: '#090e22', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff4d2 48%, #e2b54a 82%, #1c2a58 100%)' },
  tla: { bg: '#08121b', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff6dd 46%, #bfe9ff 82%, #164e63 100%)' },
  fin: { bg: '#071128', flash: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #e4f6ff 52%, #7cbdf0 100%)' },
  trk: { bg: '#050b1c', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #d8fbff 46%, #7fe0e6 82%, #122a52 100%)' },
  spm: { bg: '#080e24', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #eef2ff 50%, #ff7a80 84%, #14224f 100%)' },
  tmt: { bg: '#08140c', flash: 'radial-gradient(circle at 50% 55%, #ffffff 0%, #d8ffba 45%, #49d15d 82%, #173f22 100%)' },
  msh: { bg: '#1c0606', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff2c2 46%, #ffc531 82%, #5a1010 100%)' },
  hob: { bg: '#10180b', flash: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #fff4cf 48%, #e6b85c 84%, #2f4420 100%)' },
};

const LOAD_TIMEOUT_MS = 3000;
const REVEAL_LEAD_SEC = 0.45;
const FLASH_TO_REVEAL_MS = 280;
const FLASH_TO_FADE_MS = 380;
const FADE_OUT_MS = 560;
const SKIP_FADE_MS = 240;
const SAFETY_MS = 16_000;

function introAssetUrl(file: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}intros/${file}`;
}

/** Returns discovered drop-in video files for `code`, or null if none exist. */
export function getVideoIntro(code: string): { code: string; files: IntroVideoFiles } | null {
  const mode = new URLSearchParams(window.location.search).get('introMode');
  if (mode === 'fallback' || mode === 'svg') return null;
  const files = Object.hasOwn(discoveredVideos, code) ? discoveredVideos[code] : undefined;
  return files && (files.mp4 || files.webm) ? { code, files } : null;
}

/** Builds a pure CSS 3D polygonal shatter burst (zero canvas, zero Three.js). */
function runCssShatter(root: HTMLDivElement, glow: string, shardBg: string, onDone: () => void): gsap.core.Timeline {
  const wrap = document.createElement('div');
  wrap.className = 'vintro-shatter';
  const cracks = document.createElement('div');
  cracks.className = 'vintro-cracks';

  const cols = 5;
  const rows = 4;
  const grid: Array<Array<[number, number]>> = [];
  let seed = 73;
  const rnd = (min: number, max: number): number => {
    seed = (seed * 16807) % 2147483647;
    return min + ((seed - 1) / 2147483646) * (max - min);
  };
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
  const paths: string[] = [];
  const pushTri = (a: [number, number], b: [number, number], c: [number, number]): void => {
    const cx = (a[0] + b[0] + c[0]) / 3;
    const cy = (a[1] + b[1] + c[1]) / 3;
    const el = document.createElement('div');
    el.className = 'vintro-shard';
    el.style.cssText = `--ox:${cx.toFixed(1)}%;--oy:${cy.toFixed(1)}%;--vi-glow:${glow};--vi-shard-bg:${shardBg};clip-path:polygon(${a[0].toFixed(1)}% ${a[1].toFixed(1)}%, ${b[0].toFixed(1)}% ${b[1].toFixed(1)}%, ${c[0].toFixed(1)}% ${c[1].toFixed(1)}%);`;
    wrap.append(el);
    shards.push({ el, cx, cy });
    paths.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z`);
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
  cracks.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${paths.join(' ')}" fill="none" stroke="${glow}" stroke-width=".45" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 6px ${glow})"/></svg>`;
  root.append(wrap, cracks);

  const tl = gsap.timeline({ onComplete: onDone });
  tl.fromTo(cracks, { opacity: 0 }, { opacity: 1, duration: 0.09 }, 0);
  tl.to(cracks, { opacity: 0, duration: 0.22 }, 0.16);
  shards.forEach(({ el, cx, cy }) => {
    const dx = cx - 50;
    const dy = cy - 48;
    const dist = Math.hypot(dx, dy) + 1;
    const spread = 1.6 + (60 / dist) * 0.45;
    tl.to(
      el,
      {
        x: `${(dx * spread * 1.15).toFixed(1)}vw`,
        y: `${(dy * spread * 1.05 + 18).toFixed(1)}vh`,
        z: Math.round(280 + (70 / dist) * 220),
        rotationX: (Math.random() * 2 - 1) * 140,
        rotationY: (Math.random() * 2 - 1) * 160,
        rotationZ: (Math.random() * 2 - 1) * 95,
        opacity: 0,
        duration: 0.95,
        ease: 'power2.out',
      },
      0.16 + Math.min(0.09, dist * 0.0014),
    );
  });
  return tl;
}

export function playVideoIntro(
  entry: { code: string; files: IntroVideoFiles },
  reveal: () => void,
  fallback?: (reveal: () => void) => IntroHandle,
): IntroHandle {
  const mood = SET_MOODS[entry.code] ?? DEFAULT_MOOD;

  const root = document.createElement('div');
  root.className = 'vintro';
  root.setAttribute('aria-hidden', 'true');
  root.style.setProperty('--vi-bg', mood.bg);
  root.style.setProperty('--vi-flash', mood.flash);

  const video = document.createElement('video');
  video.className = 'vintro-vid';
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('playsinline', '');

  if (entry.files.webm) {
    const webm = document.createElement('source');
    webm.src = introAssetUrl(entry.files.webm);
    webm.type = 'video/webm';
    video.append(webm);
  }
  let lastSource: HTMLSourceElement | null = null;
  if (entry.files.mp4) {
    const mp4 = document.createElement('source');
    mp4.src = introAssetUrl(entry.files.mp4);
    mp4.type = 'video/mp4';
    video.append(mp4);
    lastSource = mp4;
  } else {
    lastSource = video.querySelector('source');
  }

  const vignette = document.createElement('div');
  vignette.className = 'vintro-vignette';
  const barTop = document.createElement('div');
  barTop.className = 'vintro-bar top';
  const barBot = document.createElement('div');
  barBot.className = 'vintro-bar bot';
  const hint = document.createElement('span');
  hint.className = 'vintro-skip';
  hint.textContent = 'Click or press any key to skip';
  const flash = document.createElement('div');
  flash.className = 'vintro-flash';

  root.append(video, vignette, barTop, barBot, hint, flash);
  document.body.append(root);

  const timers: number[] = [];
  let revealed = false;
  let climaxing = false;
  let started = false;
  let ended = false;
  let shatterTl: gsap.core.Timeline | null = null;
  let fallbackHandle: IntroHandle | null = null;
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const clearTimers = (): void => {
    timers.forEach((t) => window.clearTimeout(t));
    timers.length = 0;
  };

  const releaseVideo = (): void => {
    video.pause();
    while (video.firstChild) video.firstChild.remove();
    video.removeAttribute('src');
    video.load();
  };

  const doReveal = (): void => {
    if (revealed) return;
    revealed = true;
    reveal();
  };

  const end = (): void => {
    if (ended) return;
    ended = true;
    clearTimers();
    shatterTl?.kill();
    shatterTl = null;
    document.removeEventListener('keydown', skip);
    doReveal();
    releaseVideo();
    root.remove();
    finish();
  };

  const triggerClimax = (): void => {
    if (ended || climaxing) return;
    climaxing = true;
    if (mood.shatter) {
      doReveal();
      root.classList.add('is-shatter');
      shatterTl = runCssShatter(root, mood.shatter.glow, mood.shatter.shardBg, end);
      return;
    }
    root.classList.add('is-flash');
    timers.push(
      window.setTimeout(doReveal, FLASH_TO_REVEAL_MS),
      window.setTimeout(() => {
        root.classList.add('is-out');
        timers.push(window.setTimeout(end, FADE_OUT_MS));
      }, FLASH_TO_FADE_MS),
    );
  };

  const triggerFallback = (): void => {
    if (ended || started || fallbackHandle) return;
    clearTimers();
    document.removeEventListener('keydown', skip);
    releaseVideo();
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

  const skip = (): void => {
    if (fallbackHandle) {
      fallbackHandle.skip();
      return;
    }
    if (ended) return;
    clearTimers();
    shatterTl?.kill();
    shatterTl = null;
    doReveal();
    root.classList.add('is-out', 'is-skip');
    timers.push(window.setTimeout(end, SKIP_FADE_MS));
  };

  const loadTimer = window.setTimeout(triggerFallback, LOAD_TIMEOUT_MS);
  timers.push(loadTimer);

  const markPlaying = (): void => {
    if (ended || started) return;
    started = true;
    window.clearTimeout(loadTimer);
    root.classList.add('is-playing');
  };

  const startPlayback = (): void => {
    if (ended || started) return;
    // Try playing with audio first (works on dropdown user click); seamlessly fall back to muted autoplay.
    video.muted = false;
    void video
      .play()
      .then(markPlaying)
      .catch(() => {
        if (ended || started) return;
        video.muted = true;
        video.setAttribute('muted', '');
        void video.play().then(markPlaying).catch(triggerFallback);
      });
  };

  video.addEventListener('playing', markPlaying, { once: true });
  video.addEventListener('loadeddata', startPlayback, { once: true });
  video.addEventListener('timeupdate', () => {
    if (ended || climaxing) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      if (video.currentTime >= Math.max(0.4, video.duration - REVEAL_LEAD_SEC)) {
        triggerClimax();
      }
    }
  });
  video.addEventListener('ended', triggerClimax, { once: true });
  video.addEventListener('error', triggerFallback, { once: true });
  lastSource?.addEventListener('error', triggerFallback, { once: true });

  root.addEventListener('pointerdown', skip);
  document.addEventListener('keydown', skip);
  timers.push(window.setTimeout(skip, SAFETY_MS));

  startPlayback();
  return { done, skip };
}
