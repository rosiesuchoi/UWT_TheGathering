// A small pose rig for the set openings' characters, so a character can be drawn as
// key poses that cut on twos instead of one picture being slid around. A pose is a
// head, a neck, a hip, arms and legs (each limb three points), drawn as rounded strokes
// in a 200 x 200 box, plus cloth (a robe, a hood, a cape) as paths. lit() paints the
// silhouette and the cloth, with rim lights in any colors from any sides.
// Every character drawn with it is our own: no costumes, emblems or designs from any
// show or comic.

export type Pt = readonly [number, number];
export type Limb = readonly [Pt, Pt, Pt];

export interface Pose {
  head: Pt;
  neck: Pt;
  hip: Pt;
  arms: readonly Limb[];
  legs: readonly Limb[];
}

export interface Look {
  /** The silhouette's color. */
  sil: string;
  /** The cloth's color. */
  cloth: string;
  /** Rim lights: an offset and a color for each. */
  rims: ReadonlyArray<readonly [Pt, string]>;
}

const n = (v: number): string => (Math.round(v * 10) / 10).toString();

export const seg = (a: Pt, b: Pt, w: number): string =>
  `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke-width="${w}"/>`;
export const dot = (p: Pt, r: number): string => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${r}"/>`;
export const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** The body as strokes and dots, without colors (lit() gives them). */
export function bodyOf(p: Pose): string {
  const chest = mix(p.neck, p.hip, 0.42);
  let out = seg(p.neck, chest, 30) + seg(chest, p.hip, 22) + seg(p.neck, p.head, 11) + dot(p.head, 13);
  for (const [s, e, h] of p.arms) out += seg(s, e, 13) + seg(e, h, 11) + dot(h, 8);
  for (const [r, k, f] of p.legs) out += seg(r, k, 18) + seg(k, f, 13);
  return out;
}

/** A drawing: rim-light copies behind, then the cloth, then the body, then any extra. */
export function lit(cloth: readonly string[], body: string, look: Look, extra = ''): string {
  const paths = cloth.map((d) => `<path d="${d}" stroke-width="3"/>`).join('');
  const copy = ([[dx, dy], color]: readonly [Pt, string]): string =>
    `<g transform="translate(${dx} ${dy})" fill="${color}" stroke="${color}">${paths}${body}</g>`;
  return (
    `<g stroke-linecap="round" stroke-linejoin="round">${look.rims.map(copy).join('')}` +
    `<g fill="${look.cloth}" stroke="${look.cloth}">${paths}</g><g fill="${look.sil}" stroke="${look.sil}">${body}</g>${extra}</g>`
  );
}
