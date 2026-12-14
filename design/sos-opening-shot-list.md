# Secrets of Strixhaven opening: shot list (anime pass, take 2)

Fifth of the set openings re-cut the way high-end TV anime is cut, built the "take 2"
way from the start (after the Marvel Super Heroes review): a character drawn as key
poses that cut on twos, layered scenes, rim light, a smear drawing, an impact frame,
shake on twos, a push with rack focus, and a climax that is an action.

Secrets of Strixhaven is a Magic-only set about a school of magic. Its theme stays
generic school imagery and our own drawings. No set symbol, card art, logo, typeface or
college crest, and the colleges are not named.

## The story, and why it changed

The old opening was an owl delivering a welcome letter to a new student. That image sits
close to a very famous school-of-magic story, so take 2 tells our own: a student, up late
in a tower study, writes a spell in a notebook with a quill, and it comes alive off the
page. The student is our own drawing: a plain hooded robe in club purple, no crest,
scarf, house colors, glasses or scar, and a quill instead of a wand. The owl is only a
cameo, gliding past the window. The spell circle is our own geometry (circles, a
five-point figure for the five colors, and random strokes that are not any real script).

## Shots

About 5.1 s, then a 0.6 s fade. A press or any key skips it. Skipped entirely under
reduced motion.

| # | Time | Shot |
|---|------|------|
| 1 | 0.00-1.05 | Wide, night. Letterbox bars close in. A tower study: an arched window with stars, the moon and our castle skyline, shelves of books on both sides, a desk with a candle (its flame swaps on twos). Our student sits writing, a silhouette against the window, rim-lit gold by the candle and blue by the moon; the writing hand swaps on twos. An owl glides past outside. A slow push in. |
| 2 | 1.05-1.75 | Insert, from above: the notebook page (ruled lines, a red margin). The spell circle inks itself in, line by line, then glows gold. |
| 3 | 1.75-2.25 | Medium, the window huge behind. The student springs up, quill raised high (held), then a smear drawing as the arm sweeps down, then the strike pose, quill pointed at the camera. Concentration lines close in. |
| 4 | 2.25-2.38 | Impact frame, inverted: cream paper, the student and a burst of lines in ink. One frame, no strobe. |
| 5 | 2.38-3.35 | The spell erupts: the glowing circle rushes at the camera turning in steps, books burst off the shelves and flap away like birds, loose pages swirl, five sparks in the five color pairs spiral out; shake on twos. |
| 6 | 3.35-4.50 | A notebook page rises into frame and inks itself: "Welcome, new student.", the club's name and nights (from club.json, as text). A push in, a gold rim light, a rack focus. |
| 7 | 4.40-5.10 | Warm whiteout. The theme changes under it, then the light fades (0.6 s). |

## Notes for the build

- The student's poses use a shared pose rig (src/ui/extras/rig.ts): rounded limbs, a
  torso, cloth paths for the robe and hood, rim lights in any colors.
- Each pose and shot is shown only while its own animation runs (no fill mode), so they
  cut, never cross-fade.
- Book spines, stars, strokes, pages and lines come from fixed seeds, so every run is
  the same.
- Nothing flashes more than three times a second: one impact frame and the whiteout.
- Dev only: `__sosIntroAt(ms)` freezes a moment, `__sosIntroEnd()` removes it,
  `__sosPoses()` shows every key pose side by side.
