# Project log

Newest entry first. One entry per working session: what was done, what was
decided, what is next.

## Demo video for Artifact 5

The course asked for a 60-120 second captioned demo, made by a script in the
repository's demo/ folder, committed as an mp4 and linked from the Artifact 5 card
(its own Canvas assignment, due Wednesday, December 16).

- demo/record.mjs (`npm run demo`) drives the installed Google Chrome with
  playwright-core through a scripted walkthrough of the live site: title card, the hero,
  the shuffle cutscene, the table, club and nights, signing a card with a favorite
  commander, the binder showing that card with its art and turning a page, the prize box,
  three set openings (Marvel Super Heroes, Secrets of Strixhaven, Teenage Mutant Ninja
  Turtles), the sewer look and the Konami pizza party, the officer sign-in box, and an
  end card. It is read-only: it never ticks the guest-list box and never signs in.
- Captions are drawn on the page, so they are burned into the video. Chrome's screencast
  gives every frame with its time; ffmpeg-static makes an H.264 mp4 (1280 x 720, 30 fps);
  ffprobe-static checks the length and fails the run outside 60-120 s.
- New dev tools: playwright-core, ffmpeg-static, ffprobe-static (no browser download;
  it uses the Chrome already on the machine).
- Fixed while checking the stills: button presses scrolled the page to the button (now
  pressed through the page), the smooth scroll overshot (now each wheel turn waits for it
  to settle), captions trailed the motion (now set before each move), the officer dialog
  covered its caption (the caption now comes first), and the join card shows no art, so
  the binder step now shows the visitor's card with the commander's art.
- Result: demo/mtguwt-demo.mp4, 106.9 s, 11.4 MB, linked from design/portfolio-card.md.
  Checked with ffprobe and by looking at stills every few seconds. Not checked: playing
  it in a real video player with sound (it has none; captions only).

Built, checked, approved and pushed; the file on GitHub matches the local one byte for
byte, and the card's link opens. Still to do by the owner: link it from the real
portfolio card and submit on Canvas.

## Teenage Mutant Ninja Turtles opening, re-cut (take-2 style)

The club's own concept is kept as it was asked for (a low camera up a brick wall; ooze
falls on four small turtles behind the ledge and only their shadows are seen growing
up). Only the craft changed (shot list: design/tmt-opening-shot-list.md):

- The growth was one shape scaled smoothly. Now each turtle cuts through drawn key
  poses on twos, 0.1 s after the one before: a half-grown hunched shape (shell bigger,
  head forward, knees bent), a smear (the grown shape stretched up the wall with
  streaks), then the grown pose with a two-step settle.
- One impact frame when the ooze lands (the wall burns white, the shadows go black,
  ink lines burst out), shake on twos while the tiny shadows tremble and harder while
  they grow, and light lines closing in.
- The grown shapes are still our own mutant turtles with a sewer prop each; the new
  in-between drawings are ours too. No masks, headbands, ninja weapons, names or any
  show's designs.
- Checked: every shot frozen on desktop and phone, a real-time run (the theme changed at
  4.4 s and the cover left at 5.0 s), Escape skips it in 0.64 s, reduced motion shows no
  opening, the pizza box is in its corner, the ooze egg plays and cleans up, no console
  errors, clean build. Not checked: smoothness on a slow phone.

Built, checked, approved and pushed.

## Secrets of Strixhaven opening, re-cut (take-2 style)

The next set opening, built the take-2 way from the start: a character drawn as key
poses, layered scenes, and a climax that is an action (shot list:
design/sos-opening-shot-list.md).

- A new story. The old opening was an owl delivering a welcome letter to a new
  student, which sits close to a very famous school-of-magic story. Take 2 tells our
  own: a student, up late in a tower study, writes a spell in a notebook with a quill
  and it comes alive. The student is our own drawing (a plain hooded robe in club
  purple, no crest, scarf, house colors, glasses or wand). The owl is only a cameo
  outside the window. The spell circle is plain geometry; its marks are random
  strokes, not any real script.
- The shots: the study at night (seeded book spines, the window, moon and castle, the
  candle flame and the writing hand swapping on twos); the page inking its circle,
  which glows gold; the student springing up, quill raised (held), a smear drawing,
  the strike; an inverted impact frame; the spell erupting (the circle rushing at the
  camera in steps, books flapping away, pages swirling, sparks in the five color
  pairs, shake on twos); a page inking the club's welcome, with a push, rim light and
  rack focus; a warm whiteout.
- A shared pose rig, src/ui/extras/rig.ts, so the next openings can draw their own
  characters the same way.
- Checked: every shot frozen on desktop and phone, a real-time run (the theme changed at
  5.15 s and the cover left at 5.8 s), a click skips it in 0.64 s, reduced motion shows
  no opening, the books and owl eggs still fly and clean up, no console errors, clean
  build. Not checked: smoothness on a slow phone.

Built, checked, approved and pushed.

## Marvel Super Heroes opening, take 2

Before pushing take 1, the owner asked for a brutally honest review as a studio
director would give it, and a full rework if it scored under 7. It scored about 6 as a
web intro and 4 as anime: the hero was one stiff stick-figure drawing slid across the
screen, the "smears" were blurred copies, the climax was a sound word, the city was
flat and the cover was a still. Take 1 was never pushed. Take 2 (shot list rewritten,
design/msh-opening-shot-list.md):

- Our hero is redrawn on a small pose rig (rounded limbs, a torso, a club-purple cape,
  gold rim light) as key poses that cut on twos: a crouch on a roof's edge with the
  cape fluttering, a wind-up, the launch, a smear drawing (stretched along the motion,
  the arm drawn three times, a trail), the top of the jump, a foreshortened punch at
  the camera, and a landing pose for the cover. Still a plain nameless figure: no
  emblem, mask or costume details.
- The city has five layers panning at different speeds, haze, lit windows, a rooftop
  with a water tower and a blinking antenna; the leap kicks up dust and speed lines.
- A cut to the top of the jump against a huge moon, clouds falling past.
- The punch is the climax: the fist grows in steps to fill the screen, then one
  gold-on-black impact frame, then "WHAM!", two shockwaves and debris with shake on
  twos.
- A diagonal panel cut onto our cover, now showing his landing pose in a burst of
  light; its words slam in one after another.
- Fixed while checking: the fist first read as a ball and the cape as an umbrella
  (redrawn with knuckles, finger lines, a wrapped thumb and flaring cape flaps); the
  capes were thin; the hero vanished into the cover's skyline (now lit by a burst).
- Checked: every shot frozen on desktop and phone, a real-time run (the cover left at
  5.8 s with the theme on), a click skips it in 0.63 s, reduced motion shows no
  opening and no eggs, the streak egg flies the new pose and cleans up, no console
  errors, clean build. Not checked: smoothness on a slow phone.

Built, checked, approved and pushed.

## Marvel Super Heroes opening, take 1 (not pushed)

The old opening was a cover that turned like a page onto three panels. Re-cut with the
same anime techniques as the others, all in generic comic-book language and our own
drawings (no Marvel names, logos, costumes or heroes). Shot list:
design/msh-opening-shot-list.md.

- A held night panel with a caption; our caped silhouette leaps across with two smear
  ghosts and concentration lines; one gold-on-black impact frame; a "WHAM!" starburst
  slams in on steps while the camera shakes on twos; a diagonal panel cut onto our
  cover, which pushes in, catches a gold rim light and racks out of focus; a
  gold-white whiteout under which the theme changes.
- The lines and the burst come from fixed seeds, so every run is the same. The eggs'
  bursts still vary (the pow egg showed "BAM!" and cleaned itself up).
- Fixed while checking: the burst showed over the first panel before its moment; it
  now stays hidden until the slam.
- Checked: frames on desktop and phone, a real-time run (the cover left at 4.5 s with
  the theme on), Escape skips it in about 0.6 s, reduced motion shows no opening and
  no eggs, no console errors, clean build. Not checked: smoothness on a slow phone.

Reviewed before pushing and replaced by take 2 (above).

## The Hobbit opening, re-cut in an anime style

Third of the set openings re-cut, after Reality Fracture and Star Trek. The old one
was a door opening and one plain zoom. Built, checked, approved and pushed.

**What changed**
- A new opening from a shot list (design/hob-opening-shot-list.md): a held shot of
  the hill at dusk with fireflies and tall grass, a push in with the grass blurring
  past, a glint on the knob, the round door opening on turning rays and glowing
  dust, an inverted impact frame in brown ink, a rush through the doorway with warm
  streaks, and a warm whiteout. About 3.6 s plus the fade.
- Still all our own drawings and generic motifs, as the club chose for this set: no
  names, characters, quoted lines or lettering from the books or films.
- Every star, blade of grass, firefly, speck of dust, ray and streak is its own
  piece, from a fixed seed. The door is the same drawing the hidden door egg uses.

**Checked**
- Frames of every shot on desktop and phone. Fixed the grass being hard to see
  (taller and darker) and the fireflies being too small; on tall screens the rays,
  streaks and ink lines now start at the door instead of off screen.
- A real-time run: the cover left at 4.25 s, ended by the whiteout, with the theme
  on. A press skips in about 0.6 s and the theme still changes. The door egg still
  opens and says its line. Reduced motion: no opening. No console errors; build
  clean.
- Not checked: a slow phone's frame rate.

## Star Trek opening, re-cut in an anime style

Second of the set openings re-cut after the Reality Fracture pilot. The old one had
the same kind of bug the owner saw in Reality Fracture: its stars were two repeating
tiles stretched sideways, and the warp egg's streaks were one repeating pattern.
Built, checked, approved and pushed.

**What changed**
- A new opening from a shot list (design/trk-opening-shot-list.md): a held shot over
  a planet, our starship's rim-lit flyby with a lens flare, one impact frame, the
  jump to warp (shake on twos, streaking stars, concentration lines, the ship
  shrinking into the middle), a shockwave and a whiteout. About 3.8 s plus the fade.
- The ship is still our own drawing, not the Enterprise. No screens, sounds or
  lettering in the show's style.
- Stars, streaks and lines are each their own piece, from a fixed seed. The helper
  (src/ui/extras/seeded.ts) is shared, for the openings still to come.
- The warp egg is drawn the same way, with a thin dark edge and amber lines so it
  reads over the light sections (the old one was almost invisible there).

**Checked**
- Frames of every shot on desktop and phone. A real-time run: the cover left at
  4.33 s, ended by the whiteout, with the theme on. A key press skips in about 0.5 s
  and the theme still changes. The warp egg: 90 lines, hidden from screen readers.
  Reduced motion: no opening and no eggs. No console errors; build clean.
- Not checked: a slow phone's frame rate.

## Reality Fracture opening, re-cut in an anime style (pilot)

The owner asked for openings cut like high-end TV anime, and reported that some
openings looked like they reused cracks and glitched. In Reality Fracture they did:
its "cracks" were one repeating pattern of evenly spaced lines, and every card wore
the same three crack lines. Built, checked, approved and pushed.

**What changed**
- A new opening from a shot list (design/fra-opening-shot-list.md): a held crack, one
  impact frame, shake on twos, nine branch cracks, glass shattering at the camera with
  smears, a backlit hooded figure (our own drawing) in the rift, a dolly, a rack
  focus with a chromatic split, and a whiteout. About 4.1 s plus the fade.
- Every crack, shard, speed line and spark is its own piece, from a fixed seed.
- It plays on its own cover: the real page is no longer spun or transformed.
- Cards get one of three crack patterns, chosen by their color.

**Checked**
- Frames of every shot on desktop and phone; fixed the glass showing a starburst
  before it broke (seams between shards) and the figure being cut off on phones.
- A real-time run: the cover left at 4.64 s, ended by the whiteout (not the safety
  timer), with the theme on and nothing left on the page. A press skips in about
  0.5 s and the theme still changes. Reduced motion: no opening. No console errors;
  build clean.
- Not checked: a slow phone's frame rate.

## Reverted: set openings pushed from another copy of the site

Two commits (00dd390 and 1f97438) were pushed to main from a second copy of the
project, edited by another tool: a new opening engine for the set themes, with
generated images in public/intros/. Their openings named and drew franchise
characters and designs the club had decided to keep off the site (CLAUDE.md, set
themes): the real Enterprise with its registry, Spider-Man and the comics'
newspaper and editor, the four Turtles, and Ugin (a Wizards character). Reverted
at the owner's request; the site's openings are back to the approved ones. The two
officer-panel saves made in between (cards, members) were kept.

Work from one copy of the project only: two tools pushing to the same main undo each
other, and every push goes live.

## Final update, part 4: the joining moment

Joining should feel like it matters. Built, checked, approved and pushed. With it,
all four parts of the final update are live.

**What it does (only while the guest list is on)**
- The members section now says how many players are at the table: the officers plus
  every approved card, the same people every visitor sees in the binder. When it
  grows, the number counts up and lifts.
- When a visitor ticks the box and signs, sparks in the five colors and gold burst
  from their card, the card pops, and a ribbon on it says "In line". A line under the
  form says how many players their card joins once an officer approves it.
- The first time that browser finds the card approved, it celebrates again, the
  ribbon says "Player #N" (their seat: after the members, in the order cards were
  approved), and the line says "You are one of N players at the table".
- Every number comes from the binder. Original words, no new facts about the club.

**Checked** (against a pretend Supabase in the page, so nothing went into the real
guest list)
- Count: 4 officers plus 2 approved cards read "6 players"; it became 7 after an
  approval.
- Sharing: "In line", the line under the form, the pop and the sparks (18).
- Approval: "Player #7", the second celebration happens once and is remembered.
- Phone width and desktop; reduced motion (ribbon and words only, no sparks, pop or
  count-up); no console errors; build clean.
- Not tested: a screen reader (the ribbon and sparks are hidden from it; the note
  under the form says the same in words), and a real officer approval (no officer
  accounts yet).

## The guest list is set up on Supabase

The owner created the Supabase project ("mtguwtclub") and signed in to it in the
browser pane; the rest was done there with the owner's go-ahead. Approved and pushed:
the guest list is on for the live site.

**Done**
- Ran supabase/guest-list.sql in the project's SQL Editor (typed in, read back and
  matched against the file before running). Turned off public sign-ups.
- Put the project's address and publishable key in club.json, which switches the
  guest list on. The secret key was not touched.
- Fixed supabase/guest-list.sql: two functions had lost a "$" of their "$$" quotes
  when the file was edited by script, so they would not have run. Caught by reading
  the SQL back before running it.

**Checked on the real project**
- With the publishable key: approved cards are readable; the private codes and the
  officer list are not; a card sent as already approved lands as waiting (the trigger
  forces it); visitors cannot delete; a wrong code removes nothing, the right one
  removes the card; a picture from another site is refused.
- From the local site: a ticked card arrived as waiting, and "Take my name off"
  removed it. The guest list is empty again.
- Not tested: an officer approving or removing on the real project. There are no
  officer accounts yet; the owner adds them (supabase/README.md step 4).

## Final update, part 3: a shared binder (Supabase guest list)

Built and tested against a pretend Supabase. Approved and pushed. It stays off until
the owner creates the Supabase project and puts its address and publishable key in
club.json.

