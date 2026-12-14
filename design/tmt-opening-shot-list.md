# Teenage Mutant Ninja Turtles opening: shot list (take-2 style)

The club's own concept, kept as it is (asked for, then reworked twice at its request): a
low camera looking up a brick wall; ooze falls on four small turtles hidden behind the
ledge, and only their SHADOWS are seen growing up. This pass changes only the craft, the
way the Marvel and Strixhaven openings were re-cut: the growth is drawn as key poses that
cut on twos instead of one shape being scaled, with an impact frame, shake on twos and
concentration lines at the moment of change.

Everything stays our own drawing. The grown shapes are OUR OWN mutant turtles (a domed
shell with a ridged rim and a stubby tail, a beaked head with a heavy brow, thick limbs,
an action pose and a sewer prop each: a skateboard, a pipe wrench, a plunger, a pizza
box). No masks or headbands, none of the four signature ninja weapons, no names, logos or
any show's designs, never labeled. Nothing is copied from the frame the club sent as a
reference for the viewpoint.

## Shots

About 4.35 s, then a 0.6 s fade. A press or any key skips it. Skipped entirely under
reduced motion.

| # | Time | Shot |
|---|------|------|
| 1 | 0.00-1.62 | Letterbox bars close in. A rat's-eye view, low in the bottom-right corner, up a cold blue brick wall; a pipe right in front of the camera is out of focus. A drum's shadow tips over above, and glowing ooze droplets shower down behind the ledge (seeded, the same every run). |
| 2 | 1.62-1.74 | Impact frame: the wall burns white, the shadows go black, ink concentration lines burst out from the splash. One frame, no strobe. |
| 3 | 1.74-2.10 | Green light floods up the wall. The four tiny shadows shake as the ooze soaks in; the camera shakes on twos. |
| 4 | 2.10-2.70 | The growth, one turtle after another, 0.1 s apart. Each cuts through three drawings on twos: a half-grown hunched shape (shell bigger, head forward, knees bent), a smear (the grown shape stretched up the wall with streaks), and the grown pose. Concentration lines close in; the camera shakes harder on twos. |
| 5 | 2.70-3.75 | Held: four big shadows in their action poses, the green light wavering, the camera tilting up after them. |
| 6 | 3.75-4.35 | The green light floods the screen. The theme changes under it, then the light fades (0.6 s). |

## Notes for the build

- Poses cut, never scale smoothly: each drawing is shown only while its own animation
  runs (no fill mode), and the grown pose lands with a two-step settle.
- The impact frame is a filter on the camera (grayscale, bright, high contrast) for one
  window, plus ink lines; nothing flashes more than three times a second.
- Lines come from a fixed seed (src/ui/extras/seeded.ts).
- Dev only: `__tmtIntroAt(ms)` freezes a moment, `__tmtIntroEnd()` removes it,
  `__tmtPoses()` shows every drawing side by side.
