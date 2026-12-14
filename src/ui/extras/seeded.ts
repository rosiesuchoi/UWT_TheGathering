// Shared by the set openings: a small seeded random, so a layout (stars, cracks,
// streaks, sparks) is the same on every run while no two pieces in it are alike.

/** A random number source that always gives the same sequence for the same seed. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Lines radiating from the middle of a W x H drawing: concentration lines in an
 * anime cut, or stars streaking at warp. Each line has its own angle, start and
 * weight. `cls` and a per-line `--t` (delay, ms) let the stylesheet draw them in.
 */
export function radialLines(
  rand: () => number,
  count: number,
  opts: { w: number; h: number; inner: [number, number]; weight: [number, number]; delay?: number },
): string {
  const { w, h, inner, weight, delay = 0 } = opts;
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = ((i + rand() * 0.85) / count) * Math.PI * 2;
    const r0 = inner[0] + rand() * (inner[1] - inner[0]);
    const x1 = w / 2 + Math.cos(a) * r0;
    const y1 = h / 2 + Math.sin(a) * r0;
    const x2 = w / 2 + Math.cos(a) * Math.max(w, h);
    const y2 = h / 2 + Math.sin(a) * Math.max(w, h);
    const sw = (weight[0] + rand() * (weight[1] - weight[0])).toFixed(1);
    const t = delay ? ` style="--t:${Math.round(rand() * delay)}ms"` : '';
    out += `<line x1="${Math.round(x1)}" y1="${Math.round(y1)}" x2="${Math.round(x2)}" y2="${Math.round(y2)}" stroke-width="${sw}" pathLength="1"${t}/>`;
  }
  return out;
}

/** A field of stars as SVG circles, each its own place, size and brightness. */
export function starField(rand: () => number, count: number, w: number, h: number, size: [number, number]): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const r = (size[0] + rand() * (size[1] - size[0])).toFixed(2);
    const o = (0.45 + rand() * 0.55).toFixed(2);
    const tint = rand();
    const fill = tint < 0.7 ? '#ffffff' : tint < 0.88 ? '#cfeaff' : '#ffe9b0';
    out += `<circle cx="${Math.round(rand() * w)}" cy="${Math.round(rand() * h)}" r="${r}" fill="${fill}" opacity="${o}"/>`;
  }
  return out;
}
