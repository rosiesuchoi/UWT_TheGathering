# Marvel Super Heroes opening: shot list (anime pass)

Fourth of the set openings re-cut the way high-end TV anime is cut (after Reality
Fracture, Star Trek and The Hobbit). Only the techniques are borrowed: a held
establishing panel, a leap with smear frames and concentration lines, an impact
frame, a sound-effect slam with shake on twos, a panel cut, a push with rim light
and rack focus, and a whiteout.

Everything stays generic comic-book language and our own drawings, as the club's
rules for this set require: our nameless caped silhouette, a skyline, a plain
starburst, our own cover. No Marvel names, logos, symbols, costumes, fonts or art,
and no named heroes. The cover's title, nights and city come from club.json as text.

Replaces the old opening (a cover turning like a page onto a strip of panels). Its
starbursts were drawn with Math.random, so they changed on every run; the new ones
come from a fixed seed.

About 3.9 s, then a 0.6 s fade. A press or any key skips it. Skipped entirely under
reduced motion.

| # | Time (s)  | Shot | What happens |
|---|-----------|------|--------------|
| 1 | 0.0–0.65  | Establishing panel | Cinema bars. A night skyline in a printed dot screen, a pale moon, and a yellow caption box with the club's city and time slides in. The camera pushes in slowly. |
| 2 | 0.6–1.3   | The leap | Our caped figure leaps from the lower left toward the camera, with two smear ghosts trailing it and concentration lines closing in. |
| 3 | 1.3–1.43  | Impact frame | One held frame: black, with the figure and a burst of lines in gold. |
| 4 | 1.43–2.1  | The slam | A starburst with "WHAM!" slams onto the screen in steps while the camera shakes on twos. |
| 5 | 2.0–2.4   | Panel cut | A diagonal cut opens across the screen onto our comic cover. |
| 6 | 2.0–3.3   | The cover | The cover (the club's name, nights and city as text) pushes in, catches a gold rim light, then blurs as the focus racks past it. |
| 7 | 3.2–3.9   | Whiteout | Gold-white light fills the screen. The theme changes under it. |
| 8 | 3.9–4.5   | Out | The light fades onto the new page. |

Every random layout (lines, the burst's points) comes from a fixed seed
(src/ui/extras/seeded.ts), so each piece is its own and every run is the same.