**Decided**
- Supabase (owner's choice), with every card waiting for an officer's approval before
  anyone else sees it: a public student-club page should not show a rude name until
  someone notices.
- The database does the enforcing (row level security in supabase/guest-list.sql), so
  the publishable key in the page can only read approved cards and add unapproved ones.
- Each card gets a private code made in the visitor's browser, so the visitor can take
  their own card off and see whether it was approved, without an account.
- The binder asks for the list only when it nears the screen, not with the page.
- Officers sign in to the guest list with a separate Supabase account (email and
  password) because the database cannot check a GitHub token.

**Done**
- Join form: "Also put my card in the binder for everyone" with a notice that it
  becomes public; the note says where the card is (this browser, waiting, in the binder
  for everyone, or removed).
- Binder: approved cards after the members, with their commander's art; footer credits.
- Officer panel: a "Guest list" tab to sign in, see who is waiting, approve or remove.
- supabase/README.md (the owner's setup steps) and supabase/guest-list.sql.

**Checked (pretend Supabase in the page)**
- A ticked card arrives unapproved with its private code; a wrong officer password is
  refused; approve and remove work and the visitor's note changes to "in the binder for
  everyone"; a second browser sees the approved card; a hostile row (markup as a name,
  a picture from another site, a made-up color) shows as plain text without the picture;
  "Take my name off" deletes the card; with no setting in club.json the box is hidden
  and nothing is sent.
- Not tested: a real Supabase project (the rules in the SQL have not been run yet), and
  the 30-an-hour limit.

**Next**
- The owner sets up Supabase. Then part 4, the joining moment.

## Final update, part 2: a favorite commander on the join form

Built and checked. Approved and pushed. The owner also picked Supabase for the shared
binder (part 3), with officers approving names before they show.

**Decided**
- The commander list is a snapshot in the site, not a live Scryfall lookup, to keep
  the rule that the site never calls Scryfall. Names load only when the box is used
  (44 kB gzip); art loads for one first letter, only for the name picked.
- Crossover (Universes Beyond) commanders can be named but show our drawing, not their
  art: the club's crossover-art exception covers the stand-in pictures only.
- A name that is not a commander is refused, so the binder never shows a typo or a
  made-up card.

**Done**
- An optional "Your favorite commander" box with suggestions under the name box.
- The visitor's binder card shows the commander's art, colors (split pip for several),
  "Favorite commander: ..." and an "Illus." credit, whatever set theme is picked; the
  footer's art credits list it.
- scripts/fetch-commanders.mjs (`npm run commanders`): 3,762 commanders, 545 of them
  crossover cards by name only.
- Fixed while testing: saving the commander redrew the form and wiped the typed name.

**Checked**
- A wrong name is refused with a message and nothing saved; "atraxa, praetors' voice"
  in lower case is found; the card keeps Atraxa while Tarkir: Dragonstorm is picked
  (the officers' stand-ins change); Frodo Baggins shows no art and no credit.
- Phone width (no sideways scroll), type-check, no console errors.
- Not tested: a screen reader on the suggestions list.

**Next**
- Part 3, the shared binder on Supabase. The owner creates the project (supabase/README.md).

## Final update, part 1: a card editor and prize box editing

The first of four features asked for after the set themes: officers can now change
the parts of the site that were still fixed. Built and checked against a pretend
GitHub. Approved and pushed.

**Decided**
- The cards get their own "Card editor" button in the officer bar, separate from
  "Edit details", because the request asked for a separate editor. The old Cards tab
  (words only) moved into it.
- Night and event cards keep to the five colors (no gold or foil), because the Nights
  section and the event entries are tinted with the same color.
- Replacing a prize box photo starts a new photo folder and copies the other five
  sides into it, so the live box never shows half old and half new photos.
- Card pictures need a description before saving, like the alt text on member art.

**Done**
- Card editor: for each of the seven table cards, a small live copy and its color,
  drawing, picture (uploaded, shrunk in the browser, saved to public/cards/), gold
  frame and foil; the club, members and visitor cards' words are there too.
- Prize box editing in the Events tab: give or take away a prize, its name, kind,
  colors, height and depth, photos or the drawing, and each of the six sides with a
  note on how the top and bottom must face. The box on the page updates as you go.
- One save still makes one commit: the JSON and every new picture together.
- Fixed while testing: three quick presses of "Officer sign-in" opened three editing
  bars; switching a prize's photos off and on counted as a change; a replaced prize
  box kept its animation clock running.

**Checked**
- Against a pretend GitHub (all calls answered in the page, a made-up test token): a
  card color, drawing, frame and picture change plus a new box front saved as one
  commit with events.json, cards.json, the card picture and the six sides in a new
  folder; saving was blocked until the picture had a description, and for a new box
  until all six sides were picked.
- Desktop and phone (375 px) drawer layout; type-check and build; no console errors.
- Not tested: a real save to GitHub, and a real phone photo of a box side.

**Next**
- Part 2, a favorite commander on the join form. The shared binder waits for the club
  to choose how names are stored.

## Innistrad Remastered: a gothic look, a moonrise opening, gothic eggs

The last set theme. Aetherdrift was pushed and checked on the live site first. Approved
and pushed. With it, all fourteen sets in the picker have an opening and Easter eggs.

**Decided**
- Innistrad Remastered is a Magic-only set of gothic horror, but nothing from it is
  used: no set symbol, card art, logo or typeface, and no named characters, places or
  factions. The wolf, bats, manor, ghost and candles are our own generic drawings.

**Done**
- The look: faint window tracery on every section, a row of iron fence spikes along
  each section's bottom over a dark night, an ornamental rule under headings, arched
  labels and buttons, cards that glow in the moonlight.
- The opening (about 4.2 s): a full moon rises over a hill with an old manor, fog
  drifts in, our wolf howls in front of the moon, bats burst out of the bell tower at
  us, and the moon's light fills the screen as the page changes. A press or any key
  skips it.
- Eggs every 20 s: a flock of bats, a moonrise with the howling wolf, a floating sheet
  ghost, candles that blow out into smoke, a bank of fog, a card that transforms (flips
  over and back), joke plaques. Hidden: the Konami code makes night fall; the club mark
  three times says "the candles are lit" (the first night, from club.json).

**Fixed while checking**
- The first wolf read as a cat; it now has a long snout, a ruff and a bushy tail, and
  lifts its head higher to howl.
- On a phone the wolf vanished against the manor's dark roofs; portrait screens now put
  it on a rock spire against the moon.
- The candles sat on top of the turn tracker in the corner; they rise further in now.
  The ghost is a little bigger and the fog a little darker, so both show on light pages.

**Checked** (dev build, browser pane)
- Type-check and build pass. Frames of the opening (moonrise, the howl, the bats, the
  moon swelling) at desktop and phone width, of the hero, club, nights and members
  sections, and of every egg.
- Behavior: a press switches the theme at once and the cover is gone in about 0.7 s,
  with no class left and no scroll change. Under reduced motion there is no opening and
  no eggs. Every egg plays, is hidden from screen readers, ignores the pointer and
  removes itself; no card keeps the flip class. No console errors.
- Not checked, as before: the opening's natural end in real time and the egg cadence
  (headless Chrome still will not open its debugging port).

**Next**
- The set extras are finished. Left for the course: the portfolio card in the
  owner's own words and the Canvas submission.

## Aetherdrift: a race-track look, a lights-out opening, racing eggs

The second to last set theme. Tarkir: Dragonstorm was pushed and checked on the
live site first. Approved and pushed.

**Decided**
- Aetherdrift is a Magic-only set about a race, but nothing from it is used: no set
  symbol, card art, logo or typeface, and no named racers, teams, places or
  characters. The racer is our own hover racer with no number, name or logo; the
  rest is generic racing imagery (kerbs, start lights, a checkered flag).

**Done**
- The look: every section is a stretch of track, with speed streaks, a kerb along
  the top and a banked edge that shows the asphalt underneath, leaning the other way
  on every second section. Checkered strips under headings, race-plate labels,
  slanted buttons, cards that glow like a thruster.
- The opening (about 4.2 s): five start lights come on one by one and go out, "GO!",
  our racer launches down the track as the lines rush past, speed lines burst out, a
  checkered wipe crosses and a flash hands over to the new page. A press or any key
  skips it.
- Eggs every 20 s: a racer zooming across, a waving checkered flag, a start-light
  countdown, a speed boost on a card, skid marks with dust, joke race plates.
  Hidden: the Konami code is a photo finish; the club mark three times shows the
  "starting grid" (the first night, from club.json).

**Fixed while checking**
- The racer barely moved before the wipe; it now launches fast and shrinks to the
  horizon.
- The boost's streaks were pale on pale and fell off screen when the card was at the
  left edge; they are darker now and trail from the card's middle.
- The skid marks were too faint; they are darker and tread-patterned.

**Checked** (dev build, browser pane)
- Type-check and build pass. Frames of the opening (lights, "GO!", the launch, speed
  lines, the wipe) at desktop and phone width, of the hero, club, nights and members
  sections, and of every egg.
- Behavior: a key press switches the theme at once and the cover is gone in about
  0.7 s, with no class left and no scroll change. Under reduced motion there is no
  opening and no eggs. Every egg plays, is hidden from screen readers, ignores the
  pointer and removes itself; no card keeps the boost class. No console errors.
- Not checked, as before: the opening's natural end in real time and the egg cadence
  (headless Chrome still will not open its debugging port).

**Next**
- Innistrad Remastered, the last one.

## Tarkir: Dragonstorm: storm-steppe look, a dragon out of the storm, storm eggs

The next set theme in the list. Final Fantasy was pushed and checked on the live
site first. Approved and pushed.

**Decided**
- Tarkir: Dragonstorm is a Magic-only set, but nothing from it is used: no set
  symbol, card art, logo or typeface, no clan names or clan marks, and no named
  dragons or characters. The dragon is our own generic horned dragon, seen from
  below; the banners are plain cloth in the club's five accent colors.

**Done**
- The look: wind streaks over every section, a jagged mountain ridge closing each
  one over a dark storm sky, claw marks under headings, pennant labels, amber light
  on buttons and cards.
- The opening (about 4.1 s): storm clouds gather over a dusk steppe and twist into
  a vortex, lightning flashes in it, our dragon bursts out and flies straight at us,
  and a flash of lightning hands over to the new page. A press or any key skips it.
- Eggs every 20 s: a dragon's shadow, lightning striking a card, a gust of wind, a
  passing storm with rain, five banners, a dragon crossing the sky, joke pennants.
  Hidden: the Konami code is a dragonstorm; the club mark three times says when "the
  storm gathers" (from club.json).

**Fixed while checking**
- The lightning showed from the very start of the opening (its animation filled
  backwards with the "on" frame); it now flashes only at its moment.
- The vortex looked like a sunburst; it is now curved cloud arms.
- The first dragon read as a bat; it now has a horned head, a neck, a scaled belly,
  clawed legs and a spade tail.
- The storm egg was too faint on light sections; the clouds are heavier, the page
  dims and the rain shows. The dragonstorm's vortex got a dark disc for the same
  reason. The gust no longer spins its wind streaks, only its leaves.

**Checked** (dev build, browser pane)
- Type-check and build pass. Frames of the opening (vortex, lightning, the dragon,
  its shadow filling the screen) at desktop and phone width, of the hero, club,
  nights and members sections, and of every egg.
- Behavior: a press switches the theme at once and the cover is gone in about 0.7
  s, with no class left and no scroll change. Under reduced motion there is no
  opening and no eggs. Every egg plays, is hidden from screen readers, ignores the
  pointer and removes itself; no card keeps the strike class. No console errors.
- Not checked, as with Final Fantasy: the opening's natural end in real time and the
  egg cadence (headless Chrome still will not open its debugging port, and the pane
  was hidden). The opening ends on the same flash-driven code as the others.

**Next**
- Aetherdrift, the second to last.

## Final Fantasy: menu windows, a crystal opening and RPG eggs; the portfolio card draft

The next set theme in the list, and the start of the course wrap-up. Approved and
pushed.

**Decided**
- Final Fantasy is Square Enix's property and the Fan Content Policy does not cover
  it, so the theme uses only generic role-playing-game imagery and our own drawings:
  menu windows, a triangle cursor, damage numbers, a plain crystal, our own airship, a
  wooden chest. No characters or creatures from the games, no logo, typeface, music,
  item or spell names, and no white-glove cursor. A joke line that echoed another
  game's catchphrase was reworded before anything was shown.

**Done**
- The look: every section is a rounded menu window with a double border; labels and
  focused buttons get a triangle cursor; cards get a silver edge.
- The opening (about 4.4 s): a crystal rises over a night sea, a dialogue window types
  "MTG @ UWT has joined your party." and the nights, then the screen bursts into
  crystal shards and a flash hands over to the new page. A press or any key skips it.
- Eggs every 20 s: damage numbers off a card, a joke level-up, our airship, floating
  crystals, a chest with a joke prize, joke dialogue. Hidden: the Konami code is a
  victory; the club mark three times "saves your progress" and shows the next night.
- A draft of the Artifact 5 portfolio card (title, link, reflection) in
  design/portfolio-card.md, written only from what this log and CLAUDE.md record.

**Fixed while checking**
- Long window lines were cut off; they now wrap.
- The chest hid behind its own window; that window now opens at the top.
- The burst shards sat visible in the middle of the screen before they burst; they
  now start hidden.

**Checked** (dev build, browser pane)
- Type-check and build pass. Frames of the opening (crystal and dialogue, the burst)
  at desktop and phone width, and of the hero, club and nights sections in the theme.
- Behavior: a key press switches the theme at once and the cover is gone in about
  0.7 s, with no class left and no scroll change. Under reduced motion there is no
  opening and no eggs. Every egg plays, is hidden from screen readers, ignores the
  pointer and removes itself, and no card keeps an egg class. No console errors.
- Not checked this time: the opening's natural end in real time and the egg cadence.
  Headless Chrome would not open its debugging port on this machine any more, and the
  browser pane was hidden, so animations only moved when frames were taken. The
  opening ends on the same flash-driven code as Edge of Eternities, whose timing was
  measured, and the eggs use the shared 20 s timer.

**Next**
- Tarkir: Dragonstorm, or stop adding themes for the course.
- The course: edit the portfolio card into your own words, post it, and submit the
  portfolio link on Canvas by Sunday, December 13, 11:59 PM.

## Edge of Eternities: deep space, a black hole and a scanner HUD

The next set theme in the list. Approved and pushed.

**Decided**
- Edge of Eternities is a Magic-only set, but nothing from it is used: no set symbol,
  card art, logo, typeface or named characters, ships or places. Everything is our own
  drawing of generic space: stars, a nebula, a ringed planet, a black hole, comets, a
  probe and a plain astronaut (white suit, gold visor, no flag or patch).

**Done**
- The look: every section is a starfield panel with two cut corners, headings get a
  glowing scanner line, labels become HUD readouts, and buttons, cards, the nav and the
  corner chips get a cyan glow. The table keeps its own dark background.
- The opening (about 4.7 s): a planet drifts past, a black hole grows with a spinning
  disk, the stars spiral into it, the view dives in and a flash hands over to the new
  page. A press or any key skips it.
- Eggs every 20 s: a comet, a probe, a rising planet, a scanner sweep with a joke
  readout, a waving astronaut, and a joke caption. Hidden: the Konami code is a meteor
  shower; the club mark three times shows when the next "launch" is (from club.json).

**Checked** (dev build, headless Chrome and the browser pane)
- Type-check and build pass. Frames of the opening at 1280 wide and at phone width,
  and of the hero, club, nights and members sections in the theme, on desktop and phone.
- Behavior: the cover is up at about 0.4 s, the theme is set under the flash at about
  4.7 s, and the cover is gone at about 5.3 s. A press skips it in about 0.6 s. Under
  reduced motion there is no opening and no eggs. Each egg plays, is hidden from
  screen readers, ignores the pointer and removes itself. No console errors.
- Egg cadence with no test switch: eggs started at about 17, 37 and 57 s after the
  measurement began (20 s apart).

**Next**
- Final Fantasy, the next theme in the list.

## Spider-Man eggs: villains and friends instead of buildings

The club asked for the Spider-Man eggs to drop the buildings and show the comics'
villains and friends popping up instead: a rhinoceros-themed villain smashing out, a
goblin villain flying across with the hero chasing. Approved and pushed.

**Decided**
- Those are Marvel's characters, so every egg uses our own: an armored brute in a
  ram-horned helmet, a small red goblin in an aviator cap on a plain rocket, our club
  photographer swinging after it on a line, and the editor from the opening. Nobody is
  named or labeled.

**Done**
- The smash: a hole cracks open at a screen edge, rubble and dust fly, the screen
  shakes, and the brute bursts out, pauses and charges across.
- The chase: the goblin streaks across on a smoking rocket and the photographer swings
  after it.
- The boss: the editor pops up from the bottom edge and yells a line of our own
  ("Where are my photos?!", "Front page. Now!" and two more).
- The skyline egg is gone. The three new eggs come up most often; the spider, the
  corner web, the newspaper and the camera flash still play now and then.

**Checked** (dev build, headless Chrome)
- Type-check passes. Frames of each new egg at 1280 wide and the smash and boss at
  phone width. Behavior: every egg plays, is hidden from screen readers, ignores the
  pointer, and is gone afterwards; the opening, skip and reduced motion still behave.
  No page errors.

**Not verified**
- Safari, Firefox and a real phone.

## The favorite-set picker moves to the top of the page

The club asked for the favorite-set picker at the very top, so visitors can pick a
set without scrolling to the bottom. Approved and pushed.

**Done**
- The picker (label, drop-down, reset link and the "saved in this browser only" note)
  moved from the join section into the hero, under the tagline. It keeps its ids and
  edit keys, so the theme code and the officer panel work as before; the panel now
  lists its label under "Top of the page".
- A compact look in hero.css: a small mono label, a shorter drop-down, a smaller note.
  It rises in with the rest of the hero's words.

**Checked** (dev build, browser pane)
- At 800 x 600, 1280 x 720 and phone width (375 x 812) the picker sits under the tagline
  with room to spare below the menu bar. Picking The Hobbit from it changed the colors,
  showed the reset link and announced the change; the reset link brought the club
  colors back. The join section reads well without it. The build passes.

**Not verified**
- Safari, Firefox and a real phone.

## Spider-Man opening, take six: the newsroom

The club dropped the rooftop fall and asked for a newsroom scene instead: the comics'
newspaper editor yelling at the hero's photographer for pictures of the club, then the
photographer posting them and pulling up the website. Approved and pushed.

**Decided**
- Both of those are Marvel's characters, so the scene uses our own: a bald editor with
  round glasses, a bow tie and suspenders, and a young club photographer from behind in
  a purple club hoodie with a gold W. Nobody is named and the lines are our own.

**Done**
- Shot 1: the editor's office at night. A slow push in, a desk slam with a screen
  shake and flying papers, and two speech bubbles: "Where are my photos of MTG @ UWT?!"
  and "On my desk by deadline!" (the name comes from club.json).
- A whip pan to the photographer's desk: a post with three drawn game-night photos and
  the nights as its caption, the pointer clicks Post, a "Posted" toast, then the site
  slides up like a new tab and the camera pushes into the screen. A pale flash hands
  over to the real page.
- The rooftop run, the 3D fall and the swing are removed. The shot list
  (design/spm-opening-shot-list.md) and CLAUDE.md are rewritten for the new scene.

**Checked** (dev build, headless Chrome)
- Type-check passes. Frames at eight moments at 1280 wide and three at phone width.
  Behavior: the cover shows 0.39 s after the pick, the theme changes at about 5.5 s
  and the cover is gone at about 6.1 s with nothing left behind; a press skips it in
  about 0.64 s; reduced motion shows nothing; every egg plays and cleans up. No page
  errors.

**Not verified**
- Safari, Firefox and a real phone.

## Spider-Man opening, take five: the 3D fall in first person

The club asked for the fall to stay first person, so the visitor feels they are the
one falling, while keeping the real 3D buildings. Approved and pushed.

**Done**
- The falling figure and the line down to it are gone. The camera is the visitor's own
  eyes: off the edge it pitches down to look straight into the street canyon, then
  falls between the 3D towers. The walls rush up past the edges of the frame with a
  speed ramp (fast, a slow-motion middle, fast again), the view rolls slowly, a small
  handheld shake runs through it, and wind streaks rush out from the middle of the
  frame. The street glow waits far below.
- The run, the edge, the swing and the flash are unchanged. The shot list and
  CLAUDE.md are back to "first person throughout".

**Checked** (dev build, headless Chrome)
- Type-check passes. Frames at 1.9, 2.2, 2.6, 3.2, 3.75 and 4.15 s at 1280 wide and two
  at phone width: the canyon reads as real depth, no faces flip or vanish. Behavior:
  the cover shows 0.38 s after the pick, the theme changes at about 6.0 s and the
  cover is gone at about 6.7 s with nothing left behind; a press skips it in about
  0.64 s; reduced motion shows nothing; every egg plays and cleans up. No page errors.

**Not verified**
- Real-time smoothness on a slower machine, Safari, Firefox and a real phone.

## Spider-Man opening, take four: a third-person fall through real 3D buildings

The club asked for the fall to be in 3D, seen in third person, with buildings that
have real depth. Approved and pushed.

**Done**
- The drop now cuts to third person: the camera hangs high behind a falling figure and
  follows it down a street canyon of real 3D towers (CSS 3D boxes: a lit front, a
  shaded side and a roof each, twelve towers, the street glowing below). The camera
  circles slowly while the towers rush up, so their sides and roofs show.
- The figure is our own club member seen from above and behind (purple jacket with a
  gold W), not any hero. A line snaps down to it just before the cut back to the
  first-person swing.
- The run, the edge, the swing and the flash are unchanged. The shot list
  (design/spm-opening-shot-list.md) and CLAUDE.md say so.
- Fixed in passing: the camera-flash egg's fade keyframes (spm-pop) were missing.

**Checked** (dev build, headless Chrome)
- Type-check passes. Frames at 2.0, 2.6, 3.2, 3.75 and 3.95 s at 1280 wide and two at
  phone width: the towers read as solid blocks, no faces flip or vanish, the figure
  stays in frame. Behavior: the cover shows 0.38 s after the pick, the theme changes at
  about 5.95 s and the cover is gone at about 6.6 s with nothing left behind; a press
  skips it in about 0.65 s; reduced motion shows nothing; every egg plays and cleans
  up. No page errors.

**Not verified**
- Real-time smoothness of twelve CSS 3D towers on a slower machine, Safari, Firefox and
  a real phone.

## Spider-Man opening, take three: a director's shot list, a run off the roof

The club asked for two things: a prompt written the way a professional cinematic
director would write it, and, following it, a Spider-Man opening without the club's
details (they made it feel rushed) where you run off the roof of a skyscraper, fall,
and swing up, keeping the coloring. Approved and pushed.

**Done**
- design/spm-opening-shot-list.md: the director's brief. Intent, rules for the whole
  piece (first person, no words, our own world, the current grade, always skippable),
  a five-shot list with timings and camera moves (the run, the edge, the drop, the
  catch, out), and when it counts as done. The code follows it.
- The run: a handheld first-person run across the roof at night, with a footfall bob,
  tar seams streaming under you, two rooftop units sweeping past, the parapet closing
  in and speed lines at the edges.
- The edge: a lift off the last step and a held beat with nothing below but the
  skyline.
- The drop: the same look as before (the camera rolls the city upside down, towers at
  three depths, a slow-motion middle, glints, the print dot screen), now with no titles.
- The catch: a line snaps taut and you swing up and out over the rooftops; a flash
  changes the page.

**Checked** (dev build, headless Chrome)
- Type-check passes. The opening frozen at eight moments at 1280 wide and three at
  phone width. Behavior: the cover shows 0.38 s after the pick, the theme changes at
  about 5.9 s and the cover is gone at about 6.5 s with nothing left behind; a press
  skips it in about 0.65 s; reduced motion shows nothing; every egg still plays and
  cleans up. No page errors.

**Not verified**
- Real-time smoothness of the run's perspective floor and the fall on a slower
  machine, Safari, Firefox, a real phone.

## Spider-Man opening, take two: the upside-down, slow-motion fall

The club shared a film clip of a famous leap scene and asked for the opening to be
that cinematic. The agent could not watch the video (only its title), so it worked
from the scene's well-known camera language and kept everything our own: no shot,
character or design from the film. Approved and pushed.

**Done**
- A long breath at the edge of the roof at night, with a slow push in.
- The leap: the camera rolls over until the city hangs upside down from the top of
  the frame, then drifts there while you fall.
- Towers at three depths rush past at three speeds, with a speed ramp: fast off the
  roof, a slow-motion middle, fast again. Glints of glass drift by and a comic-print
  dot screen sits over the fall.
- In the slow-motion middle the club's details appear one at a time like film titles
  (white, with a pink and cyan print offset): the club's name, the nights, the venues,
  the raffle and the giveaway.
- The camera rolls back upright, a line snaps taut from above, and you swing up and
  out over the skyline; a flash changes the page. Still first person: no one is drawn.

**Checked** (dev build, headless Chrome)
- Type-check passes. The opening frozen at nine moments at 1280 wide and two at phone
  width. Behavior: the cover shows 0.34 s after the pick, the theme changes at about
  5.6 s and the cover is gone at about 6.2 s with nothing left behind; a press skips it
  in about 0.6 s; reduced motion shows nothing; every egg still plays and cleans up.
  No page errors.

**Not verified**
- Real-time smoothness of the rolling camera and the three tower layers on a slower
  machine, Safari, Firefox, a real phone.

## Spider-Man opening reworked: a first-person leap from a skyscraper

The club asked for the Spider-Man opening to feel first person: a leap off a
skyscraper, the club's details seen on the way down, and a swing out at the last
second. Approved and pushed (together with take two).

**Done**
- On the roof: you look out over the city at dusk with the ledge at your feet, lean,
  and tip forward over the edge.
- The fall: straight down between the towers, floors with lit windows rushing up,
  speed lines, the street glowing larger below. Four signs fly past: the club's name,
  "Thursdays & Fridays · 6 PM", the two venues, and the raffle and the giveaway (all
  read from the content files, so officer edits show up here too).
- The swing: at the last second a line snaps taut from above and the view swings up
  and out over the skyline; a flash changes the page. A press or key skips it all.
- It is through the visitor's own eyes, so no one is ever drawn: no hands, gloves,
  suit or emblem. The old opening (the web catch and the newspaper) is gone; the
  newspaper still appears in the eggs.

**Fixed along the way**
- The signs overlapped as they passed and the longest one ran off the screen; each now
  fades out sooner, and long ones wrap inside the screen.

**Checked** (dev build, headless Chrome)
- Type-check passes. The opening frozen at eleven moments at 1280 wide and five at
  phone width. Behavior: the cover shows 0.38 s after the pick, the theme changes at
  about 5.6 s and the cover is gone at about 6.2 s with nothing left behind; a press
  skips it in about 0.6 s; reduced motion shows no opening and no egg; every egg still
  plays and cleans up. No page errors.

**Not verified**
- Real-time smoothness of the falling floors, Safari, Firefox, a real phone.

## Marvel's Spider-Man: rooftop-dive opening, night-city look, city eggs

The next theme in reverse release order, at the club's request, with no other
direction. Approved and pushed.

**Done**
- The opening (about 4.4 s): a fall from a rooftop between two skyscrapers with the
  windows streaking past; a big dewy web strung across the street catches the fall
  and stretches; a camera flash; an "EXTRA!" newspaper spins in: "New Commander club
  in Tacoma", with the club's name and nights. A last flash changes the page. A press
  or key skips it.
- The look: faint webs in the section corners, a thread with a tiny spider under
  headings, newspaper-slug labels, red-rimmed buttons, cards with a silver thread
  rim. The officer cards show the set's commanders while it is picked.
- Eggs every 20 s: a little spider drops on its thread and climbs back, a web spun in
  a corner, a newspaper with a joke Magic headline ("Local player draws seven, keeps
  all seven"), a photographer's flash, and a skyline whose windows light up. Hidden:
  the Konami code spins webs in every corner, and the club mark three times spins in
  a newspaper about the club's first night.
- The set is Marvel's and Sony's: everything is our own drawing of a city at night,
  with an ordinary garden spider. No hero, mask, suit, emblem, logo, lettering in the
  comics' style, or names of characters or newspapers from the comics.

**Fixed along the way**
- The falling towers' window grid read as plaid; the windows are smaller and dimmer
  now, so the towers read as buildings.

**Checked** (dev build, headless Chrome)
- Type-check passes; the palette was not changed. The opening frozen at five moments
  at 1280 wide and one at phone width; the look on every section; every egg. Behavior:
  the cover shows 0.28 s after the pick, the theme changes at about 4.7 s and the
  cover is gone at about 5.4 s with nothing left behind; a press skips it in about
  0.6 s; every egg is aria-hidden, ignores the pointer and leaves nothing behind;
  reduced motion shows no opening and no egg. Eggs began at 17.4, 37.4 and 57.4 s. No
  page errors.

**Not verified**
- Real-time smoothness of the falling towers, Safari, Firefox, a real phone.

**Next**
- Push it if approved. The next theme in order is Edge of Eternities.

## Avatar: The Last Airbender: fire, earth, water and air opening, scroll look

The next theme in reverse release order. The club asked for a cinematic opening
that shows off fire, earth, water and air in that order. Approved and pushed.

**Done**
- The opening (about 4.8 s): four scenes of about a second each between cinema
  bars. Fire: flames surge up from the bottom and flicker, embers rise. Earth: the
  screen rumbles and rock pillars burst up through dust. Water: a great wave sweeps
  across, throwing spray. Air: wind spirals unwind and streaks race across. Then
  four glowing orbs, one for each element, spin together and merge into one light,
  and the page changes under it. A press or key skips it.
- The look: every section is a scroll panel with a framed double border and faint
  cloud swirls; a brush stroke under headings; red seal stamps for labels; a thin
  gold rim on buttons and cards. The officer cards show the set's commanders while
  it is picked.
- Eggs every 20 s: rising embers, pebbles tossed by a tremor, ripples, a gust of
  wind, the four orbs circling, and four-color Magic jokes. Hidden: the Konami code
  bursts all four elements, and the club mark three times shows the first night.
- Avatar is Nickelodeon's and Paramount's: everything is our own drawing of the
  elements as nature, with a plain word for each; no characters, emblems, marks,
  lettering in the show's style, logo or lines from its opening.

**Fixed along the way**
- The wave left a hard edge on the right while it swept; it now runs past both
  sides of the screen. The four orbs looked like dark-sided marbles; they glow
  evenly now.

**Checked** (dev build, headless Chrome)
- Type-check passes; the palette was not changed. The opening frozen at eight moments
  at 1280 wide and two at phone width; the look on every section; every egg.
  Behavior: the cover shows 0.37 s after the pick, the theme changes at about 5.2 s
  and the cover is gone at about 5.8 s with nothing left behind; a press skips it in
  about 0.65 s; every egg is aria-hidden, ignores the pointer and leaves nothing
  behind; reduced motion shows no opening and no egg. Eggs began at 17.4, 37.4 and
  57.4 s. No page errors.

**Not verified**
- Real-time smoothness (four scenes with many moving pieces), Safari, Firefox, a
  real phone.

**Next**
- Push it if approved. The next theme in order is Marvel's Spider-Man.

## Lorwyn Eclipsed: meadow look, eclipse opening, meadow eggs

The next theme in reverse release order, at the club's request. No other direction,
so the agent picked the ideas from the set's name (a fairy-tale meadow and an
eclipse). Approved and pushed.

**Done**
- The look: every section ends in a row of petal scallops and carries a faint leaf
  pattern; a leafy vine under headings; leaf-shaped labels and buttons; cards that
  glow softly at the edge. The officer cards show the set's commanders while it is
  picked.
- The opening (about 4.2 s): a meadow at midday; the moon slides over the sun, the
  sky and meadow turn to violet dusk, stars come out, the corona flares with a last
  bead of light, glowing lights rise from the grass, and the corona's flash changes
  the page. A press or key skips it.
- Eggs every 20 s: a glowing light that zips around with a trail, a moment of night
  ("Day becomes night."), drifting petals, creeping vines, a row of glowing
  mushrooms, and Magic-joke captions. Hidden: the Konami code makes a full eclipse,
  and the club mark three times shows the club's first night.
- All our own drawings; no set symbol, card art, logo or named characters.

**Fixed along the way**
- A thin brown ring of sun showed around the moon at full eclipse; the moon is now a
  touch larger, so only the corona shows.

**Checked** (dev build, headless Chrome)
- Type-check passes; the palette was not changed. The opening frozen at six moments at
  1280 wide and one at phone width; the look on every section; every egg. Behavior:
  the cover shows 0.37 s after the pick, the theme changes at about 4.6 s and the cover
  is gone at about 5.1 s with nothing left behind; a press skips it in about 0.6 s;
  every egg is aria-hidden, ignores the pointer and leaves nothing behind; reduced
  motion shows no opening and no egg. Eggs began at 17.4, 37.4 and 57.4 s. No page
  errors.

**Not verified**
- Real-time smoothness, Safari, Firefox, a real phone. The phone frame was taken
  before the moon fix.

**Next**
- Push it if approved. The next theme in order is Avatar: The Last Airbender.

## Secrets of Strixhaven: notebook look, owl-post opening, school eggs

The theme that was skipped by mistake, built now at the club's request, the day
before the final show and tell. Approved and pushed.

**Asked for**
- "Do Secrets of Strixhaven now." No other direction, so the agent picked the ideas
  (a school of magic) and showed them before pushing.

**Done**
- The look: every section is a page of ruled notebook paper with a red margin
  line; gold ink flourishes under headings; ribbon bookmarks for labels; plaque
  buttons with a gold rim; cards in a gold-leaf frame. The officer cards already
  show Strixhaven commanders while the set is picked.
- The opening (about 4.6 s): a moonlit sky over a castle skyline, an owl flies past,
  an envelope drops in, its wax seal cracks, the flap opens and the letter rises:
  "Welcome, new student." with the club's name and nights. Five colored sparks
  swirl in, the light fills the screen and the page changes. A press or key skips it.
- Eggs every 20 s: an owl, an ink blot, a fractal blooming from a corner, paint arcs,
  flying books, and a pop quiz with real Commander rules questions (100 cards, 40
  life, one copy of each card, 21 commander damage, the command zone). Hidden: the
  Konami code for finals-week fireworks, and the club mark three times for "office
  hours" built from the first night.
- All our own drawings; no set symbol, card art, logo, typeface or college names.

**Fixed along the way**
- The owl's first wings were pointed and read as a bat; they are rounded and
  feathered now. The letter showed through the envelope before the seal broke; it
  stays hidden until the flap opens. A stray glow sat beside the moon; removed.

**Checked** (dev build, headless Chrome)
- Type-check passes; the palette was not changed. The opening frozen at seven
  moments at 1280 wide and two at phone width; the look on every section; every
  egg. Behavior: the cover shows 0.35 s after the pick, the theme changes at about
  4.5 s and the cover is gone at about 5.2 s with nothing left behind; a press skips
  it in about 0.6 s; every egg is aria-hidden, ignores the pointer and leaves
  nothing behind; reduced motion shows no opening and no egg. Eggs began at 17.4,
  37.4 and 57.4 s. No page errors.

**Not verified**
- Real-time smoothness, Safari, Firefox, a real phone.

**Next**
- Push it if approved, then get ready for the show and tell. The next themes in
  order are Lorwyn Eclipsed and Avatar: The Last Airbender.

## Session summary: what we planned, asked for, decided and dropped

A long working session (Week 8 of 10). The detailed entries below, one per piece of
work, say exactly what was built and checked. This entry is the overview the
course asks for: what we set out to do, what we asked the agent for, what we
decided, and what we abandoned.

**Set out to do**
- Keep building the favorite-set themes, one set at a time in reverse date order,
  so the site feels made for Magic players. Marvel Super Heroes and Teenage Mutant
  Ninja Turtles were next after Star Trek, Reality Fracture and The Hobbit.
- Look into a custom web address now that the GitHub Student Developer Pack came
  through.

**Asked the agent for** (in order)
1. Make every theme's Easter eggs play every 20 seconds (they were 35 to 110
   seconds apart, so a short visit rarely showed one).
2. Whether the pack gives us a free domain, and whether "mtg" or "uwt" may be used
   in it.
3. Ideas for the Marvel theme before any code, then the build: a printed-comic page
   with the Spider-Verse feel, a cinematic opening from a comic's cover to its next
   page with a flash of light, and Thor's hammer following the mouse.
4. Officer pictures in "Who is at the table" that change to popular commanders from
   the set a visitor picks (Smaug, the Borg Queen, the Fantastic Four...).
5. The Ninja Turtles theme: ooze falling on four turtles that grow up, seen only as
   shadows; sewer pipes in the background; a spinning pizza box in place of the
   corner deck.
6. A rework of that opening from a frame of the cartoon: the camera low in the
   bottom-right corner, like a rat looking up at the shadows.
7. Fixes to it: only two of the four little shadows showed, the ooze was a dashed
   line instead of droplets, and the grown shadows looked like stick figures.
8. Which model is best for creative work. We switched the agent from Sonnet 5.5 to
   Opus 5.5 for the rest of the session.

**Decided**
- Eggs run on one shared 20-second beat for every theme (one constant).
- Crossover (Universes Beyond) card art may now show on officer cards while a
  visitor has that set picked. This reverses the earlier rule that left it out:
  that art belongs to other companies and the Fan Content Policy does not cover it.
  The club chose the risk; a footer notice now says so whenever such a set is shown.
- Where a request would copy another company's design, we drew our own instead and
  wrote it down, as with the Enterprise before: a plain hammer rather than Thor's;
  a nameless caped silhouette rather than any Marvel hero; and our own mutant turtles
  (shell, beak, a sewer prop each) rather than the show's four with their masks and
  signature weapons. The cartoon frame was used only for the camera angle.
- Every piece was shown with frames before it was pushed, and pushed only on the
  club's word.

**Abandoned or changed course**
- The custom domain. The pack's Namecheap offer would not verify our school email,
  so nothing was registered. Advice on names stands: neither "mtg" (a Wizards mark)
  nor "uw"/"uwt" (university marks) should go in a domain without permission, and
  the pack's .TECH and Name.com offers are still untried. The github.io address
  stays the official link.
- The first Ninja Turtles opening (a lit tunnel with four backlit fighters) was
  replaced the same day by the rat's-eye shot of shadows on a wall.
- The four ninja silhouettes with headbands and signature weapons, from that first
  version, were replaced before anything was pushed, because together they amounted
  to the show's characters.
- The dashed streams of ooze were replaced by falling droplets.
- Not done, because the club did not choose them: a pointer follower and a
  catchphrase for the Ninja Turtles theme.

**Shipped** (each pushed to main and checked on the live site afterwards)
- 6fc7726 eggs every 20 s; 9d99c2b Marvel Super Heroes; 9029cf1 set commanders on
  officer cards; c3c69d3 and 23f49dd the Ninja Turtles theme and its reworked
  opening; 8f12520 the opening's fixes.

**Where the moonshot stands** (against the assignment)
- Required pieces: a plan broken into phases (CLAUDE.md, "How we work"), the
  CLAUDE.md itself, this log, and the deployed site at
  https://rosiesuchoi.github.io/UWT_TheGathering/ are all in place.
- Still to do before the due date: prepare for the final show and tell; fill in the Artifact 5 portfolio card (title, link, a short
  reflection); submit the portfolio link on Canvas.
- Open questions for the club are listed under "Content still owed" in CLAUDE.md
  (the crossover art, the set list, the officers' favorite commanders and photos).

**Next**
- Secrets of Strixhaven was skipped by mistake (it comes between Marvel Super
  Heroes and Ninja Turtles in reverse release order), so it is next, then Lorwyn
  Eclipsed, Avatar: The Last Airbender and the rest. Or stop adding themes and
  polish for the show and tell. The phase list in CLAUDE.md is now up to date.

## Ninja Turtles opening: droplets, all four shadows, real figures

The club kept the rat's-eye viewpoint and asked for three fixes. Committed locally;
nothing is pushed.

**Done**
- All four little turtle shadows now show. Two of them had a broken transform (a
  mirror flip written inside the scale), so they were drawn behind the ledge.
- The curving dashed lines of ooze are gone. Glowing droplets shower down over each
  turtle instead: teardrops that stretch as they fall faster, flatten into a splat on
  the ledge, and glow. Nine per turtle, placed by a seeded random, so every run looks
  the same. The splats stay hidden until their drop lands.
- The grown shadows are proper figures now, not stick figures: a domed shell with a
  ridged rim and a stubby tail, a broad chest, a beaked head with a heavy brow, thick
  arms and legs, in action poses, still each with a sewer prop. They are our own
  mutant turtles; the club asked for "actual TMNT-like" shadows, and we kept them
  original (no masks, headbands or the four signature weapons), because those are
  exactly what make them the show's characters.

**Checked** (dev build, headless Chrome)
- Type-check passes. Figures drawn on a test sheet first and tuned once; the opening
  frozen at 0.6, 1.0, 1.25, 1.3, 1.45, 1.55, 1.75, 2.4 and 3.3 s at 1280 wide and at
  1.3 and 3.3 s at phone width.
- Behavior unchanged: cover 0.25 s after the pick, theme at about 4.7 s, gone at about
  5.2 s; a press skips in about 0.6 s; the pizza box spins; the shuffle works; leaving
  the theme removes the box; reduced motion shows nothing. No page errors.

**Not verified**
- Real-time smoothness of 36 falling drops with a glow filter on a slow phone.

## Ninja Turtles opening reworked: a rat's-eye view of shadows on a wall

The club sent a frame from the cartoon and asked for the opening to use that kind of
viewpoint: the camera low in the bottom-right corner, like a tiny rat looking up at a
shadow in the top-left. The frame was a reference for the angle only; nothing from it
is copied. Committed locally on top of the unpushed theme commit; nothing is pushed.

**Done**
- New shot: a cold blue brick wall seen from the floor. Its mortar lines, a pipe along
  it and the ledge's lip all run to a vanishing point far off to the left, so the wall
  towers over the camera; a pipe right in front of the camera is out of focus. The
  ledge's lip hides the turtles: only shadows show.
- The story in shadow: a drum's shadow tips over, glowing ooze pours and splits into
  four streams that land behind the lip, green light floods up the wall from the
  splash, four tiny turtle shadows shake, then stretch up the wall into four big
  shapes leaning toward the top left while the camera tilts up after them. Then the
  light floods the screen and the theme changes, as before.
- The grown shapes are now our own mutant turtles, each with a sewer prop (a
  skateboard, a pipe wrench, a plunger, a pizza box), with no masks, headbands or
  ninja weapons. The first version's four weapons and headbands together read as the
  show's four characters, so they were replaced before anything was pushed.

**Checked** (dev build, headless Chrome)
- Type-check passes. Frames frozen at 0.8, 1.5, 1.7, 1.9, 2.3, 2.4 and 3.3 s at 1280
  wide, and at 1.7 and 3.3 s at phone width (the phone row was tightened once so no
  shadow is cut off; the rightmost prop still touches the edge).
- Behavior unchanged: cover 0.25 s after the pick, theme at about 4.6 s, gone at about
  5.2 s; a press skips in about 0.6 s; the pizza box spins; the shuffle still works;
  leaving the theme removes the box; reduced motion shows nothing. No page errors.

**Not verified**
- Real-time smoothness, Safari, Firefox, a real phone.

## Teenage Mutant Ninja Turtles: ooze opening, sewer look, pizza box

Next theme in reverse date order. The club asked for a cinematic opening where
ooze spills into the sewer and falls on four turtles who grow up fast, seen only as
backlit shadows; sewer-pipe backgrounds; and a spinning pizza box in place of the
corner deck. Built on the set-commanders commit and committed locally; nothing is
pushed.

**Done**
- The opening (about 5 s): a sewer tunnel lit from behind. A drum tips and pours
  glowing ooze that splits into four streams onto four tiny turtles, a flash of
  green light, the shapes shake, and four black teenage silhouettes shoot up with a
  rim of backlight, each with a different weapon (staff, two short blades, a long
  blade, a chain of two sticks). The light floods the screen, the theme changes
  under it. A press or key skips it. Phones get a tighter version.
- The look: every section is a brick wall with pipes along the top and sides and a
  strip of ooze dripping off the bottom edge; headings with a dripping ooze bar,
  torn-tape labels, fat buttons that press down, cards in a cardboard pizza-box
  frame. The set's ambient rain streaks are turned off.
- The pizza box: a spinning 3D box in the corner in place of the deck. The deck is
  hidden at rest (new `setRestingHidden` on the deck) but still appears for the
  shuffle, and the cards go home onto the box. Leaving the theme brings it back.
- Eggs every 20 s: ooze drips, a throwing star that sticks into a card, a pizza slice
  with "Create a Food token.", a manhole cover with steam, a card marked MUTATED.
  Hidden: Konami code (pizza party) and the club mark three times (a caption built
  from the club's first night).

**Club decision to confirm**
- The turtles were generic silhouettes (shell, knotted headband, a weapon each). They
  were replaced the same day by our own mutant turtles with sewer props (see the entry
  above), because the four weapons and headbands together read as the show's four
  characters, which belong to Paramount and Nickelodeon. The club did not answer the earlier questions about a pointer follower or
  a catchphrase, so none was added and no "Cowabunga".

**Checked** (dev build, headless Chrome)
- Type-check and the contrast check pass (the palette was not changed).
- Opening frozen at seven moments at 1280 wide and three at phone width; frames of
  every section at 1280 and 375 wide; every egg. Behavior: the pizza box spins,
  ignores the pointer and sits where the deck rests; the shuffle still plays (the
  deck shows, then the box is back); the opening shows its cover 0.25 s after the pick
  and is gone at about 5.2 s with the theme applied and nothing left behind; a press
  skips it in about 0.6 s; leaving the theme removes the box; with reduced motion
  there is no opening, box or egg. Eggs began at 17.3, 37.3 and 57.3 s. No page
  errors.

**Not verified**
- Real-time smoothness and frame rate (the opening was checked frame by frame), the
  pizza box on a real phone, Safari, Firefox, a screen reader.
- Under reduced motion the normal deck stays (the box and eggs belong to the same
  code that reduced motion skips).
- The turtles' silhouettes were drawn by eye and tuned once; the club may want other
  stances.

**Next**
- Club's call on the silhouettes, then pushing this, or the next theme (Secrets of
  Strixhaven, skipped earlier by mistake; then Lorwyn Eclipsed, Avatar: The
  Last Airbender).

## Officer cards wear commanders from the picked set

The club asked that the "Who is at the table" pictures be popular commanders from
the set a visitor picks (Smaug for The Hobbit, the Borg Queen for Star Trek, the
Fantastic Four for Marvel Super Heroes, and so on). Built on the Marvel theme
commit and committed locally; nothing is pushed.

**Decision recorded**
- This reverses part of the earlier rule that left crossover (Universes Beyond)
  cards out: their art shows other companies' characters, which the Fan Content
  Policy does not cover. The club chose it anyway. It is still member profile
  pictures only; every artist stays credited, and a new footer notice says the
  Universes Beyond art belongs to other companies and the club is not affiliated
  with them (shown only while such a set is picked). The CLAUDE.md exception and
  the "content still owed" list record it, with how to take it back out.

**Done**
- scripts/fetch-set-art.mjs (`npm run set-art`): ten popular legendary creatures
  per set, hand-picked and then verified against Scryfall for that set and its
  Commander deck (14 sets, all 140 names checked out, none dropped), written to
  src/content/set-art/<code>.json.
- While a set is picked, each officer without a photo wears a commander from that
  set: the same one every time, different for each member. Examples seen: Gandalf,
  Thorin, Smaug and Bard (The Hobbit); Picard, Janeway, the Borg Queen and Seven
  of Nine (Star Trek); Doctor Doom, Galactus, The Fantastic Four and Iron Man
  (Marvel Super Heroes). Resetting brings the general stand-ins back. A member's
  own photo still wins, and the officer panel still edits the general stand-in.
- The binder's note names the set ("the pictures are commanders from The
  Hobbit..."), the footer credits list the shown cards, and the notice about other
  companies' art appears for the seven crossover sets only.
- Cost: nothing for a visitor who never picks a set; a pick downloads one ~5 kB
  list. The site still never calls Scryfall (0 API calls in every test).

**Checked** (dev build, headless Chrome)
- Type-check passes. All 14 sets plus "none": the four officer cards show that
  set's commanders, every image loads from cards.scryfall.io, the credits and note
  follow, the notice shows for exactly the seven crossover sets, and one list file
  loads per set. A live pick through the drop-down (with the opening) changes the
  pictures and the reset brings the old ones back. No page errors.
- Frames of the binder for The Hobbit, Star Trek and Marvel Super Heroes, and the
  footer with the notice.

**Not verified**
- Phone width of this change (the binder is unchanged), Safari, Firefox, a screen
  reader. After a reset the old pictures were still loading when I read them
  1.5 s later (names were right); not re-read.
- The picks are my choice of recognisable names; the club may prefer others (edit
  PICKS and run `npm run set-art`). Some Hobbit cards print their title inside the
  art, so the name shows twice.
- The club has not yet confirmed it is comfortable with the crossover art.

**Next**
- Club's call on the crossover art, then pushing this, or the next theme (Teenage
  Mutant Ninja Turtles).

## Marvel Super Heroes: printed-comic look, comic-cover opening, hammer

Next theme in reverse date order. The club asked for a comic-book page layout
and textures (the printed-comic feel, "almost 3D", like the Spider-Verse look),
a cinematic opening from a comic's cover to its next page with a flash of light,
and a hammer that follows the cursor. Built on the Easter-egg timing commit and
committed locally; nothing is pushed.

**Done**
- The look: every section is a printed panel (paper gutter, ink border, halftone
  dots fading toward a corner), headings with a hard offset shadow, yellow caption
  boxes for labels, thick-lined buttons that press in steps, and cards with an ink
  outline, a dot screen over the art and pink and cyan edges slightly out of
  register. The two corner chips are caption boxes too.
- The opening (about 4.2 s): a comic cover (our own drawing: skyline, a nameless
  caped silhouette, a card, the club's name and nights) pushes in between cinema
  bars, turns like a page to a spread of three panels, a flash of light, and the
  view falls into the page as the theme changes. A press or key skips it.
- The pointer: a plain hammer hangs from a strap on the cursor and swings behind
  it; a press pops a starburst. Mouse or pen only.
- Eggs every 20 s: sound-effect burst, speed lines with the silhouette and a
  shuddering card, a narrator caption with a Magic joke, a "VARIANT" halftone
  card. Hidden: Konami code (team-up) and the club mark pressed three times (an
  origin-story caption built from the club's first night).
- Recorded in CLAUDE.md. The footer's legal notice is unchanged.

**Club decision to confirm**
- The club asked for Thor's hammer. Marvel's hammer design is Marvel's, so we drew a
  plain generic hammer and never name it. The same line as the Enterprise in the
  Star Trek theme. If the club wants the real one it needs Marvel's permission.

**Checked** (dev build, headless Chrome over its debugging port)
- Type-check and the contrast check pass (the palette was not changed).
- Frames at 1280 and 375 wide of every section; the opening frozen at 1.0, 1.6,
  1.9, 2.1, 2.45, 2.9 and 3.25 s on desktop and a phone; every egg.
- Behavior: the hammer exists only while the theme is on, follows and swings
  (22 degrees while moving, level after 1.5 s of rest), ignores the pointer; a
  press makes a starburst that is gone within 0.5 s. All six eggs play, are
  aria-hidden and ignore the pointer, and leave nothing behind. The opening shows
  its cover 0.24 s after the pick, changes the theme at about 3.5 s and is gone at
  about 4.2 s, leaving no class or scroll change; a press skips it in about 0.6 s
  with the theme applied. With reduced motion there is no opening, hammer or egg
  even when one is requested.

**Fixed along the way**
- The table section lost its dark background under the dots (it paints it with a
  shorthand); its color is restored. The caption-box labels were unreadable on dark
  sections; they now force ink on gold.

**Not verified**
- Real-time smoothness and frame rate (frames were taken one at a time), the
  hammer on a real mouse, Safari, Firefox, a real phone, a screen reader.
- The look was tuned by eye; the dot screen was lightened once after the first look.

**Next**
- Club's call on the hammer, then, if wanted, the next theme (Teenage Mutant Ninja
  Turtles), or pushing this.

## Easter eggs every 20 seconds

The club asked for the eggs of the different sets to actually occur every 20
seconds (they were random, 35-110 s apart, so a short visit rarely showed one).

**Done**
- One shared beat, src/ui/extras/timing.ts: `EGG_EVERY_MS` = 20 s and
  `EGG_RETRY_MS` = 2 s. Star Trek, Reality Fracture and The Hobbit use it; the
  first egg comes 20 s after the theme loads, then one every 20 s. The choice
  of egg is still random and never the same twice in a row.
- If the moment is wrong (hidden tab, the shuffle playing, an officer editing, or a
  rift or other egg still on screen) the next look is 2 s later, so the beat is
  not lost for a whole cycle.
- Only these three sets have eggs so far; the other eleven have none to schedule.
  Any later theme should use the same two constants.

**Checked** (dev server, headless Chrome, no `?egg=` switch, 75 s per theme)
- Star Trek eggs began at 19.3, 39.3 and 59.3 s; The Hobbit at 19.3, 39.4 and
  59.4 s; Reality Fracture at 17.7, 37.7 and 57.7 s (measured from a few seconds
  before the theme finished loading, hence the offsets). Type-check passes.

**Not verified**
- Reduced motion still skips eggs (code path unchanged, not re-run today).
- How the 20 s beat feels in a long visit; the hidden-tab retry was reasoned
  about, not timed. If it feels like too much, change the one constant.

## Magic-coded: turn tracker and real-card details

The club asked for the site to feel "very magic coded" for real players. Step one
of that (the turn tracker and the card anatomy). Committed locally; not pushed.

**Done**
- A turn tracker, bottom left: "Turn 1", the current phase and eight pips. As you
  scroll the phase advances (Untap at the top, Upkeep at the table, Draw, Main
  phase 1 for the nights, Combat for the binder, Main phase 2 for events and
  Watch, End step at join, Cleanup at the footer). Themes recolor it; it hides
  during the shuffle and on its own is decoration (aria-hidden).
- Cards read like real cards: type lines such as "Land — Iruda Cafe",
  "Sorcery — Weekly", "Artifact — End of quarter", "Legendary Creature — President",
  "Legendary Enchantment — Club". Optional flavor text under the rules text
  and an "Illus. {artist}" credit on cards wearing Scryfall art, both only on
  cards wide enough to hold them.
- New optional data fields (`cardType`, `flavor`) added to events.json and club.json
  without touching the officers' wording; the Cards, Events and Club panels have
  fields for them. Flavor lines I wrote are jokes ("Never miss a land drop."), not
  club facts, and the club can change them in the panel.

**Checked** (dev server, headless Chrome and the browser pane)
- Type-check and production build pass.
- Frames at 1280 and 375 wide: tracker on every section, type lines, flavor and the
  credit on the right cards, nothing overflowing sideways; Reality Fracture and
  The Hobbit recolor the tracker. The shuffle still plays, hides the tracker and
  brings it back.

**Not verified**
- The new panel fields were type-checked but not opened with a (pretend) sign-in.
- Real-time smoothness, Safari, Firefox, a real phone, a screen reader.
- The type-line wording is mine; the club may want other card types.

**Next** (each shown for approval first)
- A Magic-vocabulary pass over the copy (before and after side by side), real-card
  Easter eggs, and Magic references per set theme (needs the club's input).
- Not pushed: this and the Secret Lair removal (8e9e42b).

## Club decisions: Secret Lair parked, Jace stays

**Decided** (the club)
- The club will offer all the sets in the list except Secret Lair for now. Secret
  Lair was removed from the picker, from sets.json and set-themes.json, and from the
  fetch script (the script says how to bring it back). 14 sets remain, in two groups
  (Magic sets, Universes Beyond). Every theme still passes the contrast check.
- Jace Beleren stays in Reality Fracture as drawn (our own silhouette, named in
  plain text). The club does not want more work on it.
- Direction for the site as a whole: it should feel "Magic coded", so real Magic
  players understand the references. Not started; a proposal is awaiting the
  club's choices.

## The Hobbit: handmade look, round door, quiet eggs

Next theme in reverse date order. The club asked to take a break after this one.
Built on top of the Reality Fracture commit, and pushed together with it (the set
picker and Star Trek had already been pushed).

**Done**
- A warm, handmade look: parchment pages with paper grain, sections with gently
  rolling hill edges over deep green, hand-drawn wavy underlines under headings,
  pill buttons, a rounder binder, and cards in a gold-and-brown wooden frame.
- The opening: a round green door in a hillside swings open on warm light, the
  scene zooms through the doorway, the light floods the screen, the theme changes
  under it, and the light fades on the new page (about 3 s). A press or key skips
  it. Nothing spins or transforms the real page, so phones get the same version.
- Quiet eggs: fireflies, a dragon's glow (light and a ripple, no dragon), a card
  catching the light, and a moonlit map of marks nobody can read. Hidden: the
  Konami code starts a shower of gold; the club mark pressed three times opens a
  small round door.
- All of it is our own drawing and generic (no names, quotes, real script or lore
  text); the club chose this over named characters. Recorded in CLAUDE.md.

**Checked** (dev build, headless Chrome driven over its debugging port, 1280 and
375 wide)
- Type-check and production build pass. The extras are lazy chunks: 5.2 kB
  (2.2 kB gzip) of script and 9.7 kB (3.2 kB gzip) of styles, loaded only with
  this theme.
- Real frames of the look on six sections, the whole opening (closed door, door
  opening, zoom through, light) at 1280 and 375, and every egg. Two eggs were too
  faint on a pale page (the dragon's glow used a blend mode that disappears on
  light backgrounds; the fireflies were small); both were strengthened and
  re-checked.
- Behavior, in the page: the cover appears within 26 ms of the pick while the page
  is still the club's colors; the theme changes about 2.4 s later; the cover is
  gone about 0.6 s after that. A press or key skips it; picking another set
  mid-opening ends it cleanly. After every path no class or transform is left, no
  egg, and the scroll position has not moved. Both hidden triggers work; leaving
  the theme stops everything; every egg is aria-hidden and ignores the pointer.
- Reduced motion: no door, the theme and the new look apply at once, and no egg
  plays even when one is requested.

**Not verified**
- Real-time smoothness and frame rate (frames were captured in sequence), Safari,
  Firefox, a real phone, a screen reader (all effects are aria-hidden).
- The eggs are rare by design, so a short visit may not show one.
- This theme and Reality Fracture were pushed together, after this was written
  (the set picker and Star Trek were already live). The club's
  other open questions stand (Reality Fracture's line, The Zeta Set, naming the
  crossover sets and a named character such as Jace), and the Friday flyer still
  shows the old venue address.

**Next**
- A break. Then, if wanted, the next theme back in time (Marvel Super Heroes), or
  pushing everything built so far.

## Reality Fracture: new look, portal, rifts, Jace

Next theme in reverse date order (Star Trek, then Reality Fracture, then The
Hobbit, and so on back in time). Built on top of the set-theme and Star Trek
commits (already pushed); pushed together with The Hobbit.

**Done**
- A new look, not only new colors: sections with jagged broken edges over a dark
  void, headings split into two ghost colors, "//" before labels, cut-corner
  buttons, cracks across card faces, hairline fractures instead of dots, and a
  faint network of cracks over the page.
- The opening: a fractured, spinning portal opens, the real page is spun into
  it, the theme changes while the page is gone, and the new design is pushed
  out (about 3.3 s; phones get the portal without the spinning page). A press or
  key skips it.
- Rifts: now and then a jagged window opens in a section and shows the ORIGINAL
  club design inside it, then heals itself shut and the new design is whole
  again. Done by placing a copy of the section, outside the themed page, over the
  section and animating a clip-path.
- Jace Beleren pops in and out at a screen edge with a short line. He is our own
  hooded silhouette, not official art (a Wizards character; see CLAUDE.md).
- Hidden eggs: headings flicker into alternate-reality lines now and then; the
  Konami code turns the colors inside out; pressing the club mark in the nav
  three times calls Jace.
- Shared theme rules (foil hue, card glow) are now scoped to the themed parts of
  the page, so a rift's copy is not touched by them. Recorded as a rule.

**Checked** (dev build, headless Chrome driven over its debugging port, 1280 and
375 wide)
- Type-check and production build pass. The extras are lazy chunks: 8.3 kB
  (3.4 kB gzip) of script and 8.5 kB (2.9 kB gzip) of styles, loaded only with
  this theme. Every theme still passes the contrast check; Star Trek's behavior
  test gives the same results as before.
- Real frames of the whole opening, the rift (opening, holding, stitching shut)
  on two sections, Jace, an alternate heading and the mirror, and the new look on
  six sections; at phone width the opening, a rift and Jace.
- Behavior, in the page: the portal appears within 26 ms of the pick; the theme
  changes about 1.8 s later; the cover is gone about 1.3 s after that. A press or
  key skips it; picking another set mid-spin ends it cleanly. After every path
  there is no transform on the page, no leftover class or pivot variable, no
  egg, and the scroll position has not moved. Leaving the theme stops the eggs
  and the Konami code. A rift's copy is aria-hidden, inert and ignores the
  pointer, shows the club's own purple (#4b2e83) rather than the theme's, and
  is removed afterwards. The brand-mark trigger calls Jace.
- Reduced motion: no portal, the new look applies at once as a still design, and
  no egg plays even when one is requested.
- My first look at the opening was confusing because my own test scrolled past
  the Table section and started the site's once-per-tab card-dealing cutscene
  underneath; the second and third captures disabled that and are the real ones.
  A test that seemed to show the Konami code failing was a flaw in the test (it
  typed during the opening, where any key skips it), not in the site.

**Not verified**
- Real-time smoothness. The page-spin transforms a very tall element; the frames
  look right and the timeline is as designed, but I did not measure frame rate or
  dropped frames, and an older phone or laptop could stutter (the skip, and the
  phone variant without the spin, are the mitigations). Safari, Firefox, a real
  phone, a screen reader (all effects are aria-hidden or inert).
- The Fan Content Policy and Wizards' terms on using a character's name were not
  read in full. Reality Fracture's story is newer than what I know, so the look
  is based on the set's name only, and its line (Magic-only or not) is still
  unconfirmed.
- The rifts and Jace are rare by design, so a short visit may not show them.
- This theme was pushed together with The Hobbit (the set picker and Star Trek
  were already live); the club's other open
  questions (The Zeta Set, naming the crossover sets) stand, and the Friday flyer
  still shows the old venue address.

**Next**
- Approval of this look, then The Hobbit.

## Star Trek opening and Easter eggs

The club held back the push of the set themes ("not yet") to work on them one at
a time, starting with Star Trek. Built on top of the set-theme commit and pushed
with it (4015e02) when the club asked to save progress.

**Done**
- When a visitor picks Star Trek, an opening plays: a starship glides in, jumps
  to warp, a white-blue flash fills the screen, the page changes to the Star Trek
  colors under it, a ring pops out, and the cover fades (about 2 seconds). A
  press or any key skips it; the page still changes.
- Four Easter eggs while the theme is on, now and then: warp streaks, red alert
  (the screen's edges pulse red three times), a card on screen shimmers away in a
  transporter beam and returns, and a Vulcan salute with "Live long and prosper."
- The starship is our own drawing and is not the Enterprise. The club asked for
  the Enterprise; that design is Paramount's, so I drew an arrowhead hull with
  twin engines instead (a first sketch came out too close to the real ship and
  was redrawn). No registry, insignia or logo. If the club wants the real one it
  needs Paramount's permission first. Recorded in CLAUDE.md.
- A general slot for this: src/ui/extras/<code>.ts, registered in themes.ts, loads
  (with its own CSS) only with that theme. The set picker plays an opening only
  for a pick made just now, not for a returning visitor's saved pick.
- Test switches: `?set=trk&intro` and `?set=trk&egg=warp|redalert|beam|vulcan`.

**Checked** (dev build, headless Chrome driven over its debugging port, 1280 and
375 wide)
- Type-check and production build pass. The extras are separate lazy chunks:
  about 5.3 kB (1.9 kB gzip) of script and 5.0 kB (1.6 kB gzip) of styles, loaded
  only with the Star Trek theme. The main bundle is unchanged (+0.05 kB).
- Real-time frames of the opening at both widths, and of each egg at 1280, looked
  at: ship, streaks, flash, ring, and the new colors behind. The sampled timeline
  showed the page changing just after the flash peaks and the cover gone about
  0.5 s later. A first version ran its own timers and drifted out of step with the
  animations (the page changed too early or too late when the page was busy); it
  now runs from the flash's own animation event, with safety timers so a hidden
  tab cannot leave the cover stuck.
- Behavior, in the page: the cover appears within 26 ms of the pick while the
  page is still the club's colors; the page changes about 1.4 s later; a press
  skips (page changed at once, cover gone in 0.2 s); a key skips; picking Avatar
  mid-opening ends it and leaves nothing behind; another set has no opening;
  reset is clean. Under reduced motion there is no cover, the theme applies at
  once and no egg plays even when one is requested.
- A bad first look fixed: the Vulcan salute's gold words were unreadable on the
  pale page; they now sit on a dark pill.

**Not verified**
- Real-time smoothness and frame rate (frames were captured in sequence, not
  measured for dropped frames), a real phone, Safari, Firefox, a screen reader
  (all the effects are aria-hidden; the picker already announces the change). The
  Vulcan salute uses an emoji, which looks different on each system.
- The eggs only fire every 45-110 s, so a visitor may not see them in a short
  visit. Not yet tried while an officer is editing (they are meant to stay off).
- The set themes were pushed later (4015e02) at the club's request, while they
  still needed the club's answers (Reality
  Fracture's line, The Zeta Set, naming crossover sets).

**Next**
- Approval of this look, then the next theme, one at a time. Both theme commits are
  still local.

## Favorite-set themes (integrations, step 3 of 3)

The third integration the club asked for: a visitor picks a favorite Magic set
and the site takes on its colors and mood. Built and committed locally, not
pushed (a push goes live).

**Done**
- A "Your favorite set" drop-down in the join section, grouped Magic sets /
  Universes Beyond / Secret Lair, with a reset button. The pick is kept in this
  browser only (`mtguwt:set`) and the page says so. Fifteen themes: the 14 paper
  sets released in the club's two-year window (7 in-universe, 7 crossovers) plus
  Secret Lair, included by decision (it is one 2019 Scryfall set whose drops
  cannot be date-filtered). Commander decks and Eternal sets ride with their
  parent set. Foundations falls just outside the range.
- Each theme is six colors and one of four motions (drift, shimmer, pulse,
  rain); everything else is derived (src/ui/themecolors.ts). A theme recolors
  the nav, the page and the footer, a fixed ambient light layer behind the
  text, the cards' foil hue and a hover glow. The officer panel keeps its own
  colors, the 3D deck, prize photos and the table's wood are not themed.
- `npm run sets` (one Scryfall /sets request, or a saved copy) writes
  sets.json; the line of each set is hand-written in the script because
  Scryfall has no Universes Beyond flag. `npm run contrast` checks WCAG AA.
  `?set=fin` previews a theme without saving it; `?set=none` the club colors.
- To make themes possible, brand colors that were written as hex and rgba in
  nine style files became tokens (new: --felt-hi, --felt-lo, --art-a, --art-b,
  --line, --line-2, --gold-lite). The default look was kept.
- CLAUDE.md (constraints, code map, rules, owed items) and README updated.

**Checked** (dev build; Chrome pane and headless Chrome, 1280 and 375 wide)
- Type-check and production build pass. Main bundle 188.4 -> 191.3 kB (69.0 ->
  70.0 kB gzip); styles 40.2 -> 44.6 kB (12.0 -> 12.7 gzip); the theme code is a
  separate 3.4 kB (1.4 kB gzip) chunk loaded only when a theme is shown.
- The default look after the token refactor against a screenshot from before:
  1.3% of pixels differ, none by more than 2 of 255 levels (color-mix rounding
  in shadows). The first comparison caught a real mistake of mine (the table's
  dashed ring had been mapped to the wrong gold); fixed with its own token and
  re-compared.
- Contrast: all 15 themes pass AA on 13 pairs each (lowest margin 5.79, the
  Ninja Turtles labels on the violet section; the club's own colors 7.47).
- Screenshots of every theme at 1280 x 900 and 375 x 812 for the hero, table,
  nights, members, events and join sections, looked at as contact sheets: all
  distinct, readable and cohesive. No sideways scroll in any theme at either
  width.
- Picker: choosing saves and applies; a reload restores it; reset clears it and
  returns focus to the drop-down; junk or unknown values in storage are ignored;
  the Down arrow on the focused drop-down picks and announces a set. A visitor
  who never picks downloads no theme code and the light layer stays hidden.
- Officer panel colors are identical with and without a theme.
- Motion: the effect runs normally (two looping animations), has none running
  under ?reduce-motion, and none on a 375-wide screen (still frame).

**Not verified**
- Frame rate in real time (the test pane is hidden; ?fps was not read) and
  Lighthouse (not re-run). The animations were confirmed to run through their
  computed styles, but I did not watch them move.
- Safari, Firefox, a real phone, a screen reader. The tints use CSS color-mix(),
  which current browsers support; an old browser would lose them.
- Returning visitors with a saved theme see the club colors for a moment
  before it loads (it loads after the page).
- The club has not confirmed: that Reality Fracture is a Magic-only set (its
  line is my guess; the set is newer than what I know), whether The Zeta Set
  belongs, or that naming the crossover sets in the picker is acceptable.
- The Friday flyer (and its Canva copy) still show the old venue address.

**Next**
- Approval to push step 3. Local-only commits waiting: the Phase 2 log entry.

## The Watch section (integrations, step 2 of 3)

The second of the three integrations the club asked for: replays, intros and
live streams. Approved and pushed (8efd62d, with the Phase 1 log commit). No remote commits
had arrived, so no rebase. Live after about 50 s: the page serves
index-CWZ3yF21.js, the nav has "Watch", the section shows its owed note, no
request to YouTube or Google, no console errors.

**Done**
- A new "Watch" section after Events, with a nav link: one big player and the
  club's videos as 5:7 cards under it. Videos stay on YouTube; the site stores
  only ids (videos.json) and the channel (club.json `stream`).
- Nothing from YouTube loads until a visitor presses play. The posters are our
  own drawing (no YouTube thumbnails, which would load from Google at page
  load). The player is made on the press, from youtube-nocookie.com, with
  referrerpolicy strict-origin-when-cross-origin (error 153 otherwise), and a
  plain "Open on YouTube" link sits beneath it.
- A video is hidden until its consent box is ticked. Web addresses are built
  only from checked ids (src/content/youtube.ts); the panel reads an id out of
  a pasted link and rejects anything else, and saving is blocked while a link
  is not recognized.
- Officer panel: a Videos tab (stream channel and next-stream words; add,
  remove, reorder videos; title, link, kind, date, card text, consent and
  captions boxes with plain warnings).
- With no videos and no channel the section shows a dashed "owed" note and
  fetches nothing from outside.
- CLAUDE.md, README.md updated (code map, rules, what is still owed).

**Checked** (dev build in the Chrome pane, 1280 and 375 wide)
- Type-check and production build pass. Main bundle 184.7 -> 188.4 kB (67.6 ->
  69.0 kB gzip); admin chunk 29.2 -> 33.4 kB; styles 38.2 -> 40.2 kB.
- Empty state: owed note, "Watch" link in the nav, no request to YouTube or
  Google (the only outside host is Scryfall's image host).
- With test data (a public YouTube test video, since removed): the consent box
  hides a video until ticked; an id is read from a youtu.be link with tracking
  text, and from embed, shorts and bare-id forms; javascript: links, another
  host, a short id and a quote-injection string are rejected; Save refuses with a
  plain message and makes no GitHub call.
- Pressing the poster (with the mouse, and with Enter on the focused button)
  makes the iframe with the right address, title and referrer policy, moves
  focus into it, and the real YouTube player played the video through the
  privacy host. A format-valid test channel made the "Watch live" card lead
  the row with its "Next stream" words and the live embed address.
- 375 wide: no sideways scroll, two cards per row (fixed after a first look
  showed one), poster fits.
- A fresh tab's console shows only Vite's debug lines. Earlier failed-connection
  lines in the long-lived test tab came from the YouTube player running inside
  this sandbox, not from the page.

**Not verified**
- A real YouTube channel (the live embed may need the plain-link fallback), a
  real panel save that includes videos, Lighthouse (not re-run; the page adds
  about 1.4 kB gzip and no request at load), Safari, Firefox, a real phone, a
  screen reader.
- The club still has to confirm: everyone on camera agreed, the venues allow
  filming, music in replays is cleared, intros are captioned, and a club-owned
  account runs the channel. None of that can be done in code.
- The Friday flyer (and its Canva copy) still show the old venue address; the
  club changed it in the panel.

**Next**
- Approval to push step 2. Then step 3 (favorite-set themes), with its own plan
  first. Local-only commits waiting: the Phase 1 log entry.

## Scryfall art for the binder (integrations, step 1 of 3)

The club asked for three integrations: Scryfall art on the member cards, a
video section, and favorite-set themes. This session was the first only.
Approved and pushed (b94def5). The first push was refused because two officer-panel
saves (events; club and nights) were on GitHub; they
touched other files, so the local commits were rebased onto them without a
conflict, rebuilt, and pushed with no force. Deploy took about 40 s; the live
page serves index-CbP2Zt30.js, the four officer cards load their art and
credits, 0 requests to api.scryfall.com, no console errors.
Found while rebasing: the club changed the Friday venue address in the panel
(now 5316 Orchard St W, University Place, WA 98467). The Friday flyer and its
Canva copy still show the old address; waiting on the club to confirm.

**Done**
- Member cards in the binder now wear stand-in commander art from Scryfall
  when the member has no photo. The four officers have Lyra Dawnbringer,
  Ulamog (the Ceaseless Hunger), Kruphix (God of Horizons) and Nekusar (the
  Mindrazer). No card CSS was changed; the picture fills the existing art box.
- `npm run art` (scripts/fetch-commander-art.mjs) builds
  src/content/commander-art.json: 37 famous mythic legendary creatures, from a
  hand-picked list that the script checks against Scryfall (legendary
  creature, mythic in some printing, legal in Commander, in paper, earliest
  non-promo, non-Secret-Lair printing). The club approved the list after
  seeing every card at the real art-box shape; cards 31 (Mondrak, an abstract
  pattern) and 32 (Elesh Norn, Mother of Machines, a grayscale sketch) were
  dropped, and Rhys the Redeemed was dropped earlier because his only mythic
  printing is from the Avatar crossover set.
- Why a hand-picked list: Scryfall's EDHREC order counts play in the 99, not as
  a commander, so it put Ragavan above Atraxa and surfaced obscure cards.
- The site makes no Scryfall API calls. Visitors' browsers load only the
  pictures (cards.scryfall.io). Each member's `art` record is stored in
  members.json so a picture never changes by itself; a member without one gets
  a stable pick from the pool (hash of the name).
- Officer panel: each member shows their stand-in card with a "Different
  picture" button; "Add a member" gives a random free card.
- Footer: a collapsed "Card art credits" list (card, artist, set, link to its
  Scryfall page) that follows the panel's live preview, and the legal notice now
  names Wizards as the owner of the Magic trademark. The binder's note says the
  pictures are stand-ins, not anyone's favorite.
- CLAUDE.md records the second art exception (member profile pictures only, no
  crossover cards), the code map entries and the script rules. README mentions
  `npm run art`.

**Checked** (dev build, Chrome pane, 1280 and 375 wide)
- Type-check and production build pass. Main bundle 169.4 -> 184.7 kB (62.6 ->
  67.6 kB gzip): the pool is about +5 kB gzip.
- The page made 4 image requests to cards.scryfall.io and none to
  api.scryfall.com. Layout shift 0. Art boxes are 163 x 131 px at 1280 wide.
- A picture that fails to load falls back to the card's drawing (forced with an
  error event). Alt text reads "Art of {card} by {artist}".
- Panel (against a pretend GitHub, fake token): "Different picture" changed a
  card and the footer credit; "Add a member" gave a new member a free card; the
  art control fits at 375 wide. A real reload put everything back.
- Binder page turn works, both under reduced motion and animated (the animated
  turn needed extra frame captures because the pane is hidden). No console
  errors. No sideways scroll at 375.

**Not verified**
- A real save from the panel with a changed `art` (the save path is the
  existing members.json commit; not run this time), a real phone, Safari,
  Firefox, a screen reader.
- Scryfall's image terms and Wizards' Fan Content Policy were only checked
  through search summaries, not read in full. The club should read both before
  this goes live, in particular the rule about cropped art and artist credit
  (we show a text credit) and the policy's position on card art.
- An early run of the script hit HTTP 429 (too many requests in a short time).
  It stopped as designed and was not retried; the pause is now 500 ms.

**Next**
- Approval to push step 1. Then step 2 (video section) and step 3 (favorite-set
  themes), each with its own plan first.

## The table and the shuffle cutscene

**Done**
- Friday event flyer for the club's event page (its photo slot asks for a
  2:1 image, 2000 x 1000 px recommended, with faces and text near the
  centre). Source: design/flyer/friday.html; picture:
  design/flyer/friday-flyer.png (2000 x 1000). Top Deck look on the lit table
  from concept B: huge Anton "FRIDAY", "Commander night" in the Friday teal,
  the site's own cards (Friday 003/100, Raffle 005/100, the foil 100/100) and
  card backs, 40-life scribble, gold raffle seal. Everything that matters
  sits in the middle 1000 px, so a square crop keeps it. Facts only from
  club.json: Fridays 6 PM, Silver King Games & Hobby with its address, the
  weekly raffle, the Discord link. No date, price or "newcomers welcome"
  claims. Inspiration from Awwwards' typography picks: oversized type, an
  accent word, dark lamp-lit scenes. Not pushed (not part of the site).
  Re-render: Chrome headless, command at the bottom of friday.html.
  - Revised at the club's request: cards, Discord link and the 40 life
    totals removed; calmer full-bleed design (felt-purple gradient, grain,
    faint club mark, left-aligned type). Added a QR code (design/flyer/qr.svg)
    for https://rosiesuchoi.github.io/UWT_TheGathering. Decoded from the
    rendered PNG with a QR reader: it returns exactly that address. If the
    site moves to a custom domain, remake qr.svg and the PNG.
    The printed web address under the QR was then removed at the club's
    request; the QR alone remains.
  - Also removed the "UW Tacoma Commander club" line. Pushed into the
    club's Canva account as an editable design (text, QR and background
    separated by Canva's layer tool): "MTG @ UWT - Friday Commander Night
    flyer". Canva swapped some fonts, so it is close to, not identical to,
    friday-flyer.png (which stays the master).
  - Optional in-joke version (design/flyer/friday-memes.html and
    friday-flyer-memes.png): two small touches in faint fine print. "No
    take-backs. Mulligans negotiable. Politics encouraged." and "*Sadly,
    not a Black Lotus." after the raffle's "with prizes". Words only, no
    card art. The clean flyer remains the default; the Canva copy is the
    clean one.
  - Added the club's accessibility notice to the main flyer (two small
    lines under the details, with mtgclub@uw.edu). The club's wording had
    "it's"; the flyer says "its", the correct word. The notice is not on the
    in-joke version. QR re-checked: still decodes. The Canva design was
    updated in place with the same notice (as an editable text box; Canva
    cannot bold just the email, and uses its own font for that box).
- Club asked for the entire site to be editable, including text, so the
  site can be handed to other members who do not code. Built it; approved
  and pushed (commit 1fe09e4). The deploy run succeeded; the live page serves
  the same bundle as a local build, the panel chunk loads (200), and the
  page carries the panel-only words.
  - Audit: before this, 12 headings and paragraphs, members, the club and
    nights were editable. Not editable: the labels, buttons, menu and footer
    words, events, the words on the table's cards, the page title, member
    photos.
  - Now editable: 26 more words typed on the page (labels, the Commander
    facts' captions, footer headings); 16 words inside links and buttons
    (menu, Discord buttons, replay, the table's handwriting, footer links),
    edited in a "Buttons and links" tab because typing in a link would follow
    it; events (title, description, date, owed list, card words); the words
    on the club, members and visitor cards (new cards.json); the browser tab
    title and search description (club.json, written into the page HTML at
    build time by a small Vite plugin so search engines see it); member
    photos (picked, shrunk to 720 px WebP in the browser, uploaded in the
    same commit as a binary blob).
  - The bar now has one "Edit details" button that opens a panel with five
    tabs, so the phone bar stays small (about 18% of the screen at 375x812).
  - Handing on: found and checked in GitHub's documentation that a
    fine-grained token cannot reach a repository owned by someone else's
    personal account. Invited officers therefore use a classic token with
    `public_repo`; the sign-in box now offers both routes. The README says
    how the owner adds and removes officers. Moving the repository into a
    GitHub organization would give every officer the safer token but
    changes the public address; left for the club to decide.
  - Not editable on purpose: the legal notice (fan content rules), the
    Commander facts' numbers (the count-up animation owns them), and adding
    or removing a night or event (the table fits exactly two of each).
  - Checked in the browser against a pretend GitHub (every call stubbed):
    26 words inline and 16 in the panel; edits in every tab appear on the
    page as typed (event date and cleared owed tag, button words, tab
    title); one save sent one commit with five JSON files plus the photo as
    a blob (webp, base64), nothing forced; a text file as a "photo" is
    refused with a plain message; sign-in box shows both token routes;
    a visitor's page loads no panel code and has nothing editable; no sideways
    scroll at 375 wide. Production build passes type-check.
  - Not checked: a real save with a photo or a classic token, a real phone,
    Safari and Firefox, a screen reader. Whether a classic token's `public_repo`
    scope is enough for a collaborator to write through the git data API is
    expected from GitHub's docs but not run here.
- Club approved the hero. Built the second Phase 5 section: the table.
  - The Pod Night table from the mockup: felt, four seats, swaying lamp,
    pulsing open seat with its Discord button, and seven cards that each
    jump to their section. Cards lift and straighten when pointed at.
  - The seven cards come from a new content file (cards.ts) that builds
    them out of club.json and events.json.
  - The shuffle cutscene, in three.js. Clicking the hero card dims the
    screen; the corner deck flies to the middle, riffles twice (splits into
    two piles and interleaves), then deals seven cards that fly to their
    exact spots on the table. Each 3D card turns edge-on as it lands and the
    real card flips in face up. The deck then returns to its corner.
  - Click or Escape skips it. Reduced motion skips it entirely. If 3D has
    not loaded, the cards flip in without the deck. Scrolling to the table
    instead of clicking also flips the cards in.
- Check, in a real browser at 1280 and 375 wide: build and type-check pass;
  no console errors; the cutscene runs start to finish and ends with all
  seven cards visible, the overlay gone and focus on the table; skipping by
  Escape and by click both end in the same clean state; paused frames show
  the split and the riffle; cards land on their mats; phone layout holds.
- Not confirmed: real-time speed and smoothness (the pane was hidden, so
  frames only advanced on capture). In two captures the first frame after a
  page load came out blank; a third capture of the same moment and a check
  of the page state were normal, so this looks like a capture artifact, but
  it is worth watching for a flash when the card is clicked.
- Not built: scrolling from the top does not scrub through the shuffle as
  the mockup note promised. It flips the cards in instead. Candidate for
  Phase 6.

- Club approved the table. Built the third Phase 5 section: the club.
  - The club card at full size with pointer tilt, the introduction, a dashed
    "owed" box where the officers' blurb will go (filled automatically once
    club.json has a blurb), and the four Commander facts.
  - Scroll reveal: the card arrives turned and lands face up, the text rises
    in line by line, and the four numbers count up from zero.
  - New shared helpers (motion.ts, motion.css) that the remaining sections
    will reuse, plus a slow drift on the dotted paper for depth.
- Check, in a real browser at 1280 and 375 wide: build and type-check pass,
  no console errors, no sideways scroll, the reveal looks right at its
  start, middle and end, the counters finish on 100, 1, 4 and 40, and the
  phone layout matches the mockup. Real-time feel still not watched.

- Club approved the club section. Built the fourth Phase 5 section: nights.
  - One block per night, generated from club.json: the night's card with
    pointer tilt, day, time, venue, address and an "Open in Maps" link (a
    map search for the venue, opening in a new tab).
  - Each address shows a "confirm" tag until addressConfirmed is set to true
    in club.json.
  - Reveal: the section darkens as it arrives, and the two cards come in
    from opposite sides.
- Check, in a real browser at 1280 and 375 wide: build and type-check pass,
  no console errors, no sideways scroll, both blocks render with the right
  venue and map link, the reveal looks right mid-way and at rest. The map
  links were checked for the right address text but not opened.

- Club approved the nights section. Built the fifth Phase 5 section: members.
  - A binder page of foil cards built from members.json, with the last
    pocket left open for the visitor (it links to the join section).
  - members.json is still empty, so the binder shows eight placeholder cards
    and a "Placeholder cards" tag. Both disappear on their own once the file
    has real entries.
  - A member's card takes the first color of their favorite commander, shows
    several colors as a split pip, and uses their photo if one is given.
  - Arrival: the page rises in and the cards drop into their pockets one by
    one. Foil is faint at rest and brightens under the pointer.
- Check, in a real browser at 1280 and 375 wide: build and type-check pass,
  no console errors, no sideways scroll, placeholders render in a 3 by 3
  page. Real entries were tested with four temporary test members (one
  color, two colors, five colors, no colors, and one very long name): cards,
  tones, split pips and the open pocket all rendered, long text clipped
  cleanly, and the placeholder note went away. The test entries were removed
  and members.json is back to empty. Member photos were not tested, since
  there are none yet.
- Not built: clicking a member card to flip it, which the mockup note
  mentioned. There is nothing extra to show on the back yet. Needs a
  decision from the club on what goes there.

- Club approved the members section. Built the sixth Phase 5 section: events.
  - The raffle and giveaway cards in a loose pile with the gold-framed rare
    on top, beside one entry per event built from events.json.
  - Each entry names what the club still owes ("prizes and how to enter:
    owed", "date: owed"). Those tags follow the `owed` list in events.json
    and vanish as it empties; a `date` shows in bold once set.
  - Arrival: the raffle card lands, the giveaway drops on top, and a gold
    flash marks the rare.
- Check, in a real browser: build and type-check pass, no console errors, no
  sideways scroll at 1280 or 375 wide; at 1280 the pile, both entries and
  the owed tags look right mid-reveal and at rest. At 375 the pile was
  checked by measurement only (it sits inside the screen with room to
  spare); the text below it was seen and reads correctly.

- Club approved the events section. Built the last Phase 5 section: join.
  - The visitor's foil card (100/100, "Your name here") on a gold block,
    rocking when idle and following the pointer, beside the invitation, the
    Discord button and a recap of the nights read from club.json.
  - Removed the last "Phase 5" placeholder notes; every section is now real.
- Check, in a real browser at 1280 and 375 wide: build and type-check pass,
  no console errors, no sideways scroll, the card, recap and Discord link
  are right, and both layouts match the mockup. The phone view of the
  events pile was also seen this time and looks right.
- Set the project up on GitHub at the club's request: added a README,
  connected the repository as `origin` and pushed `main`. Before pushing,
  removed a local folder path from this log and from an early preview
  config, including from earlier commits, since the repository may be
  public.

- Club approved the join section, completing Phase 5. Started Phase 6
  (motion and 3D polish). First pass:
  - Scrolling plays the shuffle. The first time a visitor scrolls from the
    top into the table, the cutscene plays by itself, a little faster than
    the clicked version. Once per browser tab. Trying to scroll on skips
    it, as do click and Escape. It does not start when the visitor arrived
    part-way down the page or clicked a link that travels past the table.
  - A "N / 7 played" counter under the corner deck that follows the section
    on screen (0, 1, 3, 4, 6, 7). Wide screens only.
  - The 3D deck now has rounded card corners, a border that follows them,
    and a soft shadow so it sits on the page.
  - The table responds to the pointer: the lamp drifts toward it and the
    table leans a few degrees. It lies flat during the cutscene.
  - The hero card gives slightly under the click.
- Check, in a real browser: build and type-check pass, no console errors.
  At 1280 wide: scrolling into the table started the shuffle and it ran to a
  clean end; a second visit in the same tab flipped the cards in instead; a
  nav link that travels past the table did not start it; an early wheel
  event was ignored and a later one skipped; the counter read 0, 0, 1, 3, 4,
  6, 7, 7 going down and followed back up; the table's lean and the lamp's
  drift both responded to a pointer. At 375 wide: no sideways scroll and the
  counter is hidden. Still not watched at real speed, and frame rate is
  still unmeasured (Phase 7).
- Phase 6 work is committed locally and not yet pushed; it goes to GitHub
  when approved.

- Club approved the Phase 6 pass; pushed it. Ran Phase 7 (QA). Everything
  below was measured, on the production build unless noted.

  **Lighthouse** (headless Chrome on the development laptop, three runs
  each, performance / accessibility / best practices / SEO):
  - Phone preset (slow 4G, CPU slowed 4x): start 87 / 96 / 100 / 91, end
    99-100 / 100 / 100 / 100. First paint 1.3-1.4 s, largest paint 3.4 s ->
    1.3-1.4 s, main thread blocked 250 ms -> 30-110 ms, layout shift 0,
    page weight 373 -> 219 KiB.
  - Desktop preset: start 99 / 100 / 100 / 91, end 94-96 / 100 / 100 / 100.
    First and largest paint 0.3-0.4 s, blocked 160-200 ms, layout shift 0,
    page weight 360 KiB.
  - The desktop performance number fell a few points while paint times
    improved (largest paint 0.8 s -> 0.4 s). The page now paints earlier, so
    more of the unchanged startup work is counted as "after first paint".
  - The phone score describes the first load before any touch. three.js
    then loads on the first touch, and that cost is not in the score.

  **Fixed because of QA**
  - Headline painted late on phones: its fade-in hid it for most of a
    second. It now rises without fading.
  - three.js startup blocked slow phones for about a second after the page
    appeared. Phones now load it on first touch.
  - Bug: after a full, unskipped shuffle the corner deck never returned to
    rest. It stopped swaying and turning, and redrew every frame.
  - Accessibility: the hero card's accessible name did not include its
    visible text; the home link had no name on phones.
  - Reduced motion left staggered pieces appearing late; delays now zero.
  - The scene now draws only when something changed.
  - Styles 23 -> 9.6 kB compressed (Latin-only display fonts). Added
    robots.txt. The hero hint no longer wraps at tablet width.

  **Layout** at 320, 375, 768, 1024, 1280 and 1440 wide, every section
  revealed: no sideways scroll, nothing sticking out, no clipped text.
  Smallest text 11 px (the small capital labels).

  **Reduced motion** (forced with ?reduce-motion; the system setting could
  not be changed in the test browser): no hidden content, table shown at
  once and flat, the hero card goes to the table with no cutscene and focus
  lands there, the 3D scene drew once and then stayed still.

  **Keyboard and structure**: 27 focusable elements, all named; tab order
  follows the page; one h1, then h2 and h3 with no skipped level; one each
  of header, nav, main, footer; no duplicate ids; all 7 external links open
  safely in a new tab.

  **3D cost** (dev build, this laptop's real graphics card): three.js
  starts in about 63 ms (load 43, canvas 18, deck 2.5). One frame is 45
  draw calls and 2,026 triangles. Resting on a phone-sized screen: 0 frames
  drawn over 180 ticks.

  **Links**: both map links answer. The Discord invite is valid but
  EXPIRES before the show and tell.

  **Not measured**
  - Frame rate during the shuffle and while scrolling. The test browser
    pane was hidden, so frames only advanced on capture. Use ?fps on a real
    screen.
  - Any real phone or tablet. Phone results are emulation on a laptop.
  - Browsers other than Chrome (Safari and Firefox untested).
  - A real screen reader. Names and structure were checked by tools only.
  - The site with JavaScript off. Headings and text are in the page, but
    cards, nights, members and events are built by script.

- Club approved the QA pass; pushed it. Started Phase 8 (deploy).
  - Added .github/workflows/deploy.yml: on every push to main, GitHub
    builds the site and publishes it to GitHub Pages. It can also be run by
    hand from the Actions tab.
  - Checked before pushing it: a fresh clone of the repository installs and
    builds with nothing but the committed files; the lockfile includes the
    Linux builds of the native tools the build machine needs; all 79 file
    references in the source match their file names exactly, including
    letter case (the build machine is Linux, where case matters); and the
    build, served from a /UWT_TheGathering/ sub-address like the one Pages
    uses, loads every file from under that address with no errors.
  - NOT LIVE YET. The repository is private, and GitHub Pages on a free
    account only publishes public repositories. Two settings on GitHub are
    needed, and only the repository owner can change them: make the
    repository public (or confirm the account has GitHub Pro), and set
    Settings > Pages > Source to "GitHub Actions". Until then the workflow's
    deploy step fails; the first push of the workflow will show one failed
    run.
  - Not verified: the workflow itself has not been seen running. The
    repository is private, so its Actions results cannot be read from here.
  - Noted for the owner before going public: every commit carries the
    author's email address, which becomes visible in a public repository.
    No local paths or personal details are in the files or their history.

- Owner decided to deploy through Vercel instead of GitHub Pages. The
  repository was still private when checked, and it can stay private.
  - Removed .github/workflows/deploy.yml. It never ran successfully and
    would have kept failing on every push.
  - Added vercel.json: build with `npm run build`, publish dist/, and cache
    the hashed files in /assets/ for a year.
  - NOT LIVE YET. This machine is not signed in to Vercel, so the project
    has to be created by the owner: sign in at vercel.com with GitHub,
    import the repository, name the project, deploy.
  - Checked: mtguwt.vercel.app is unclaimed, so a project named `mtguwt`
    should get that address.
  - Not verified: a build on Vercel. The same build command passed from a
    fresh clone on this machine.

- Owner imported the repository into Vercel as project `mtguwt`. Their
  screenshot shows a production deployment marked Ready, built in 7 seconds
  with 2 build warnings (not seen from here).
  - NOT REACHABLE BY THE PUBLIC YET. Checked from this machine:
    mtgforuwt.com, the domain attached to the project, does not resolve and
    the .com registry has no record of it; mtguwt.vercel.app returns "not
    found"; the two generated addresses redirect to a Vercel sign-in.
  - The deployment in the screenshot was built from the commit before the
    switch to Vercel and is marked "Stale", so the newest push may not have
    deployed. The pages are identical; only vercel.json (cache settings) is
    missing from it.
  - Not verified: anything on the live site. No public address worked.

- Owner added mtguwt.vercel.app to the project. THE SITE IS LIVE at
  https://mtguwt.vercel.app. Checked there, in Chrome:
  - The page, styles, scripts, fonts, favicon and robots.txt all load
    (12 files, none failing), over HTTPS, with no console errors. The page
    was ready in about 0.2 s on this connection.
  - The live files have the same fingerprinted names as a fresh local
    build, so the pages match the repository.
  - At 1024 wide: clicking the hero card played the whole shuffle in real
    time (riffle, deal, deck home) and ended with all seven cards on the
    table, the overlay gone and focus on the table.
  - At 375 wide: no sideways scroll, the menu button shows, three.js is not
    loaded until the first scroll and is loaded after it.
  - With ?reduce-motion: the hero card goes straight to the table, no
    cutscene, no hidden cards.
  - One phone-size capture taken right after load showed the hero part-way
    through its entrance (headline in, card fan not yet). The next capture
    was complete. Same capture quirk as before, but it has still not been
    ruled out on a real phone.
  - Not checked on the live site: a real phone, Safari, Firefox, frame rate.

- Pushes never reached the Vercel site. The live build there stayed the one
  from the import; five pushes after it (including an empty test commit
  with no co-author line) did not appear. Cause not found: the Vercel
  dashboard cannot be read from this machine.
- Owner made the repository public and decided to go back to GitHub Pages.
  THE SITE IS LIVE at https://rosiesuchoi.github.io/UWT_TheGathering/.
  - Removed vercel.json. Restored .github/workflows/deploy.yml in a
    different form: it builds the site and force-pushes dist/ to a
    `gh-pages` branch, which needs no settings change on GitHub. Pushing
    that branch for the first time turned Pages on by itself; the site
    answered about 30 seconds later.
  - The earlier Pages run can now be read: on GitHub's Linux machine the
    install and the build both passed. Only its publish step failed,
    because Pages was off then.
- New Discord invite from the club: https://discord.gg/kbevMqAuxD. Checked
  with Discord: valid, never expires, same server as the old one ("UW the
  Gathering"). Replaced in club.json and in the design mockup.
- Checked after the push (commit 2a34ec5):
  - The "Deploy site" run on GitHub succeeded in under a minute and
    replaced the gh-pages branch; the Pages build after it succeeded.
  - On https://rosiesuchoi.github.io/UWT_TheGathering/ in Chrome: all 12
    files load from under that address over HTTPS, no console errors, all
    four fonts load, all five Discord links point to the new invite, and
    clicking the hero card played the whole shuffle and ended with seven
    cards on the table and focus on the table.
  - Surprise: the Vercel copy at https://mtguwt.vercel.app picked up this
    push too and serves the same build with the new invite. It had ignored
    every push while the repository was private. So both addresses are
    live and both update on push.
  - Not checked on either address: a real phone, Safari, Firefox, frame
    rate.

- Club asked for three additions. Built the first group; NOT PUSHED, so the
  live site does not have it yet.
  - Officers: Rosie Choi (President), Jeremiah Celestra (Vice President),
    Jacob Caperon (Secretary), Emmet Meenk (Treasurer) are in members.json.
    No commanders, colors or photos were given, so each card says
    "Favorite commander: to be announced" and the section shows an "Owed"
    note.
  - Sign your card: a form in the join section takes a name. It then shows
    on the hero card, the table's open-seat card, the join card, and as a
    foil "Member" card in the binder where the open pocket was. The name is
    saved in that browser only, because the site has no server, and the
    form says so. "Take my name off" clears it.
  - Binder pages: nine pockets a page (six on a phone), with a page of
    spare sleeves after the last member. Drag a page to turn it: the outer
    columns curl up first and the page hinges at the rings; let go and it
    falls over or drops back. "Page back" and "Next page" buttons do the
    same.
  - Checked in Chrome on the dev server: type-check and build pass; no
    console errors; the folded layout matches the resting grid exactly at
    the start of a turn; long drag turns, slow short drag falls back, drag
    right turns back, a drag on the last page and an up-down drag do
    nothing; reading order is back to President, Vice President, Secretary,
    Treasurer after a turn; the name survives a reload and clears; at 375
    wide after a reload there are six pockets a page and no sideways
    scroll; with ?reduce-motion pages swap at once.
  - Not checked: the feel of a real drag by hand or by touch. Every drag
    was scripted, and the frames I saw were single captures. Not checked on
    a real phone, Safari or Firefox.
  - Not built: the 3D prize box. The photo the club sent is the official
    product box, with Wizards and Fallout logos and card art, which this
    project's own rules exclude. One photo also shows only the front.
    Waiting on the club's decision (see CLAUDE.md, phase 9).

- Club approved the binder, officers and sign-your-card work. Pushed; the
  deploy run succeeded and the live site serves it. A scripted drag turned
  a page on the live site.
- Club chose an original drawing for the prize box. Built it; NOT PUSHED.
  - In the giveaway entry of "Two ways to win": a box 1 wide, 1.4 tall and
    0.44 deep with six drawn sides. Front: "Commander deck", three color
    dots (dusk, grove, tide), an original moth, "Mutant Menace", the club
    mark. Back: what the prize is, from events.json, and "Date to be
    announced". Spines, top and base carry the name, the mark, and a line
    saying it is our drawing and not the real packaging.
  - Drag spins it (and tips it, with a mouse); a flick coasts; left alone
    it turns slowly; "Turn the box" turns it a quarter. Each side darkens
    as it turns from the light and the floor shadow narrows side-on.
  - Built with CSS 3D from page elements, not three.js: sharp lettering,
    no extra download, almost no cost on a phone.
  - Checked in Chrome on the dev server: type-check passes, no console
    errors; all six sides seen by scripted drags; no drift when held and
    released; idle turn measured at 16 degrees a second, starting 3.5 s
    after the last touch; the button lands on exact quarter turns; nothing
    moves while the section is marked off screen; at 375 wide the box sits
    centered under the text, a touch drag spins without tipping, and there
    is no sideways scroll; with ?reduce-motion there is no idle turn and
    no coast, and the button and drag still work.
  - Not checked: the feel of a real drag by hand or touch (all scripted),
    a real phone, Safari, Firefox.

- Club approved the prize box. Pushed; the deploy run succeeded and the
  live site serves it. On the live site all six sides are present, no
  files fail, there are no console errors, and a scripted drag turned the
  box to its spine.

- Club sent six photos of the real Mutant Menace box and asked for the
  real box as the 3D model, with the background removed. Built it; NOT
  PUSHED. This lifts the no-official-art rule for this one prize, by the
  club's decision (see CLAUDE.md, Constraints).
  - Each side was cut out of its photo and squared up from its four
    corners, which removes the desk, keyboard and everything else. Corners
    were placed by eye from close-ups and checked on a sheet of all six
    results. Saved as WebP in public/prizes/mutant-menace/: 900 px wide for
    the large sides, about 220 KB in total.
  - The box now has the real proportions: 1 wide, 0.78 tall, 0.24 deep. It
    is wider than tall, so it sits under the giveaway text, not beside it.
  - The photos are fetched only when the box nears the screen, so they add
    nothing to the first load.
  - The drawn box is still in the code as the look for a prize without
    photos. The caption now reads "The real box."
  - Footer: added that Fallout and related logos belong to Bethesda and
    that the club is not affiliated with either company.
  - Checked in Chrome on the dev server: type-check passes, no console
    errors; all six photos load at full size; front, right, back, left, top
    and base each seen on the right side of the box and the right way up;
    the yellow band lines up from the front round to the sides; at 375 wide
    the box is centered with no sideways scroll and a touch drag spins it.
  - Not checked: the feel of a real drag by hand or touch, a real phone,
    Safari, Firefox. The corners were placed by eye, so an edge may be off
    by a few pixels of the original photo.

- Club approved the photo box. Pushed; the deploy run succeeded and the
  live site serves it. On the live site all six photos load at full size,
  no files fail, there are no console errors, the footer carries the new
  Bethesda line, and a scripted drag turned the box.

- Club asked for an admin sign-in so officers can edit words, replace or
  remove member cards and edit the two nights on the live page, with a save
  button that commits to GitHub. Built it; approved and pushed (commit
  4e26533).
  - Live check: the deploy run succeeded; the live page's main bundle is
    the same file as a local build (index-m9GA3Dei.js), the panel chunk
    and stylesheet are served (200), and the page carries the footer button
    and the 12 editable keys. Not yet done: a real sign-in and save with a
    real token. The first real save should be a harmless edit by an officer.
  - First real save, by the owner with a real token: worked. Two commits
    landed on main (club and nights; one text edit plus members), both
    deployed, and the live bundle carries the new blurb and intro text. The
    club confirmed the club name "MTG @ UWT" and both venue addresses; the
    owner entered them (name and address flags set to confirmed). The four
    officers got a color each. Typos left in the owner's text ("give aways",
    the blurb's last sentence) for them to fix in the panel.
  - Design decision: the site has no server, so there is no password
    sign-in. An officer pastes a fine-grained GitHub token (this repository,
    Contents read and write) and GitHub checks it. This changes the project
    scope ("no auth") and is recorded in CLAUDE.md.
  - Footer button "Officer sign-in" loads the panel as its own chunk (18 kB,
    7 kB compressed) only when pressed. The main bundle grew by about 0.6 kB
    compressed for the edited-words support.
  - Editing: 12 headings and paragraphs are marked data-edit; click and
    type; Accent color toggles the colored phrase; one paragraph per box,
    pasted text is plain, formatting keys do nothing. Members panel: add,
    rename, set role and commander, tick colors, move earlier or later,
    remove with an undo. Club and nights panel: club name and official
    flag, Discord link, club intro, and both nights (day, time, venue,
    short name, address, confirmed flag).
  - Save is one commit with every changed file and is not forced. A
    save is refused if a file on GitHub differs from what the page was
    built from.
  - Checked in Chrome on the dev server against a PRETEND GitHub (the page's
    fetch replaced by a stub, so no real GitHub call was made with any real
    token): bad token, read-only token and good token each give the right
    message; edits count up and Save is off with none; empty day, bad
    Discord link and empty text are refused before any call; a save sends
    exactly: read branch, read each changed file, one tree, one commit with
    the old head as parent, one non-forced branch update; the files written
    are valid and end in a newline; a second save writes only text.json and
    keeps the earlier edits; a changed remote file blocks the save and keeps
    the edits; an offline save keeps the edits and a retry works; saved text
    comes back on a fresh load, and hostile saved text (script, style, img
    with onerror, javascript: link, nested em, line breaks) is flattened to
    plain text and em with nothing run; Discard reloads and reopens the
    panel; a rejected remembered token is dropped and the sign-in box shows;
    a token kept for the tab skips the box on the next press; Escape closes
    the side panel and returns focus; Sign out clears the token and returns
    to the normal page with no panel files loaded; at 375 wide the bar is 16
    percent of the screen, the side panel is full width and clear of it, and
    there is no sideways scroll.
  - NOT checked: a real save with a real token (the pretend GitHub could
    differ from the real API in small ways), real typing on a phone, Safari
    and Firefox, a screen reader, whether GitHub honors the pre-filled
    token link (the steps are written out beside it in case it does not).
  - Not covered: events text, photos, adding or removing nights.

**Open**
- Approve the officer panel so it can go live, then run the first real save
  with a real token and a harmless edit.
- Try the binder drag and the prize box by hand and on a phone.
- Open the live site on a real phone and watch the first second and the
  shuffle. Add ?fps for a frame-rate readout.
- Decided by the owner: the GitHub Pages address is the club's official
  link. index.html now names it as the canonical address, so search
  engines list it and not the Vercel copy.
- Optional: delete the Vercel project, and change the repository's
  "About" website link on GitHub, which still points to the Vercel copy.
- Decide whether to rename the repository to `mtguwt` for a shorter
  address (rosiesuchoi.github.io/mtguwt).
- Decide what, if anything, the back of a member card shows.
- Still owed by the club: official name, address confirmation, blurb,
  raffle details, giveaway date, member list.

**Next**
- Portfolio card: title, the live link, and a short reflection.
- Fill in the content the club still owes as it arrives.

## Discovery and creative direction

**Done**
- Wrote the working prompt for the project and ran Phase 1 (Discovery).
- Checked the machine: Node 24.20, npm 11.19, git 2.51 present. No GitHub CLI.
- Collected reference sites and one idea to borrow from each: Igloo Inc (3D
  world driven by plain scroll), Trionn (Lenis on GSAP's ticker), INK Games
  (one persistent canvas), "More Than a Portfolio" (scenes that settle), and
  pokemon-cards-css (CSS foil and pointer tilt for member cards).
- Got the rubric, club facts, Discord link and logo from the club.
- Created the project in a local folder outside OneDrive, so npm installs
  do not get synced.
- Traced the logo into a vector mark (design/assets/logo-mark.svg) and a
  transparent PNG, since the original is a flat image on a purple square.
- Built a board of three creative directions (design/concepts.html).

- Club picked direction C, "Top Deck".
- Built the Phase 3 page mockup (design/mockup.html): nav, hero, club, nights,
  members, events, join, footer. Static, with dashed "Motion" notes describing
  what will animate. Card faces are rendered from a small data array, which is
  the shape the content JSON will take.
- New idea that came out of the mockup: the opening hand of seven cards is the
  table of contents (Club, Thursday, Friday, Members, Raffle, Giveaway, You),
  and a small deck in the corner tracks how many have been drawn.
- Checked the mockup in a real browser at 1280, 768 and 375 wide: no sideways
  scroll at any width, all three fonts load, phone menu opens. Fixed along the
  way: heading wrapped too narrow in Nights, fan overlapped its caption, logo
  missing from the phone nav and the corner deck, foil too loud on member cards.
- Mockup revision 2, from club feedback: the hero is now the Top Deck concept
  frame exactly; clicking its card plays a shuffle-and-deal cutscene that
  lands on a new Pod Night table scene; the earlier sections stay below. The
  seven-card hand moved from the hero onto the table, where each card links to
  its section and the open seat carries the Discord button.
- Cutscene check: clicking the hero card runs every step, all seven cards
  land on their spots, the overlay clears and no errors are logged. The
  browser pane was hidden while testing, so animations only advanced when a
  frame was captured. Real-time speed and feel have NOT been watched yet.
- Preview: `python -m http.server 4173 --directory design`, then open
  http://localhost:4173/mockup.html

- Club approved the revised mockup. Built Phase 4 (Foundation):
  - Vite 8 + TypeScript 7 project, with three 0.187, gsap 3.15, lenis 1.3 and
    self-hosted fonts (fontsource), so the site needs no outside servers.
  - Design tokens, base type, nav with phone menu, a shell for every section
    with its real heading, and the footer.
  - Content files: club.json, events.json, members.json, with types. The
    footer nights, club name and every Discord link already read from them.
  - Smooth scroll: Lenis driven by GSAP's ticker, in-page links stop below
    the nav.
  - One WebGL canvas layered between section backgrounds and text, with a
    small 3D deck in the corner that turns as the page scrolls. It proves the
    canvas, the shared clock and the layering before any real 3D is built.
  - three.js is split into its own chunk and loaded after the text.
- Phase 4 check, in a real browser: build and type-check pass; no console
  errors; no sideways scroll at 1280 or 375 wide; the deck shows above every
  section color; clicking "Nights" lands on the section; the phone layout
  holds. Not checked: frame rate, and how the smooth scroll feels, because
  the browser pane was hidden during testing.
- Lesson: a container query on the hero trapped its background above the
  canvas (containment makes a stacking context). Moved it to an inner wrapper
  and wrote the rule into CLAUDE.md.

- Club approved the foundation. Built the first Phase 5 section, the hero:
  - The shared card component (card.ts, card.css, glyphs.ts) and pointer
    tilt (tilt.ts). Every later section reuses these.
  - The fan: two card backs and the foil "Your name here" card, built from
    club.json. The card rocks and shimmers when idle and follows the pointer.
  - Entrance: headline rises, the card drops in, the two backs fan out from
    behind it, then the hint appears.
  - Parallax: the three cards shift by different amounts with the pointer,
    and the fan drifts up and leans as the hero scrolls away.
  - Clicking the card goes to the table for now. The shuffle cutscene comes
    with the table section.
- Hero check, in a real browser: build and type-check pass, no console
  errors, no sideways scroll at 1280 or 375 wide, entrance mid-frame and end
  state both look right, pointer parallax and scroll progress variables
  update, phone layout matches the mockup. Not confirmed: the exact stopping
  point after clicking the card, and real-time feel, because the pane was
  hidden and frames only advanced on capture.
- Lesson: GSAP baked the cards' CSS resting pose into an inline transform,
  which broke the fan-out entrance. Switched parallax to CSS variables and
  wrote the rule into CLAUDE.md.

**Decided**
- Stack: Vite + TypeScript, three.js, GSAP ScrollTrigger, Lenis, no framework.
- Hosting: GitHub Pages with "mtguwt" in the URL.
- Members content comes last; use marked placeholders until then.

**Open**
- Approve the hero.
- Confirm the official club name and the two venue addresses.
- Owed content marked in the mockup: club blurb, raffle prizes and how to
  enter, giveaway date, member list.

**Next**
- Phase 5, second section: the table, its seven cards, and the shuffle
  cutscene in three.js.
