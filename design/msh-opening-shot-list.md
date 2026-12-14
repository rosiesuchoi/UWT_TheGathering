# Marvel Super Heroes opening: shot list (anime pass, take 2)

Fourth of the set openings re-cut the way high-end TV anime is cut (after Reality
Fracture, Star Trek and The Hobbit). Only the techniques are borrowed: held frames,
drawn key poses swapped on twos, a smear drawing, a camera that follows the action,
layered depth, rim light, a foreshortened punch at the camera, an impact frame, shake
on twos, a panel cut and a whiteout.

Everything stays generic comic-book language and our own drawings, as the club's
rules for this set require: our nameless caped figure (a plain silhouette with no
emblem, mask or costume details), a city, a plain starburst, our own cover. No Marvel
names, logos, symbols, costumes, fonts or art, and no named heroes. The caption and
the cover's title, nights and city come from club.json as text.

## Why take 2

The first take was reviewed as a studio director would and scored about a 6 as a web
intro and a 4 as anime: the hero was one stiff drawing slid across the screen, drawn
like a stick figure; the "smears" were blurred copies; the biggest moment was a sound
word, not an action; the city was flat; and the cover was a still with a zoom.

Take 2 answers each of those:
- The hero is drawn as key poses (rounded limbs, a torso, a flowing cape) and the
  drawings change on twos. He is never one picture being moved.
- The smear is its own drawing: the body stretched along the motion, the arm drawn
  three times in one frame, a tapered trail.
- The climax is a punch straight at the camera, the fist growing to fill the screen.
  The impact frame and the "WHAM!" are its result.
- The city has layers that move at different speeds, haze, a rooftop under the hero,
  a water tower and an antenna light.
- The cover is the hero's landing pose; its words slam in one by one.
- Rim light: every pose is lit in gold from the moon's side.

## Shots

About 5.1 s, then a 0.6 s fade. A press or any key skips it. Skipped entirely under
reduced motion.

| # | Time | Shot |
|---|------|------|
| 1 | 0.00-1.15 | Wide, night. Letterbox bars close in. Layers (sky and moon, far towers in haze, near towers with lit windows, the rooftop, a drifting cloud) pan at different speeds. Our hero crouches on the roof's edge, rim-lit; the cape flutters between two drawings on twos. A yellow caption steps in. |
| 1a | 0.78 | Anticipation: a deeper crouch, arms swung back (held 0.17 s). |
| 1b | 0.95 | Launch drawing, body stretched up and forward (one twos frame). |
| 1c | 1.03 | Smear drawing, as he shoots out of frame up-right. A puff of roof dust; speed lines. |
| 2 | 1.15-1.95 | Cut, looking up. A huge moon; clouds slide down past the camera, so we read him rising. He rises into frame against the moon, slows to the top of his jump and hangs there (held), backlit, cape billowing on twos, fist cocked. |
| 3 | 1.95-2.50 | Cut. A red comic burst behind, concentration lines closing. The punch at the camera: a foreshortened drawing, the fist growing in steps until it fills the screen. |
| 4 | 2.50-2.63 | Impact frame: black, the fist and a burst of lines in gold. One frame, no strobe. |
| 5 | 2.63-3.25 | "WHAM!" slams in on steps; two shockwave rings and seeded debris fly out; the camera shakes on twos. |
| 6 | 3.25-3.65 | Diagonal panel cut onto our cover. The art is the hero's landing pose (one knee down, a fist on the ground, the cape spread). The badge, title, tagline and nights slam in one after another. |
| 7 | 3.25-4.60 | The cover pushes in, catches a gold rim light and racks out of focus. |
| 8 | 4.45-5.15 | Gold-white whiteout. The theme changes under it, then the light fades (0.6 s). |

## Notes for the build

- Each pose is its own group in one SVG; each shows only while its own animation runs
  (no fill mode), so a pose swap is a clean cut, never a cross-fade.
- The stars, windows, debris and lines come from fixed seeds, so every run is the
  same. The eggs' bursts stay random.
- Nothing flashes more than three times a second: one impact frame and the whiteout.
- Dev only: `__mshIntroAt(ms)` freezes a moment, `__mshIntroEnd()` removes it,
  `__mshPoses()` shows every key pose side by side.
