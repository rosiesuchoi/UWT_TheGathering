// How often a theme's Easter eggs play. One place, so every set keeps the same beat.

/** An egg plays this long after the last one started (and after the theme loads). */
export const EGG_EVERY_MS = 20_000;

/** If an egg is due but the moment is wrong (hidden tab, shuffle playing, officer editing), look again soon. */
export const EGG_RETRY_MS = 2_000;
