# MTG @ UWT showcase site

A static showcase website for a brand new Magic: The Gathering club at the
University of Washington Tacoma. Its job: make a visitor think "I want to go to
that club" within ten seconds, then let them explore the club, its members and
its events. Treat it like a portfolio piece, not an app.

This is Artifact 5 for TCSS 490 (Autumn 2026).

## Dates
- Weekly check-in: portfolio link showing progress at the end of each of Weeks 6-9.
- Final show and tell in class: Monday, December 7, 2026. The site should be
  presentable by then.
- Due: Sunday, December 13, 2026, 11:59 PM.
- Graded on a genuine attempt at something big. Required by the rubric: a plan
  broken into pieces, this CLAUDE.md, a log (LOG.md), a deployed site, and a
  portfolio card with title, link and a short reflection.

## Scope
- In: static front-end site with three.js 3D moments, parallax, scroll-driven
  animation, and sections for the club, members and events.
- Out: no backend, no database, no store or payments. The site has no
  accounts of its own. The one exception, added at the club's request on
  2026-11-15: an officer panel that signs in with a GitHub token (GitHub does
  the checking) and saves edits as a commit. It is still no server.
  Second exception, the owner's choice on 2026-12-13: the binder's guest list
  lives in a Supabase database (hosted, free plan; supabase/README.md), so a
  visitor's card can be seen in every browser. Cards wait for an officer's
  approval. The site still has no server of its own and no visitor accounts.
- Content lives in local data files (members.json, events.json, club.json) so
  officers can update it without touching components.

## Club facts (from the club, 2026-11-14)
- Brand new club. Format: Commander.
- Thursdays 6 PM at Iruda Cafe. Fridays 6 PM at Silver King Games & Hobby.
- Events: a raffle with prizes every week; a Mutant Menace deck giveaway at the
  end of the school quarter.
- Discord: https://discord.gg/kbevMqAuxD (from the club 2026-11-15; checked
  the same day: valid, never expires). The server is named "UW the
  Gathering".
- Logo: gold crown-W on purple. Original in design/assets/logo-original.webp.
- Venue addresses, found in online directories and confirmed by the club
  (told to the owner, entered in the officer panel 2026-11-15): Iruda Cafe,
  4916 Center St, Tacoma. Silver King Games & Hobby, 5442 S Tacoma Way,
  Tacoma, WA 98409.
- Club name on the site: "MTG @ UWT", confirmed by the club (set in the
  officer panel 2026-11-15). The Discord server and repository are still
  named "UW the Gathering".

Never invent real-sounding facts about the club. Where content is missing, use
obvious placeholders and list them under "Content still owed" below.

## Content still owed
- Guest list officers: the Supabase project exists (owner's account, project
  "mtguwtclub", set up 2026-12-13), but no officer accounts yet. The owner adds
  each officer under Authentication, Users (they type their own password) and
  then on the officer list (supabase/README.md step 4). Until then nobody can
  approve a card, so cards wait.
- The four officers are in members.json (from the club, 2026-11-15). Still
  owed for each: favorite commander, its colors, and a photo. Their cards
  say "to be announced" until then. The rest of the member list is owed too.
- The giveaway date. Until then the prize box's back says "Date to be
  announced".
- Whether there is a vector (SVG/AI) version of the logo.
- Event photos, once the club has some.
- The club's YouTube channel (its channel id goes in the Videos tab), the
  stream schedule, and the first videos. Until then the Watch section shows
  an "owed" note and loads nothing from outside.
- Before any video goes up, the club must confirm: everyone on camera agreed
  (the Videos tab has a box for it), the venues allow filming (Iruda Cafe and
  Silver King Games & Hobby), any music in replays is cleared, and intros have
  captions. A club-owned account, not a personal one, should run the channel.
- Crossover card art as stand-in pictures (decided 2026-11-29): the club should
  confirm it is comfortable with showing Marvel, Star Trek, Final Fantasy, Avatar,
  Ninja Turtles, Spider-Man and Hobbit art through Scryfall, which the Fan Content
  Policy does not cover.
- Favorite sets: the club should confirm that Reality Fracture is a Magic-only
  (in-universe) set, say whether The Zeta Set (2026-09-02, Scryfall "box")
  belongs in the list, and confirm that naming the crossover sets in the
  picker is acceptable.

## Constraints
- No official Magic card art, mana symbols, or Wizards of the Coast logos.
  Build an original visual language inspired by the game. Footer carries the
  Wizards Fan Content Policy disclaimer.
- One exception, by the club's decision on 2026-11-15: the giveaway prize
  box shows the club's own photos of the real Mutant Menace box, which
  carry Magic and Fallout logos and card art. It applies to that prize
  only. Everything else on the site stays original. The footer also names
  Bethesda as the owner of the Fallout marks and says the club is not
  affiliated with either company. Note for the club: the Wizards Fan
  Content Policy does not cover Fallout, which belongs to Bethesda.
- Second exception, by the club's decision on 2026-11-21: member cards in the
  binder show Scryfall card art (the art crop of a famous mythic commander)
  as a stand-in picture when the member has no photo. It applies to member
  profile pictures only. Each artist is credited in a collapsed "Card art
  credits" list in the footer; the legal notice names Wizards as the
  trademark owner; the binder's note says the pictures are stand-ins and not
  anyone's favorite commander. Everything else stays original.
  Extended by the club's decision on 2026-11-29: while a visitor has a favorite
  set picked, the stand-in pictures come from that set's popular commanders,
  CROSSOVER (Universes Beyond) SETS INCLUDED (Smaug, the Borg Queen, the
  Fantastic Four...). Before this, crossover cards were left out on purpose: their
  art shows other companies' characters, which the Fan Content Policy does not
  cover, so this is a risk the club chose to take (the same kind as the Mutant
  Menace box photos). It is still member profile pictures only. Every artist stays
  credited in the footer, and a footer notice (#ubNotice) says that Universes
  Beyond art belongs to other companies and that the club is not affiliated with
  them; it shows only while a Universes Beyond set is picked. To take it back out:
  delete src/content/set-art.ts's use in art.ts (shownArt) or the
  universes-beyond files in src/content/set-art/.
- Favorite commanders (asked for 2026-12-13): a visitor may name their own
  favorite commander on the join form, and their own binder card shows its
  Scryfall art crop whatever set is picked, because it is their answer, not a
  stand-in. Crossover (Universes Beyond) commanders can be named but get NO art
  (our drawing instead): the art exceptions above cover the stand-ins only. The
  list marks a card as crossover by Scryfall's triangle security stamp. If the
  club wants crossover art here too, that is its decision, like the stand-ins.
- Favorite-set themes (2026-11-22): original palettes and abstract motion
  only. No official set symbols (Scryfall's icons are Wizards marks and its docs
  say not to hotlink them), no card art as backgrounds, and no logos,
  characters or typefaces from any set. Seven of the fifteen sets are other
  companies' properties (crossovers: Square Enix, Marvel, Paramount and
  Nickelodeon, the Tolkien licensees), which the Fan Content Policy does not
  cover. Their themes are colors and generic light effects only, and the set
  name appears as plain text in the picker. The club has been asked to confirm
  that naming them is acceptable.
  Star Trek (club's request, 2026-11-22) goes further: an opening with a
  starship and four small Easter eggs. The ship is our own drawing (an
  arrowhead hull with twin engines), NOT the Enterprise, with no registry,
  insignia or logo: the club asked for the Enterprise itself and we did not
  draw it, because that design is Paramount's. The eggs use generic effects
  and two short catchphrases ("Red alert", "Live long and prosper") plus the
  Vulcan salute emoji. If the club wants the real ship, it needs Paramount's
  permission first.
  Reality Fracture (club's request, 2026-11-22) has a new look, a portal
  opening, rifts and Jace Beleren. Jace is a Wizards of the Coast character:
  he is drawn as our own hooded silhouette and named in plain text, never from
  official art (the Scryfall art exception covers member pictures only). The
  Fan Content Policy has not been read in full; the footer notice stays. The
  club's line for this set (Magic-only or not) is still unconfirmed.
  The Hobbit (club's request, 2026-11-22) has a warm handmade look, a
  round-door opening and quiet eggs, all our own drawings and generic motifs.
  It is a licensed Tolkien property, so: no names, quoted lines, real script or
  lore text. The map egg's marks are random strokes, not any real alphabet. The
  club chose generic motifs over named characters.
  Marvel Super Heroes (club's request, 2026-11-29) has a printed-comic look, a
  comic-cover opening and a hammer that follows the pointer. Marvel is Disney's
  property and the Fan Content Policy does not cover it, so everything is generic
  comic-book language (halftone dots, panel borders, caption boxes, sound-effect
  bursts, speed lines) and our own drawings: a nameless caped silhouette, a
  skyline, a card. No Marvel names, logos, symbols, costumes, fonts or art, and
  no named heroes. The club asked for Thor's hammer: we drew a PLAIN hammer (steel
  head, wood handle, strap, no runes or knotwork), not the film or comic design,
  and it is never labeled or named. If the club wants the real one, it needs
  Marvel's permission first. The set name appears as plain text in the picker.
  Teenage Mutant Ninja Turtles (club's request, 2026-11-29) is Paramount and
  Nickelodeon's property, which the Fan Content Policy does not cover. The club
  asked for an opening where ooze falls on four turtles and only their SHADOWS
  are seen growing up. Reworked the same day to a low camera looking up at the
  shadows on a brick wall; the club sent a frame from the cartoon as a reference
  for that viewpoint only, and nothing from it is copied. The grown shapes are OUR
  OWN mutant turtles, not the show's four: a domed shell with a ridged rim and a
  stubby tail, a beaked head with a heavy brow, thick limbs, an action pose and a
  sewer prop each (a skateboard, a pipe wrench, a plunger, a pizza box). No masks or
  headbands, none of the four signature ninja weapons, no names, logos or the
  show's designs, never labeled. The show's characters would need Paramount's
  permission. The pizza box,
  manhole cover, throwing star, drum and pipes are our own drawings too. The
  officer cards (while this set is picked) show the set's real commanders through
  Scryfall by the 2026-11-29 decision above.
  Secrets of Strixhaven (club's request) is a Magic-only (in-universe) set about
  a school of magic. Its theme is generic school imagery and our own drawings: a
  notebook-page look, an owl, a castle skyline, our own hooded student (a plain robe
  in club purple, no crest, scarf, house colors or wand; a quill), a spell circle of
  plain geometry whose marks are random strokes, not any real script,
  books, an ink blot, a fractal, paint strokes. No set symbol, card art, logo,
  typeface or college crest; the colleges are not named. The pop-quiz egg asks
  real Commander rules questions (facts about the game, not about the club).
  Lorwyn Eclipsed (club's request) is a Magic-only set. Its theme is a fairy-tale
  meadow and an eclipse, all our own drawings and generic imagery: petals, leaves,
  vines, a sun and moon, glowing lights, mushrooms, a round tree. No set symbol,
  card art, logo, typeface, and no named characters or peoples from the set.
  Avatar: The Last Airbender (club's request) is Nickelodeon's and Paramount's
  property, which the Fan Content Policy does not cover. The club asked for a
  cinematic opening showing fire, earth, water and air in that order. It is our own
  drawing of the four elements as nature (flames, rock pillars, a wave, wind
  spirals, four glowing orbs) with a plain word for each. No characters, nation
  emblems, arrows or other marks, no lettering in the show's style, no logo, and no
  lines from the show's opening. The officer cards (while this set is picked) show
  the set's real commanders through Scryfall by the decision above.
  Marvel's Spider-Man (club's request) is Marvel's and Sony's property, which the
  Fan Content Policy does not cover. Its theme is our own drawing and generic city
  imagery: skyscrapers, lit windows, an ordinary garden spider and its web, dew,
  a camera flash, an old-fashioned "EXTRA!" newspaper whose headlines are about the
  club or are Magic jokes. No hero, mask, suit, spider emblem, costume web pattern,
  logo, lettering in the comics' style, and no names of characters or newspapers
  from the comics. The opening (club's request, after three takes on a rooftop leap
  and fall) is a newsroom scene: the club asked for the comics' newspaper editor
  yelling at the hero's photographer alter ego for pictures of the club, then the
  photographer posting them and pulling up the website. Both characters are the
  comics' and would need Marvel's permission, so we drew OUR OWN: an editor who is
  bald, with round glasses, a bow tie and suspenders (no flat-top, mustache or cigar),
  and a young club photographer seen from behind in a purple club hoodie with a gold
  W and a gold beanie. Neither is named, and the editor's lines are our own words, not
  the comics' catchphrases. The posted photos and the website on the laptop are our
  own drawings of the club and of this site.
  The eggs (club's request): the club asked for the comics' villains and friends
  popping up, such as a rhinoceros-themed villain smashing out of a wall and a goblin
  villain flying across with the hero chasing. Those are Marvel's characters, so the
  eggs use our own: an armored brute in a helmet with curled RAM horns (no rhino horn
  or hide), a small RED goblin of the Magic kind in an aviator cap and goggles riding a
  plain rocket (no glider, bombs, mask or green-and-purple costume), our club
  photographer swinging after it on a plain line (no hero, mask or suit), and the
  editor from the opening. None is named or labeled. The club also asked for no
  buildings in the eggs, so the skyline egg was removed.
  Edge of Eternities is a Magic-only (in-universe) set set in deep space. Its theme
  is generic space imagery and our own drawings: a starfield, a nebula, a ringed
  planet, a black hole with a glowing disk, comets, a probe, a scanner readout, and a
  plain astronaut in a white suit with a gold visor (no flag, patch, name or agency
  mark). No set symbol, card art, logo or typeface, and no named characters, ships or
  places from the set.
  Final Fantasy is Square Enix's property, which the Fan Content Policy does not
  cover. Its theme is generic role-playing-game imagery and our own drawings: menu
  windows with a double border, a triangle cursor, damage numbers, a plain gem-shaped
  crystal, a balloon airship of our own, a wooden chest, a circle of light. No
  characters or creatures from the games, no logo, typeface, music, item or spell
  names, no white-glove cursor and no copy of any game's menus. The dialogue lines are
  our own words and Magic jokes; "Level up!", "Victory!" and "has joined your party"
  are ordinary genre phrases. A line that echoed another game's catchphrase ("A wild
  ... appears!") was dropped.
  Tarkir: Dragonstorm is a Magic-only (in-universe) set. Its theme is a storm over a
  steppe, all our own drawings and generic imagery: mountain ridges, wind, storm
  clouds, a vortex, lightning, plain banners in the club's five accent colors, and
  our own dragon (a generic horned dragon seen from below). No set symbol, card art,
  logo or typeface, no clan names or clan marks, and no named dragons or characters
  from the set.
  Aetherdrift is a Magic-only (in-universe) set about a race. Its theme is generic
  racing imagery and our own drawings: asphalt, kerbs, lane lines, start lights, a
  checkered flag, skid marks, and our own hover racer (a low wedge with a canopy and
  two thrusters) with no number, name or logo. No set symbol, card art, logo or
  typeface, and no named racers, teams, places or characters from the set.
  Innistrad Remastered is a Magic-only (in-universe) set of gothic horror. Its theme
  is generic gothic imagery and our own drawings: a full moon, fog, bats, an old manor
  with a bell tower, candles, a sheet ghost, window tracery, an iron fence and our own
  wolf. No set symbol, card art, logo or typeface, and no named characters, places or
  factions from the set.
- Stack: Vite + TypeScript, three.js, GSAP ScrollTrigger, Lenis. No UI framework.
- Architecture rules learned in discovery: one persistent WebGL canvas behind
  the page; Lenis driven from gsap.ticker so scroll, ScrollTrigger and three.js
  share one clock.
- Hold 60fps on a mid-range laptop, respect prefers-reduced-motion, and give
  phones a lighter fallback for heavy WebGL.
- Fully responsive, keyboard navigable, readable contrast.
- Deploy: GitHub Pages (owner's final decision, 2026-11-15, after a short
  try of Vercel). Live at https://rosiesuchoi.github.io/UWT_TheGathering/.
  The repository is public.
- That address is the club's official link (owner's choice, 2026-11-15).
  Use it in the README, the portfolio card and anything shared. index.html
  names it in a `rel="canonical"` tag.
- How it publishes: on every push to main, .github/workflows/deploy.yml
  builds the site and force-pushes dist/ to the `gh-pages` branch, which
  Pages serves. Never edit `gh-pages` by hand; it is replaced on each
  deploy. The build uses a relative base, so it works at any address.
- The run and the live build can be checked without signing in: the
  repository's Actions tab, or compare the file names in the live page's
  source with dist/assets after `npm run build`.
- The club wanted "mtguwt" in the URL. Renaming the repository to `mtguwt`
  would give rosiesuchoi.github.io/mtguwt (then update the `origin` remote
  and the addresses in this file and README.md). Not done.
- Second copy on Vercel: the project `mtguwt` from the Vercel try is still
  connected and serves the same site at https://mtguwt.vercel.app. It
  ignored pushes while the repository was private and has deployed them
  since it went public (first seen with commit 2a34ec5). It builds with
  Vercel's defaults; there is no vercel.json. Its dashboard cannot be read
  from this machine. It is not the official link. The owner may keep it as
  a spare or delete it.
- Repository: https://github.com/rosiesuchoi/UWT_TheGathering (remote
  `origin`, branch `main`). Push at the end of each approved step.
- Keep local machine paths and personal details out of committed files.
- Work from this one copy of the project. On 2026-12-13 a second copy, edited by
  another tool, pushed set openings to main that named and drew franchise
  characters the club had kept off the site; they were reverted (05f1c4a). Two
  tools pushing to the same main undo each other, and every push goes live.
- Set openings in an anime style (owner's request, 2026-12-13): use the techniques
  (held frames, impact frames, shake on twos, speed lines, smears, rim light,
  rack focus, whiteouts) in our own scenes and drawings only. Never copy a show's
  scenes, characters or frames, and the set-theme rules above still apply. Reality
  Fracture is the pilot (approved and pushed); the others follow one at a time,
  each approved first.

## Creative direction: Top Deck
Bright and collectible. The card is the interface.
- Page flow (club's request, 2026-11-14): the hero is the Top Deck concept
  frame exactly as drawn in design/concepts.html (two card backs, the foil
  "Your name here" card numbered 100/100, "Shuffle up. Draw seven."). Clicking
  that card plays a cutscene: the deck shuffles and deals onto a table. That
  lands on the Pod Night table scene (concept B), then the content sections
  follow below. The site must feel alive: idle motion everywhere.
- The table is the hub. Seven cards are dealt to it: Club and Members (top
  seat), Thursday (left), Friday (right), Raffle and Giveaway (center, as
  prizes), and the visitor's card at the open seat. Each card links to its
  section. The open "your seat" carries the Discord call to action.
- Table scene palette: espresso #17100c, felt #3d1d7a, lamp #ffb84d, cream
  #f3e7d3, with Caveat for handwritten life totals and labels.
- Section cards are numbered 001/100 to 006/100. The visitor's card is
  always 100/100.
- Every card uses the real 5:7 card ratio and one shared anatomy: name bar,
  art box, type bar, text box, collector number.
- Palette: paper #f1edf9, ink #1b1033, purple #4b2e83, gold #c9a23f, plus five
  accents in the game's order (chalk, tide, dusk, ember, grove) and holo foil.
- Type: Anton for display, Hanken Grotesk for text, JetBrains Mono for
  collector numbers and labels.
- 3D: a 100-card deck that shuffles and deals onto a lit 3D table, then stays
  on screen as a scroll tracker. Member cards have foil and pointer tilt. The
  cutscene must be skippable and must be skipped under reduced motion.
- The other two concepts are in design/concepts.html for reference only.

## Commands
- `npm run dev` - dev server at http://localhost:5173
- `npm run build` - type-check, then production build into dist/
- `npm run typecheck` - type-check only
- `npm run demo` - records the demo video (demo/record.mjs) from the live site into
  demo/mtguwt-demo.mp4 and checks with ffprobe that it runs 60-120 s.
  `DEMO_URL=http://localhost:4174/` records a local preview instead.
- Mockups: `python -m http.server 4173 --directory design`, then
  http://localhost:4173/mockup.html

## Code map
- index.html - all section markup and headings. Static text lives here.
- src/content/*.json - club, events, members, cards (words on the club,
  members and visitor cards) and text (edited page words) data. index.ts
  holds the types.
- src/styles/tokens.css - every color, font and layer. Change values here only.
- src/styles/base.css, layout.css - reset, type, nav, section shells, footer.
- src/core/scroll.ts - Lenis on GSAP's ticker, ScrollTrigger, scrollToTarget().
- src/core/stage.ts - the single WebGL canvas. 1 world unit = 1 CSS pixel at
  z = 0, origin at viewport center, so 3D objects can be placed over DOM
  elements from getBoundingClientRect().
- src/core/deck.ts - the 3D deck. Rests in the corner; for the cutscene it
  gathers, riffles, deals and goes home.
- src/core/fx.ts - where page code asks for a 3D effect. fx.deck is null
  until the three.js chunk has loaded, so callers must have a plain fallback.
- src/content/cards.ts - the seven table cards, built from club.json and
  events.json. Numbered 001/100 to 006/100, plus the visitor's 100/100.
- src/sections/table.ts - mounts the table cards and runs the cutscene:
  overlay, scroll jump, measuring where each DOM card rests, handing those
  spots to the deck, and revealing each DOM card as its 3D twin lands.
- src/ui/chrome.ts - nav, footer, club name and Discord links from club.json.
- src/ui/card.ts + src/styles/card.css - the one card component used by
  every section. Tones (gold, chalk, tide, dusk, ember, grove, foil), rare
  frame, foil layer. src/ui/glyphs.ts holds the art-box pictures.
- src/ui/tilt.ts - pointer tilt and foil tracking for any card.
- src/sections/*.ts + src/styles/<section>.css - one pair per section.
  club.ts is the pattern for content sections.
- src/ui/motion.ts + src/styles/motion.css - scroll reveals. Mark a section
  [data-reveal] and its pieces [data-rv] (or [data-rv="card"] for a played
  card) and they play in order when the section scrolls into view. Also
  onEnter() for one-off effects and the dotted-paper parallax.
- Owed content shows as a dashed `.owed` box or `.tbd` tag. Search for both
  before launch.
- Officer panel (src/admin/, src/styles/admin.css, src/ui/edits.ts). The
  footer's "Officer sign-in" button loads src/admin/admin.ts as its own
  chunk, so visitors never download it. There is no server and no password:
  an officer pastes a GitHub token and GitHub decides whether it may write.
  The token is kept in that browser (this tab only, or the device if
  ticked), never in the repository, and goes only to api.github.com.
  - Which token: the repository belongs to a personal account, and GitHub
    does not let a fine-grained token reach a repository owned by someone
    else's personal account (invited collaborators). So officers who were
    invited use a classic token with the `public_repo` scope (the sign-in
    box says how); only the owner, or members of an organization that owns
    the repository, can use the safer fine-grained kind. Moving the
    repository into a GitHub organization would fix that but changes the
    public address (Pages does not redirect), so it is the club's decision.
  - To hand the site on: the owner adds the person under the repository's
    Settings, Collaborators (write access); they accept the email, make a
    token and sign in. Removing the collaborator ends their access.
  - What can be edited, all in one panel ("Edit details") or on the page:
    every heading, paragraph and label marked `data-edit="key"` in
    index.html (typed right on the page; edits live in
    src/content/text.json as { key: html }); words inside links and
    buttons (marked `data-edit-in="panel"`, edited in the "Buttons and
    links" tab because typing in a link would follow it); members with
    photos (members.json, public/members/); club details, the browser tab
    title and search description, and the two nights (club.json); the
    events' words, date and owed list (events.json), and each event's prize
    box (below); and, in the separate "Card editor" (src/admin/cardpanel.ts,
    its own button in the bar), each of the seven table cards' color,
    drawing, picture, gold frame and foil, with a small live copy of the
    card, plus the words on the club, members and visitor cards
    (cards.json). The legal notice in the footer is deliberately not
    editable: the fan content rules require it.
  - Card looks are optional fields: `tone`, `glyph` (club, members and
    visitor cards in cards.json; nights and events already had them), and on
    all seven `image` (a file in public/cards/), `imageAlt`, `rare`, `foil`
    (type CardLook in content/index.ts). A missing field keeps the card's
    usual look (src/content/cards.ts look()). Night and event cards take
    only the five colors, because the Nights section and the event entries
    use the same tone. A picture needs its description before saving.
  - Prize box editing (Events tab, src/admin/panels.ts prizeControls): an
    event can get or lose a prize; its name, kind, colors, height and depth
    (as shares of the width), and photos or our drawing. Replacing any side
    photo starts a NEW folder public/prizes/<name>-<random>/ and copies the
    other five sides into it in the browser, so the live box never mixes old
    and new photos and the old folder stays as it was (an orphan after the
    save). A new folder must have all six sides before saving. Side photos
    are WebP only (the box asks for .webp); a browser that cannot write WebP
    gets a message. The box on the page is rebuilt (refreshPrizes in
    sections/events.ts) shortly after each change; a replaced box's ticker
    removes itself when its root leaves the page.
  - A member photo is shrunk in the browser (longest side 720 px, WebP, or
    JPEG where WebP cannot be written), named from the member's name plus
    a random suffix, and committed as a binary blob with the same save, in
    public/members/. Card pictures (900 px, public/cards/) and prize sides
    (1000 px, WebP only, public/prizes/<folder>/) go the same way: photos.ts
    keeps every picked picture with its repository path, and save()
    uploads the ones the content files still point to (picturesInUse). Replaced or removed photos stay in the repository as
    orphans; they are small. New photo files skip the conflict check.
  - The page title and meta description in index.html are replaced at build
    time from club.json (`pageTitle`, `pageDescription`) by a small plugin
    in vite.config.ts, so search engines see them. Edit club.json, not the
    <title> in index.html (which is only the fallback).
  - Save makes ONE commit on `main` with all changed files (git trees API),
    so it is one deploy. Nothing is forced: if the branch moved, GitHub
    refuses. Before committing, each changed file on GitHub must still equal
    what the page was built from, or the save stops with "changed on GitHub
    since this page loaded" (so two officers cannot overwrite each other).
    A save made a minute ago also trips this until the site republishes.
  - Edited words are stored as text plus <em> only, and rebuilt from text
    nodes on load, never inserted as markup (see ui/edits.ts). Keep it so.
    Names typed by visitors and officers always go in with textContent.
  - Add a new editable text by putting `data-edit="a-unique-key"` on an
    element in index.html whose content is plain text and <em>. Do not put
    it on elements that JS fills from JSON (cards, nights, the club blurb);
    those have their own fields in the panels. If the element is, or sits
    inside, a link or button, also add `data-edit-in="panel"` and a label
    for it in src/admin/textpanel.ts. Skip the Commander facts' numbers
    (`data-count`): the count-up animation owns them.
  - The live preview in the panels redraws the members binder (with the
    picked photo), the nights section, the footer, the club blurb, the
    join recap, the event entries, the prize boxes, the club card and the
    tab title. The hero card and table cards update after the site
    republishes; the card editor shows a small copy of each card instead.
  - Each content file is a "doc" in admin.ts: the object is edited in
    place, compared to a snapshot of how it was built, and saved if it
    changed. To make another JSON file editable, add a doc there, a panel
    in panels.ts and a tab in admin.ts.
  - Anyone with a token that can write to the repository can change the
    site, and also its code. Treat officer tokens like keys. Tokens should
    expire (the sign-in link asks for 90 days).
  - Not covered: adding or removing nights or events (the table has room
    for exactly two of each), new sections, the Commander facts' numbers
    (the count-up owns them), the 3D deck's colors, the set themes' palettes
    and extras (code, checked for contrast), event photos (the club has none
    yet), the legal notice (required by the fan content rules).
  - Built and tested against a pretend GitHub (every call mocked); the
    owner's first real save on 2026-11-15 then worked. The photo upload
    (blob, then tree, in the same commit) and the classic-token sign-in
    have only been tested against the pretend GitHub. So have the card
    editor and the prize box editor (a save of a card picture plus a
    replaced box side made one commit with the JSON and seven pictures).
- Favorite commander (join form, src/sections/join.ts): an optional box with
  suggestions (a native <datalist>) under the name. src/content/commanders.ts
  loads src/content/commanders/names.json (every card that can be a commander,
  3,762, with WUBRG letters; 44 kB gzip) only when the box is first used, and
  on submit checks the name (case and accents ignored) and loads that first
  letter's art file (art-<letter>.json). A name that is not a commander is
  refused with a message and nothing is saved. Made by
  scripts/fetch-commanders.mjs (`npm run commanders`, 22 requests, same
  Scryfall rules as the other scripts). The pick is kept with the name in
  localStorage (`mtguwt:visitor-commander`); the visitor's binder card takes
  its first color, its colors as the pip, its art and an "Illus." credit, and
  the footer credits list it (src/ui/credits.ts feeds extra lines to
  applyArtCredits). Art addresses are only ever shown if they match the
  Scryfall art-crop pattern (ART_CROP).
- src/ui/visitor.ts - the visitor's own name for the 100/100 card. The join
  section has a form that sets it; the hero, table, join and binder cards
  all show it. It is kept in localStorage (`mtguwt:visitor`) in that
  visitor's browser. Nobody else sees it unless the visitor ticks "Also put
  my card in the binder for everyone" (the guest list, below), and the page
  must keep saying which of the two it is.
- The guest list (src/content/guestlist.ts, src/admin/guestpanel.ts,
  supabase/). Off until club.json has `guestList: { url, key }`; the tick
  box is hidden and nothing is sent anywhere. When on:
  - The join form shows a tick box with a plain notice that the card becomes
    public once approved. Ticked, signing sends the name, the commander's
    name, colors, art address and artist to the `binder_cards` table with a
    random id and a private code (both made in the browser, kept in
    localStorage `mtguwt:guest`). Changing the name or commander replaces the
    card (it waits again). "Take my name off" deletes it with the code.
    The note under the form says whether the card is in this browser only,
    waiting, in the binder for everyone, or was removed by an officer.
  - Every binder loads the approved cards when it comes within 900px of the
    screen, not at page load, and shows them after the members as "Legendary
    Creature — Player" cards; the visitor's own card stays their 100/100
    pocket. Their commanders' art is credited in the footer.
  - The joining moment (src/sections/join.ts, join.css; the count in members.ts,
    members.css). Only while the guest list is on. The members section says "N
    players at the table so far" (#tableCount: members plus approved cards, the
    same people every visitor sees; it counts up when it grows). When a visitor
    shares their card: sparks in the five colors and gold burst from their card,
    the card pops, a ribbon on it says "In line", and a line under the form says
    how many players it joins. The first time that browser finds the card
    approved (remembered in localStorage `mtguwt:guest-celebrated`), it celebrates
    again and the ribbon says "Player #N" (after the members, in approval order).
    Every number comes from the binder; nothing is made up. The ribbon and sparks
    are aria-hidden (the note under the form already says it in words). Under
    reduced motion only the ribbon and the words change.
  - Every row is re-checked before it is shown (rowToGuest): names are cut to
    24 characters and always set as text; art is dropped unless it matches
    the Scryfall art-crop pattern; unknown colors are dropped.
  - Officers: Edit details, "Guest list" tab. They sign in with the Supabase
    account the owner made (email and password, separate from the GitHub
    token; the session stays in that page's memory), then approve or remove.
    These act at once, not with "Save changes".
  - The rules live in the database (supabase/guest-list.sql, row level
    security): anyone reads approved cards and adds unapproved ones; only
    accounts in `binder_officers` approve, remove or see waiting cards; the
    private code is never readable; 30 new cards an hour and 200 waiting at
    most. The page holds only the publishable key. Never put the
    service_role or secret key in the site or the repository.
  - Only the project address in club.json (checked: https://*.supabase.co)
    and a well-formed key are ever used; requests omit cookies and referrer.
  - The real project ("mtguwtclub", the owner's Supabase account) was set up
    2026-12-13: the SQL ran, public sign-ups are off, and club.json has its
    address and publishable key. Checked against it with the publishable key:
    approved cards readable, the private code and the officer list not, a card
    sent as approved lands as waiting, visitors cannot delete, a wrong code
    removes nothing, an outside picture address is refused, and the site's
    add-wait-take-off flow works. Officer approve and remove have only been
    tested against the pretend Supabase (no officer accounts yet). Real members are added by an officer in
  members.json.
- src/ui/prizebox.ts + src/styles/prizebox.css - the prize box. An event
  in events.json with a `prize` ({ name, kind, colors }) gets a six-sided
  box beside its entry that spins when dragged, idles slowly, and has a
  "Turn the box" button. It is CSS 3D made of page elements, not WebGL, so
  it needs no three.js and costs a phone almost nothing. Every size is a
  share of --bw. JS sets --ry, --rx, --sh, --sheen, --sw, and the box's
  proportions --hr and --dr. It rests while its section is off screen and
  does not idle or coast under reduced motion.
- The prize box has two looks. With `"photos": "<folder>"` in the prize,
  each side is a photo from public/prizes/<folder>/ (front, back, left,
  right, top, bottom .webp), and `"size": [1, height, depth]` gives the
  box's proportions as shares of its width. Without `photos` the sides are
  an original drawing that says it is a drawing. The photos are fetched
  only when the box nears the screen. A box wider than tall sits under its
  entry's text.
- Making the side photos (officers can now upload them in the Events tab):
  each side was cut out of a phone photo and
  squared up (a perspective warp from its four corners), which also removes
  the background. Orientation that the box depends on: top.webp has the
  back edge of the box at the top of the picture; bottom.webp has the front
  edge at the top; left and right are upright.
- The binder (src/sections/members.ts): pages of nine pockets (six on a
  phone), always with at least one page of spare sleeves so there is a page
  to turn to. Order: members, then the visitor's card or an open pocket,
  then empty sleeves.
- Members: while members.json is `[]` the binder shows eight marked
  placeholder cards. Each real entry is
  `{ "name", "role", "commander", "colors": ["tide", ...], "photo": null }`.
  `commander` may be null and `colors` may be `[]` while they are owed; the
  card then says "to be announced" and uses club gold.
  `colors` uses chalk, tide, dusk, ember, grove (white, blue, black, red,
  green); the first sets the card's look and several show as a split pip.
  `photo` is a file name inside public/members/, or null for the silhouette.
  Only add members who have agreed to appear on a public site.
- Card art for members (Scryfall). The site never calls Scryfall: visitors'
  browsers only load the pictures from Scryfall's image host.
  - scripts/fetch-commander-art.mjs (run `npm run art` by hand) checks a
    hand-picked list of famous commanders (CANDIDATES in the script) against
    Scryfall and writes src/content/commander-art.json: 37 cards with id,
    name, artist, set, art-crop address and Scryfall page. Scryfall's own
    popularity rank was not used: it counts play in the 99, not as a
    commander. To change the pool, edit CANDIDATES and run it again.
  - Script rules from Scryfall's API docs: User-Agent naming the app plus the
    club's contact address, an Accept header, 500 ms between requests, image
    addresses taken from the response. A run that was too fast got HTTP 429
    once (2026-11-21); the script stops on 429, so do not loop it. Never
    hotlink Scryfall set icons (their docs say not to).
  - src/content/art.ts picks stand-ins: the same name gives the same card
    (FNV-1a hash), skipping cards another member wears.
  - A member's `art` (members.json) stores the whole record, so a picture
    never changes when the pool is refreshed. The panel's "Add a member"
    picks a random free card; "Different picture" steps to the next free one.
    Order of preference on a card: the member's photo, then `art`, then (no
    `art` yet) a pick from the pool, then the silhouette.
  - ui/card.ts shows the picture in the existing art box (no card CSS was
    changed), with alt text "Art of {card} by {artist}", and falls back to the
    card's drawing if the picture cannot load. Footer credits come from
    ui/chrome.ts (applyArtCredits) and follow the panel's live preview.
  - Cost: the pool is part of the main bundle (about +15 kB, +5 kB gzip).
  - Set commanders (club request, 2026-11-29). scripts/fetch-set-art.mjs (run
    `npm run set-art` by hand; same Scryfall rules as above, one request per
    name, 500 ms apart) checks a hand-picked list of ten popular legendary
    creatures per set (PICKS in the script, recognised characters first) and writes
    src/content/set-art/<code>.json, one file per set (14 files, 10 cards each, all
    verified against Scryfall). A name that does not check out is dropped and
    reported; if fewer than 8 remain the rest comes from Scryfall's ranking of the
    set's own legendary creatures. The files are lazy chunks, loaded one at a time
    with `import.meta.glob` only when that set is shown (src/content/set-art.ts), so
    a visitor who never picks a set downloads none.
  - How it shows: themes.ts announces every change with a `mtguwt:set` window
    event; src/ui/setart.ts loads that set's list, then redraws the binder
    (refreshMembers), the footer credits (applyArtCredits) and the notice.
    `shownArt()` in src/content/art.ts picks for each member without a photo, in
    member order, the same card every time and a different one each while the list
    lasts. A photo still wins. The stored `art` on a member is untouched, so
    resetting the set brings the general stand-ins back, and the officer panel
    still edits that one (memberArt). The binder's note names the set.
- Watch section (src/sections/video.ts, src/styles/video.css, #watch in
  index.html, nav link "Watch"). One 16:9 player and the club's videos as
  5:7 cards beneath it. Built from src/content/videos.json (replays and
  intros) and the `stream` in club.json (the club's YouTube channel for live
  streams, and the "next stream" words).
  - Nothing from YouTube loads until a visitor presses play. The posters are
    our own drawing; YouTube thumbnails are not used because they would load
    from Google when the page opens. The player is an iframe made on the press,
    from youtube-nocookie.com, with referrerpolicy strict-origin-when-cross-origin
    (YouTube refuses to play with no referrer: error 153). A plain "Open on
    YouTube" link sits under it in case an embed is blocked. Pressing a card
    plays that video in the player and scrolls to it.
  - A video is shown only if `consent` is true (everyone in it agreed) and its
    id is valid. `captions` only warns in the panel (an intro needs them).
  - Web addresses are built only from ids that passed src/content/youtube.ts
    (VIDEO_ID, CHANNEL_ID, parseVideoId, parseChannelId). The panel accepts a
    pasted watch, youtu.be, embed or shorts link, or a bare id, and stores just
    the id. A typed channel that is not an id is stored as "" so saving is
    blocked. Never put typed text into an iframe address any other way.
  - No live detection (no backend, and a save takes about a minute to deploy).
    Once a channel id is set a "Watch live" card leads the row and embeds the
    channel's live player; the featured slot still starts on the newest video.
    Not yet tested with a real channel: if the channel-live embed fails, fall
    back to the plain `channelLiveLink`.
  - The Videos tab in the officer panel (panels.ts videosPanel) edits
    videos.json and the stream. videos.json is a doc in admin.ts.
  - Nothing here loops, so nothing was added to the [data-offscreen] list.
- Favorite-set themes. A visitor picks a favorite Magic set at the top of the
  page (in the hero, under the tagline; moved up from the join section at the
  club's request so nobody has to scroll for it) and the whole site takes on its
  colors and a mood. The markup keeps its ids (#setPick, #setReset, #setStatus)
  and its edit keys (join-setlabel, join-setnote); hero.css holds its compact
  sizes. Only sets
  released 2024-11-21 to 2026-11-21 are offered (the club's rule): 14 sets.
  Secret Lair is parked for now (club decision 2026-11-22; see fetch-sets.mjs
  for how to bring it back). The pick is kept in this browser only (`mtguwt:set`); there are no
  accounts and nobody else sees it, and the page says so.
  - scripts/fetch-sets.mjs (`npm run sets`, one request to Scryfall's /sets;
    `SETS_FILE=path` reads a saved copy instead) writes src/content/sets.json:
    paper sets of type expansion or masters in range. Commander decks, Eternal
    sets, bonus sheets, promos, tokens, art series and Alchemy ride with their
    parent set and are not choices. Scryfall's set data has no
    Universes Beyond flag, so the line of each set (in-universe,
    universes-beyond) is written by hand in LINES in that script.
    A new set is reported until it has a line and a palette.
  - src/content/set-themes.json: per set, six colors (paper, ink, purple,
    gold, felt, lamp), one motion (drift, shimmer, pulse, rain) and a foil hue.
    src/ui/themecolors.ts works out every other token from the six (the
    tinted paper, foil gradient, felt shades, lines), so a theme cannot forget
    one. `npm run contrast` checks WCAG AA for 13 text-on-background pairs per
    theme with that same code; run it after editing any palette.
  - src/ui/setpick.ts (always loaded, small) holds the picker and the saved
    pick; src/ui/themes.ts and set-themes.json load only when a theme is
    shown, so a visitor who never picks downloads none of it. The picker is a
    native <select> grouped by line, with a reset button.
  - A theme is one style rule, injected by themes.ts, that sets the tokens on
    `.nav, main, .foot, .tally, #themeFx` under `html[data-set]`. The officer
    panel is outside those, so it keeps the club's colors.
  - src/styles/themes.css: the ambient layer `#themeFx` (fixed, last in the page,
    at --z-bg, so it paints over the section backgrounds and under the canvas
    and text; sections still create no stacking context), the four motions,
    the card-hover glow and the foil hue. Transform and opacity only. Phones
    (700px and under) get the still frame; reduced motion zeroes every
    animation.
  - Brand colors in the styles are tokens (--ink, --paper, --purple, --lamp,
    --gold-pale and friends, plus --felt-hi, --felt-lo, --art-a, --art-b,
    --line, --line-2, --gold-lite) so a theme recolors them. Keep new brand
    colors as tokens; admin.css stays on fixed colors on purpose. The tokens
    in tokens.css are the club's own values; the refactor was checked
    against a before/after screenshot (largest difference 2 of 255 levels).
  - Not themed: the 3D deck's colors, the prize box photos, the table's wood.
  - Theme extras. A theme can have an opening (plays only when the visitor
    picks it, not for a returning visitor's saved pick) and Easter eggs, in
    src/ui/extras/<code>.ts, registered in `extras` in src/ui/themes.ts and
    loaded (with its own CSS) only with that theme. The module's default export
    is `{ intro?, startEggs? }` (type Extras in themes.ts). Fourteen sets have extras
    so far: Star Trek (src/ui/extras/trk.ts, src/styles/trek.css), Reality Fracture,
    The Hobbit, Marvel Super Heroes, Teenage Mutant Ninja Turtles, Secrets of
    Strixhaven, Lorwyn Eclipsed, Avatar: The Last Airbender, Marvel's
    Spider-Man, Edge of Eternities, Final Fantasy, Tarkir: Dragonstorm, Aetherdrift
    and Innistrad Remastered (below).
  - Star Trek opening (anime pass; shot list in design/trk-opening-shot-list.md,
    about 3.8 s then a 0.5 s fade): letterbox bars; a held shot of two drifting
    star layers over a planet's curve with a sun at its edge; our starship's flyby,
    rim-lit, with a lens flare as it crosses the sun; one impact frame (black, the
    ship and a burst of lines in white); the jump to warp with shake on twos, each
    star streaking out on its own line and concentration lines closing in, while
    the ship stretches and shrinks into the middle; a shockwave (two rings); a
    whiteout, under which the page changes colors. It plays on its own cover.
    Ended by the whiteout's animationend, 7 s safety skip; a press or any key
    skips it (the page still changes). Picking another set mid-opening ends it.
    Skipped entirely under reduced motion. Stars, streaks and lines come from a
    fixed seed (src/ui/extras/seeded.ts, shared by the openings), so each is its
    own piece and every run is the same; the old opening's stars were two
    repeating tiles. Dev only: `__trkIntroAt(ms)`, `__trkIntroEnd()`.
  - Star Trek eggs: warp streaks (90 seeded lines, every third amber, with a thin
    dark edge so they read on light sections), red alert (edges pulse red three times), a
    visible card beams away and back, and the Vulcan salute with "Live long and
    prosper." One at a time, one every 20 s (the first 20 s after the theme
    loads; club's request 2026-11-29), never the same twice in a row, only while the tab is visible, no cutscene is playing
    and no officer is editing (.adm-bar). Never under reduced motion. Nothing
    flashes more than three times a second. All are aria-hidden and ignore the
    pointer. Stopped when another theme is chosen.
  - Reality Fracture (src/ui/extras/fra.ts, src/styles/fra.css; lazy chunk with
    the theme, about 3.4 kB + 2.9 kB gzip). It is a new look, not only new
    colors, all scoped to `html[data-set="fra"]` and to the nav, page and footer:
    section backgrounds with jagged broken edges (clip-path on the ::before
    layers only, over a dark void on <html>), headings split into two ghost
    colors (text-shadow only, so the reveal still works), "// " before labels,
    cut-corner buttons (whole again on focus, so the ring shows), cracks across
    card faces, hairline fractures instead of dots, a faint crack network on
    #themeFx::after.
  - The opening (anime pass; shot list in design/fra-opening-shot-list.md, about
    4.1 s then a 0.5 s fade): letterbox bars; one crack draws across dark glass; one
    impact frame (white, the cracks and speed lines in black); the camera shakes on
    twos while nine branch cracks race out and light bleeds through; the glass breaks
    into fourteen shards that fly at the camera with smears; in the rift behind, two
    broken rings, rays, sparks and our hooded figure (black, rim-lit) rising as the
    camera dollies in; a rack focus with a chromatic split; a whiteout, under which
    the theme changes. It plays on its own cover; the real page is never transformed.
    Every crack, shard, line and spark is its own piece from a fixed seed (the old
    opening's cracks were one repeating pattern, which looked reused and glitchy).
    Ended by the whiteout's animationend, 7.5 s safety skip, a press or any key skips
    it. Tall screens get a bigger, higher figure; phones drop the heaviest blurs. Dev
    only: `__fraIntroAt(ms)` freezes the opening at a moment, `__fraIntroEnd()`
    removes it. Card faces wear one of three crack patterns, chosen by the card's color.
  - Rifts: with the 20 s beat shared by every theme's eggs (see Egg timing below), a jagged window opens in a visible
    section and shows a copy of that section in the CLUB'S ORIGINAL look, then
    stitches itself shut (about 4.2 s). The copy is a clone of the section,
    placed over it at the same page position, outside <main>, so none of the
    theme's rules reach it. KEEP IT THAT WAY: any rule of a theme's look must be
    scoped to `:is(main, .nav, .foot)` or the rifts will leak the new design.
    The clone keeps ids (their CSS needs them; the original comes first in the
    page so lookups still find it), and is aria-hidden, inert and ignores the
    pointer. Clip-path polygons with the same number of points are animated.
  - Jace Beleren pops in at a screen edge with a short line, then out. Alt
    headings: a heading flickers into an alternate-reality line (not facts about
    the club; the originals are never changed, a pseudo-element draws the line).
    Hidden: the Konami code turns the colors inside out for a moment; pressing
    the club mark in the nav three times calls Jace. The eggs obey the same
    conditions as the Star Trek ones and never overlap.
  - Egg timing: every theme's scheduled eggs play every 20 s (EGG_EVERY_MS in
    src/ui/extras/timing.ts, the first one 20 s after the theme loads). If the
    moment is wrong (hidden tab, shuffle playing, officer editing, another egg
    still on screen) it looks again after EGG_RETRY_MS (2 s) instead of waiting a
    whole beat. Any new theme's eggs should import both constants. Measured
    2026-11-29: Star Trek, Reality Fracture and The Hobbit each start an egg at
    ~20, 40 and 60 s.
  - Test: `?set=fra&intro`, `?set=fra&egg=rift` (or jace, alt, mirror); in dev,
    `window.__fraEgg('rift')`.
  - The Hobbit (src/ui/extras/hob.ts, src/styles/hob.css; lazy chunk with the
    theme, about 2.2 kB + 3.2 kB gzip). A new look scoped to `html[data-set="hob"]`
    and the nav, page and footer: sections with gently rolling hill edges
    (clip-path on the ::before layers only, over deep green on <html>), paper
    grain over the whole page (on #themeFx), a wavy accent underline under h2s,
    "\2726" before labels, pill buttons, a rounder binder, dotted owed boxes, and
    cards in a gold-and-brown wooden frame.
  - The opening (anime pass; shot list in design/hob-opening-shot-list.md, about
    3.6 s then a 0.6 s fade): letterbox bars; a held shot of dusk over three hills,
    stars, fireflies and tall grass near the lens; a push in while the grass slides
    out of frame and blurs (rack focus); a glint on the knob; the round green door
    swings open on warm light, with rays turning out of the doorway and glowing
    dust; one inverted impact frame (cream, the hills, the door's ring and a burst
    of lines in brown ink) with a small bump; a rush through the doorway with warm
    streaks; a warm whiteout, under which the theme changes. It plays on its own
    cover; nothing transforms the real page. The door drawing (DOOR) is shared with
    the hidden door egg. Stars, grass, fireflies, dust, rays and streaks come from
    fixed seeds (src/ui/extras/seeded.ts). Ended by the whiteout's animationend, 7 s
    safety skip; a press or any key skips it. Tall screens bring the line layers
    in. Dev only: `__hobIntroAt(ms)`, `__hobIntroEnd()`.
  - Eggs (same rules as the others): fireflies drift up, a dragon's glow (a
    red-gold light and ripple from an edge, no dragon), a card catches the light,
    and a moonlit map whose marks nobody can read. Hidden: the Konami code
    starts a shower of gold; the club mark in the nav pressed three times opens
    a small round door that says "Welcome. Mind the step."
  - Test: `?set=hob&intro`, `?set=hob&egg=fireflies` (or ember, glint, map,
    door, coins); in dev, `window.__hobEgg('map')`.
  - Marvel Super Heroes (src/ui/extras/msh.ts, src/styles/msh.css; lazy chunk with
    the theme). The look is scoped to `html[data-set="msh"]` and to the nav, page,
    footer and the two corner chips (never to html alone, so the rifts and the
    officer panel are untouched): each section is a printed panel (paper gutter, ink
    border, halftone dots that fade toward one corner, drawn on the ::before only,
    so no stacking context), headings get a hard offset shadow, labels become
    yellow caption boxes, buttons are thick-lined with a hard shadow that presses
    in steps, cards get an ink outline, a dot screen on the art and pink and cyan
    edges printed slightly out of register. `--edge` and `--dot` are the ink line
    and dot color (dark on paper, gold and paper on dark sections). The table
    section paints its own dark background with a shorthand, so msh.css gives it
    its color back. Small motions use steps() ("on twos", the way comics-on-screen
    move). The pink and cyan plate inks are fixed colors on purpose.
  - The opening (anime pass, take 2; shot list in design/msh-opening-shot-list.md,
    about 5.1 s then a 0.6 s fade). Our hero is a plain nameless caped figure (no
    emblem, mask or costume details) drawn as key poses on a small rig in msh.ts
    (Pose, bodyOf, lit: rounded limbs, a torso, a club-purple cape, gold rim light):
    CROUCH_1/2, WIND, LAUNCH, smear(), HANG_1/2, PUNCH (and PUNCH_GOLD for the impact
    frame), LAND. Each pose is its own group, shown only while its own animation runs
    (no fill mode), so poses cut, never cross-fade; the capes swap on twos. Shots: the
    city in five panning layers with our hero crouched on a roof's edge and a caption
    from club.json; the wind-up, launch and smear as he leaps out of frame; a cut to the
    top of the jump against a huge moon (clouds fall past); the punch at the camera,
    the fist growing in steps; one gold-on-black impact frame; "WHAM!", shockwaves and
    debris with shake on twos; a diagonal panel cut onto our cover (his landing pose,
    lit by a burst) whose words slam in one by one; a push with rim light and rack
    focus; a gold-white whiteout under which the theme changes. Lines, stars, windows
    and debris come from fixed seeds; the eggs' bursts stay random. The streak egg's
    flyer is the LAUNCH pose. Ended by the whiteout's animationend, 8 s safety skip; a
    press or any key skips it. Under reduced motion there is no opening. Dev only:
    `__mshIntroAt(ms)`, `__mshIntroEnd()`, `__mshPoses()` (every key pose side by
    side; click to close).
  - The hammer: our own plain hammer hangs from a strap on the pointer and swings
    behind it (a small spring in a requestAnimationFrame loop that stops when
    everything is still). A press pops a starburst. Mouse or pen only, never touch,
    never under reduced motion, hidden during the shuffle and while an officer is
    editing. It ignores the pointer. Started with the eggs, so it follows the same
    reduced-motion rule.
  - Eggs (every 20 s, see Egg timing): a sound-effect burst ("POW!"), speed lines
    with the silhouette and a card that shudders, a yellow narrator caption with a
    Magic joke, and a card reprinted as a halftone "VARIANT". Hidden: the Konami
    code is a team-up (a burst, every card on screen hops); the club mark pressed
    three times shows "Every hero has an origin story. Ours is a {first night's
    day} at {its venue}." (built from club.json, set as text).
  - Test: `?set=msh&intro`, `?set=msh&egg=pow` (or streak, caption, variant,
    teamup, origin); in dev, `window.__mshEgg('pow')`.
  - Teenage Mutant Ninja Turtles (src/ui/extras/tmt.ts, src/styles/tmt.css; lazy chunk
    with the theme). The look, scoped to `html[data-set="tmt"]` and to the nav, page,
    footer and corner chips: every section is a brick wall with a pipe along the top
    (flanges at intervals) and both sides, and a strip of ooze along the bottom edge
    cut into drips by the clip-path (on the ::before only; two drip patterns,
    alternating by section). The pipes, bricks and ooze are layered backgrounds from
    custom properties (`--tmt-ooze`, `--tmt-pipe-h`...). Headings get a dripping ooze
    bar, labels become torn tape, buttons are fat and press down, cards are in a
    cardboard frame. The set's ambient rain streaks are hidden (`#themeFx::before`).
    Pipes slim down on phones so they never touch the text.
  - The opening (about 5 s, skippable): a rat's-eye shot from low in the
    bottom-right corner, looking up and left along a cold blue brick wall (our own
    SVG scene, 1600 x 900, `xMidYMax slice`). The wall's mortar lines, a wall pipe
    and the ledge's lip all run to one vanishing point far off to the left and low,
    so the wall towers over the camera; the near lip hides the turtles, and a pipe
    right in front of the camera is out of focus (blur). Only shadows show: a drum's
    shadow tips over, glowing ooze droplets (teardrops that stretch as they fall,
    nine per turtle from a seeded random, so every run is the same) shower down and
    splat behind the lip; one impact frame (the wall burns white, the shadows go
    black, ink lines burst out); green light floods up the wall (a screen-blended wash)
    and four tiny turtle shadows shake with the camera shaking on twos; then each grows,
    0.1 s after the one before, by cutting through drawn key poses on twos (MID, a
    half-grown hunched shape; SMEAR, the grown shape stretched up the wall; then its
    grown pose with a two-step settle) while light lines close in and the camera shakes
    harder; four big mutant shapes lean toward the top left as the camera tilts up after
    them. The light floods the screen and the theme changes under it. Shot list:
    design/tmt-opening-shot-list.md. Portrait screens get a tighter row and viewBox.
    Driven by the flood's animationend with an 8 s safety skip; a press or any key
    skips it. Skipped under reduced motion. Dev only: `__tmtIntroAt(ms)`,
    `__tmtIntroEnd()`, `__tmtPoses()`.
  - The pizza box: a spinning CSS 3D box (six faces, one lid drawing) fixed in the
    corner where the 3D deck rests. While it is on, `fx.restingHidden` is true and
    the deck's group is hidden at rest (`DeckFx.setRestingHidden`, applied again when
    the 3D chunk arrives); the deck still appears for the shuffle and goes home onto
    the box. Started with the eggs, so it follows the same reduced-motion rule (under
    reduced motion the normal deck stays). Leaving the theme puts the deck back.
  - Eggs (every 20 s, see Egg timing): ooze drips run down the screen; a throwing
    star spins into a card, which wobbles; a pizza slice slides by with "Create a Food
    token." (a Magic joke); a manhole cover pops up with steam; a card is splashed
    and marked MUTATED (also a Magic keyword). Hidden: the Konami code is a pizza
    party; the club mark three times shows "Ooze, pizza and Commander: {first night's
    day} at {its venue}." (as text). Eggs that need a card fall back to the ooze if no
    card is on screen. The slice picture is shared through the `--tmt-slice` custom
    property.
  - Test: `?set=tmt&intro`, `?set=tmt&egg=ooze` (or star, pizza, manhole, mutate,
    party, origin); in dev, `window.__tmtEgg('star')`.
  - Secrets of Strixhaven (src/ui/extras/sos.ts, src/styles/sos.css; lazy chunk with
    the theme). The look, scoped to `html[data-set="sos"]` and to the nav, page,
    footer and corner chips: every section is a page of ruled notebook paper with a
    red margin line (backgrounds on the ::before only; `--rule` and `--margin` are
    the line colors, lighter on dark sections), headings get a gold ink flourish,
    labels become ribbon bookmarks (gold on dark sections), buttons are plaques with
    a gold rim, cards get a gold-leaf frame, and the nav a double gold rule. The table
    section's own dark background is given back, as in the Marvel theme.
  - The opening (anime pass, take 2 style; shot list in design/sos-opening-shot-list.md,
    about 5.1 s then a 0.6 s fade). It tells our own story, not the old owl-delivers-a-
    letter one (too close to a famous school-of-magic story): our student, up late in
    a tower study, writes a spell with a quill and it comes alive. The student is drawn
    as key poses on the shared pose rig (src/ui/extras/rig.ts: Pose, bodyOf, lit) in
    sos.ts: WRITE_1/2 (the hand swaps on twos), RAISE, smear(), STRIKE. Shots: the study
    (shelves of seeded book spines, an arched window with stars, the moon and our castle,
    a candle whose flame swaps on twos, an owl gliding past outside) with a slow push in;
    the notebook page inking its spell circle line by line, which glows gold; the
    student springs up, quill raised (held), a smear, the strike, with lines closing in;
    one impact frame (cream paper, the student and lines in ink); the spell erupts
    (the circle rushes at the camera turning in steps, books flap away, pages swirl,
    sparks in the five color pairs spiral out, shake on twos); a page rises and inks
    "Welcome, new student." and the club's name and nights (from club.json, as text),
    with a push, a gold rim light and a rack focus; a warm whiteout under which the
    theme changes. Driven by the whiteout's animationend with an 8 s safety skip; a press
    or any key skips it. Dev only: `__sosIntroAt(ms)`, `__sosIntroEnd()`,
    `__sosPoses()`.
  - Eggs (every 20 s, see Egg timing): an owl crossing, an ink blot, a fractal
    blooming from a bottom corner (a seven-level tree drawn branch by branch), paint
    arcs, books flapping like birds, and a pop quiz on an index card (a Commander
    rules question, the answer a beat later). Hidden: the Konami code sets off
    finals-week fireworks; the club mark three times shows "Office hours: {first
    night's day}s, {time}, at {venue}." (as text). None needs a card on screen.
  - Test: `?set=sos&intro`, `?set=sos&egg=quiz` (or owl, ink, fractal, paint, books,
    finals, office); in dev, `window.__sosEgg('quiz')`.
  - Lorwyn Eclipsed (src/ui/extras/ecl.ts, src/styles/ecl.css; lazy chunk with the
    theme). The look, scoped to `html[data-set="ecl"]` and to the nav, page, footer and
    corner chips: every section ends in a row of petal scallops (a CSS mask on the
    ::before only, over deep green on <html>) and carries a faint leaf pattern
    (`--leaf-tile`, light leaves on dark sections); headings get a leafy vine
    underline, labels are leaf-shaped tags, buttons are cut like leaves, and cards
    glow softly at the edge. The table section's own dark background is given back.
  - The opening (about 4.2 s): a meadow at midday under a blue sky; the moon slides
    over the sun and the sky and meadow turn to violet dusk (the meadow's fill is
    animated), stars come out, the corona flares with a last bead of light at its rim,
    glowing lights rise from the grass, and the corona's flash fills the screen as the
    theme changes. Driven by the flash's animationend with a 7 s safety skip; a press
    or any key skips it.
  - Eggs (every 20 s, see Egg timing): a glowing light that zips along a random curve
    with a trail (CSS offset-path), a moment of night with "Day becomes night.",
    drifting petals, vines creeping in from an edge, a row of glowing mushrooms, and a
    caption with a Magic joke. Hidden: the Konami code makes a full eclipse; the club
    mark three times shows "The table is set: {first night's day}s, {time}, at
    {venue}." (as text). None needs a card on screen.
  - Test: `?set=ecl&intro`, `?set=ecl&egg=wisp` (or night, petals, vines, shrooms,
    caption, eclipse, table); in dev, `window.__eclEgg('wisp')`.
  - Avatar: The Last Airbender (src/ui/extras/tla.ts, src/styles/tla.css; lazy chunk
    with the theme). The look, scoped to `html[data-set="tla"]` and to the nav, page,
    footer and corner chips: every section is a scroll panel (a framed double border
    drawn with inset shadows on the ::before, faint cloud swirls from `--swirl`,
    lighter on dark sections), a brush stroke under headings, red seal stamps for
    labels, and a thin gold rim on buttons and cards. The table section's own dark
    background is given back.
  - The opening (about 4.8 s, then the fade): four scenes in the club's order, each
    about a second, between cinema bars: fire (flames surge up and flicker, embers),
    earth (the screen rumbles, rock pillars burst up, dust), water (a great wave
    sweeps across, spray), air (wind spirals unwind and turn, streaks race across).
    Then four glowing orbs, one per element, spin together and merge into one light
    that fills the screen as the theme changes. The scene times live in SCENES in
    tla.ts; every piece reads its scene's start from `--s`. Driven by the flash's
    animationend with an 8 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): rising embers, pebbles tossed up by a tremor,
    ripples on still water, a gust of wind, the four orbs circling once, and a
    four-color Magic joke. Hidden: the Konami code bursts all four elements at once;
    the club mark three times shows "Meet us at the table: {first night's day}s,
    {time}, at {venue}." (as text). None needs a card on screen.
  - Test: `?set=tla&intro`, `?set=tla&egg=embers` (or pebbles, ripple, gust, orbs,
    caption, burst, table); in dev, `window.__tlaEgg('orbs')`.
  - Marvel's Spider-Man (src/ui/extras/spm.ts, src/styles/spm.css; lazy chunk with
    the theme). The look, scoped to `html[data-set="spm"]` and to the nav, page, footer
    and corner chips: a faint web in one top corner of every section, alternating
    sides (`--web`, light on dark sections), a thread with a tiny spider hanging from
    the heading underline, newspaper-slug labels with a red bar, a red rim on buttons
    and a silver thread rim on cards. The table section's own dark background is
    given back.
  - The opening (about 5.2 s, then the fade) follows the shot list in
    design/spm-opening-shot-list.md. The editor's office at night (`.spm-s1`: our own
    SVG editor EDITOR, the wall OFFICE, a window with blinds): a slow push in, a desk
    slam with a screen shake and papers flying, two speech bubbles. A whip pan to the
    photographer's desk (`.spm-s2`: our own photographer KID from behind, a window, a
    laptop whose screen is page elements): three club photos appear in a post, the
    pointer clicks Post, a "Posted" toast, then the site slides up over it like a new
    tab and the camera pushes into the screen; a pale flash hands over to the page.
    The bubbles, the post's name and caption and the site's name come from club.json
    and are set as text. Driven by the flash's animationend with an 8 s safety skip;
    a press or any key skips it. Change the timing in the shot list first, then in
    spm.css.
  - Eggs (every 20 s, see Egg timing), drawn as SVG constants in spm.ts (BRUTE, HOLE,
    GOBLIN, SWINGER, and EDITOR from the opening). The smash: a hole cracks open at a
    screen edge, rubble and dust fly, the screen shakes (the layer's `translate`; the
    right-side mirror is on `.flip`'s transform), and the brute bursts out, pauses and
    charges across. The chase: the goblin's rocket streaks across with a smoke trail,
    and the photographer swings after it on a line (a pendulum on `.swing`). The boss:
    the editor pops up from the bottom edge (desk hidden) and yells one of our own lines
    (BOSS_LINES, set as text). These three come up most often; the small ones still
    play: a spider drops on its thread and climbs back, a web is spun in a corner, a
    spinning newspaper with a joke Magic headline, a single photographer's flash.
    Hidden: the Konami code spins webs in all four corners; the
    club mark three times spins in "{club} meets {first night's day}s at {venue}" (as
    text). None needs a card on screen.
  - Test: `?set=spm&intro`, `?set=spm&egg=smash` (or chase, boss, spider, corner,
    news, camera, webs, paper); in dev, `window.__spmEgg('news')`.
  - Edge of Eternities (src/ui/extras/eoe.ts, src/styles/eoe.css; lazy chunk with the
    theme, about 6.6 kB script + 10.6 kB CSS, 6 kB gzip). The look, scoped to
    `html[data-set="eoe"]` and to the nav, page, footer and corner chips: every
    section is a starfield panel with two cut corners (a star tile, `--star-tile`,
    and a chamfered clip-path on the ::before only, over deep space on <html>; light
    stars on dark sections), a glowing scanner line under headings, labels as HUD
    readouts with "▸ ", and a cyan glow ring on buttons, cards, the nav and the
    corner chips. The table section's own dark background is given back.
  - The opening (about 4.7 s, then the fade): deep space with a nebula and two star
    layers; a ringed planet drifts past; a black hole grows (a black core with a
    bright photon ring, a tilted spinning disk whose front half crosses the core, a
    soft lensed arc above); the stars spiral into it, the view dives into the hole and
    a flash fills the screen as the theme changes. Driven by the flash's
    animationend with a 7.5 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): a comet on a curved path (CSS offset-path), a
    probe drifting past with a blinking light, a planet rising at an edge, a scanner
    sweep followed by a readout (Magic jokes), an astronaut floating past and waving,
    and a HUD caption with a Magic joke. Hidden: the Konami code is a meteor shower;
    the club mark three times shows "Next launch: {first night's day}s, {time}, at
    {venue}." (as text). None needs a card on screen.
  - Test: `?set=eoe&intro`, `?set=eoe&egg=comet` (or probe, planet, scan, astro,
    caption, shower, launch); in dev, `window.__eoeEgg('scan')`.
  - Final Fantasy (src/ui/extras/fin.ts, src/styles/fin.css; lazy chunk with the
    theme, about 9.1 kB script + 11.2 kB CSS, 7 kB gzip). The look, scoped to
    `html[data-set="fin"]` and to the nav, page, footer and corner chips: every
    section is a menu window with rounded corners and a double border (a rounded
    clip-path inset and inset shadows on the ::before only, over a dark screen on
    <html>; `--frame` is the border color, purple on light sections and the pale
    accent on dark ones, and `--fin-bg` repeats the section's own color between the
    lines). Labels get a "▶" cursor, buttons show it beside them on hover or
    keyboard focus, cards get a silver edge, and the nav and corner chips are framed.
    The table section's own dark background is given back.
  - The opening (about 4.4 s, then the fade): a calm sea at night; our crystal rises
    from the water and glows; a dialogue window slides up and types "{club} has joined
    your party." and the nights (from club.json, as text); the screen swirls and bursts
    into crystal shards, a flash fills it and the theme changes. Driven by the flash's
    animationend with an 8 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): damage numbers (Commander numbers, a "Miss" and
    a green heal) pop and bounce off a card on screen, which flinches (or the middle of
    the screen if no card shows); a "Level up!" window with three joke stats; our
    airship drifts across; small crystals float up; a chest pops up and opens on a joke
    prize (its window goes to the top of the screen); a dialogue window with a Magic
    joke. Hidden: the Konami code is a victory (every card on screen hops, "Victory!",
    crystals); the club mark three times shows a circle of light and "Progress saved.
    Next session: {first night's day}s, {time}, at {venue}." (as text). Window lines
    are typed in with a clip-path reveal and wrap when they are long.
  - Test: `?set=fin&intro`, `?set=fin&egg=damage` (or levelup, airship, crystals,
    chest, caption, victory, save); in dev, `window.__finEgg('chest')`.
  - Tarkir: Dragonstorm (src/ui/extras/tdm.ts, src/styles/tdm.css; lazy chunk with
    the theme, about 8.5 kB script + 13 kB CSS, 7 kB gzip). The look, scoped to
    `html[data-set="tdm"]` and to the nav, page, footer and corner chips: every
    section carries faint wind streaks (`--wind`, light on dark sections) and ends
    in a jagged mountain ridge (a clip-path on the ::before only, two ridges
    alternating, over a dark storm sky on <html>); headings get three claw marks,
    labels are swallowtail pennants, and buttons, cards, the nav and the corner chips
    catch an amber light. The table section's own dark background is given back.
  - Our dragon is one SVG constant, DRAGON in tdm.ts, seen from below; its wings are
    groups that beat (tdm-flapL / tdm-flapR) and its colors come from --dk, --rim and
    --eye, so the shadow egg reuses it as a dark blur. VORTEX is five curved cloud arms.
  - The opening (about 4.1 s, then the fade): a steppe at dusk with two mountain
    ranges; storm clouds roll in from both top corners and the sky darkens; the clouds
    twist into a vortex; two bolts of lightning, half a second apart; our dragon
    bursts out of the vortex and flies straight at us until it fills the screen; a
    flash of lightning, and the theme changes under it. Lightning fills forwards
    only, never backwards, so it flashes only at its moment. Driven by the flash's
    animationend with an 8 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): a dragon's shadow sweeps across the screen;
    lightning strikes a card on screen, which flares (or a random spot if none
    shows); a gust of wind with leaves; a storm rolls in from the top, dims the page,
    rains and flashes once; five plain banners in the club's five colors rise and
    flutter; a dragon flies across the sky; a pennant with a Magic joke. Hidden: the
    Konami code is a dragonstorm (a vortex on a dark disc, three dragons bursting
    out); the club mark three times shows "The storm gathers: {first night's day}s,
    {time}, at {venue}." (as text).
  - Test: `?set=tdm&intro`, `?set=tdm&egg=shadow` (or strike, gust, storm, banners,
    dragon, caption, dragonstorm, gather); in dev, `window.__tdmEgg('strike')`.
  - Aetherdrift (src/ui/extras/dft.ts, src/styles/dft.css; lazy chunk with the theme,
    about 6.5 kB script + 11.7 kB CSS, 6 kB gzip). The look, scoped to
    `html[data-set="dft"]` and to the nav, page, footer and corner chips: every
    section is a stretch of track with faint speed streaks (`--speed`, light on dark
    sections), a kerb along its top (`--kerb`, from the theme's gold) and a banked
    bottom edge that leans the other way on every second section (a clip-path on the
    ::before only, over dark asphalt with a dashed lane line on <html>); headings get
    a checkered strip, labels are slanted race plates, buttons are slanted (square
    again on keyboard focus, so the ring shows), and cards glow like a thruster. The
    table section's own dark background is given back.
  - Our racer is two SVG constants in dft.ts: RACER_BACK (the opening, from behind)
    and RACER_SIDE (the eggs); FLAG is a checkered flag whose cloth waves.
  - The opening (about 4.2 s, then the fade): a night track with the stands' lights
    on the horizon; five start lights come on red one by one, then all go out and
    "GO!" flashes; our racer launches down the track (a tilted CSS plane whose kerbs
    and lane line start rushing), speed lines burst out, a checkered wipe crosses the
    screen and a flash hands over to the page. The lights use no fill mode, so each is
    on only while its own animation runs. Driven by the flash's animationend with an
    8 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): our racer zooms across with a glowing trail; a
    checkered flag rises in a corner and waves; a small start-light countdown and
    "GO!"; a card on screen gets a speed boost (it lunges, streaks trail from it; a
    racer instead if no card shows); skid marks and a puff of dust; a race plate with
    a Magic joke. Hidden: the Konami code is a photo finish (three racers and a
    banner); the club mark three times shows "Starting grid: {first night's day}s,
    {time}, at {venue}." (as text).
  - Test: `?set=dft&intro`, `?set=dft&egg=racer` (or flag, lights, boost, skid,
    caption, finish, grid); in dev, `window.__dftEgg('boost')`.
  - Innistrad Remastered (src/ui/extras/inr.ts, src/styles/inr.css; lazy chunk with
    the theme, about 7.6 kB script + 11.5 kB CSS, 6.5 kB gzip). The look, scoped to
    `html[data-set="inr"]` and to the nav, page, footer and corner chips: every
    section carries faint gothic window tracery (`--tracery`, light on dark sections)
    and ends in a row of iron fence spikes (a CSS mask on the ::before only, over a
    dark night on <html>); headings get an ornamental rule with a diamond, labels are
    arched plaques, buttons are arched and candle-lit, and cards glow in the
    moonlight. The table section's own dark background is given back.
  - The drawings are SVG constants in inr.ts: BAT (wings flap), MANOR (a hill and our
    old manor with a bell tower and one lit window), WOLF (sitting on a crag; its head
    lifts to howl), GHOST and CANDLE.
  - The opening (about 4.2 s, then the fade): a starry night over the hill and manor;
    a full moon rises behind thin clouds and fog drifts in; our wolf in front of the
    moon lifts its head and howls; a swarm of bats (seeded, so every run is the same)
    bursts out of the bell tower and flies at us; the moon swells until its light fills
    the screen and the theme changes under it. Portrait screens put the wolf on a rock
    spire to the right, because the manor fills the middle. Driven by the flash's
    animationend with an 8 s safety skip; a press or any key skips it.
  - Eggs (every 20 s, see Egg timing): a flock of bats; a moon rising at an edge with
    the wolf howling; a sheet ghost floating up; three candles that rise, flicker and
    blow out into smoke; a bank of fog; a card on screen transforms (flips over under a
    pale glow and back; bats instead if no card shows); a gothic plaque with a Magic
    joke. Hidden: the Konami code makes night fall (the page darkens under a moon, and
    bats); the club mark three times shows "The candles are lit: {first night's day}s,
    {time}, at {venue}." (as text).
  - Test: `?set=inr&intro`, `?set=inr&egg=bats` (or moon, ghost, candles, fog, flip,
    caption, night, candlelit); in dev, `window.__inrEgg('flip')`.
  - Returning visitors with a saved theme see the club colors for a moment
    before the theme loads (it loads after the page).
- design/ - concept board, approved mockup, logo sources. Reference only.
- demo/ - the Artifact 5 demo video and the script that makes it (record.mjs).
  Playwright (playwright-core) drives the installed Google Chrome through a scripted,
  read-only walkthrough of the live site (it never ticks the guest-list box or signs
  in); Chrome's screencast hands over each frame with its time; captions and the title
  and end cards are drawn on the page, so they are burned in; ffmpeg-static builds an
  H.264 mp4 at 1280 x 720, 30 fps; ffprobe-static checks the length (60-120 s, or the
  run fails). Scratch frames go to demo/.frames/ (ignored). The walkthrough drives the
  page by ids and button words (#heroFan, #setPick, #signName, #signCommander,
  #binder, .pz-box, "Next page", "Turn the box", "Officer sign-in"): if those change,
  update record.mjs. Scrolling waits for Lenis to settle between wheel turns, or it
  overshoots.
- .github/workflows/deploy.yml - builds the site and publishes it to GitHub
  Pages on every push to main. Every push to main goes live, so only push
  work that has been approved.
- public/.nojekyll - tells Pages to serve the files as they are.

## Rules the code depends on
- Layering: section backgrounds are painted on ::before / ::after at
  z-index -2, the canvas is at -1, text is above. A section must never create
  a stacking context (no transform, opacity, filter, z-index or
  container-type on .sec or .hero), or its background will cover the canvas.
- Do not let GSAP transform an element whose pose is set with the CSS
  `rotate` / `translate` properties. GSAP bakes those into an inline
  transform and CSS keyframes on them stop working. Instead have JS set a
  CSS variable and let the stylesheet use it (see --px, --py, --sp in
  hero.css).
- Entrance animations hide their start state only under `.js` and only
  until the section gets `.is-ready`, with a CSS failsafe that reveals
  everything after 4 seconds if the script never runs.
- The cutscene is hybrid on purpose: table cards are DOM (crisp text, real
  links, readable by screen readers) and only the flying deck is 3D. During
  it, html gets class `cutscene`, which lifts the canvas above everything.
- The table layout assumes exactly two nights and two events.
- Binder page turns. At rest a page is a plain grid in reading order. For
  the length of a turn its pockets are moved into column strips nested
  inside each other, so each column hinges on the one before and the page
  bends. Rules that keep it working:
  - The folded layout must match the resting grid to the pixel (same gap,
    same pocket size), or the page jumps when a turn starts. All pockets
    share one aspect ratio for this reason.
  - Nothing between .b-stage and a .b-strip may get opacity, filter or
    overflow: those flatten the 3D bend.
  - Moving pockets replays CSS arrival animations, so the binder gets
    `.settled` before the first turn and the arrival rule excludes it.
  - JS only sets --a, --sh and --under; members.css applies them.
  - Buttons turn pages too, and under reduced motion pages swap at once.
- When the cutscene plays: on a click of the hero card or "Replay the
  shuffle" (always), and by itself the first time the visitor scrolls from
  the top into the table (once per browser tab, remembered in
  sessionStorage under `mtguwt:dealt`). It never auto-plays when the
  visitor arrived part-way down the page or is travelling to an in-page
  link. Click, Escape, or trying to scroll on all skip it.
- The table leans toward the pointer (--tx / --ty on #table). It must lie
  flat while cards are dealt, because their landing spots are measured on
  it: `.cutscene .tbl { transform: none }`.
- src/ui/tracker.ts - the "N / 7 played" counter under the corner deck.
- Magic-coded layer (club request, 2026-11-22: "feel very magic coded for actual
  magic players"). Original wording and layout only; no official art or symbols.
  - Turn tracker (src/ui/phases.ts, `.phases` in layout.css, #phases in
    index.html): bottom-left HUD, aria-hidden, "Turn 1" plus the current phase and
    eight pips. Untap = hero, Upkeep = table, Draw = club, Main phase 1 = nights,
    Combat = members, Main phase 2 = events and watch, End step = join, Cleanup =
    footer. It is in the theme SCOPE (themes.ts) so sets recolor it, and hidden
    during the cutscene.
  - Real-card anatomy on every card: type lines are written like a real card's
    ("Legendary Enchantment — Club", "Land — Iruda Cafe", "Sorcery — Weekly",
    "Legendary Creature — President"). Events take an optional `cardType` (empty
    means "Event"). Optional italic `flavor` under the card text (cards.json for the
    club, members and visitor cards; `flavor` on a night in club.json and on an
    event in events.json), and an "Illus. {artist}" credit on member cards that wear
    Scryfall art. Flavor shows only when the card is 190px wide or more, the credit
    at 140px or more (container queries), so small table cards stay clean. Flavor is
    aria-hidden. All fields are editable in the officer panel. Flavor lines are
    jokes, never new facts about the club.
- Testing scroll logic in a hidden pane: `__st.update()` (dev only) forces
  ScrollTrigger to re-check after a scripted scroll.
- Testing animation: in dev, `window.__gsap` is exposed. Pause with
  `__gsap.globalTimeline.pause()` and set a timeline's `.time()` to inspect
  a frame. If the browser pane is hidden, frames only advance on capture.
- Performance rules that came out of QA, each backed by a measurement:
  - Screens 700px wide or less load three.js on the first touch, scroll or
    key press, not at page load (main.ts). At load it blocked a slow phone
    for about a second.
  - The scene is drawn only when something changed. Anything that moves a
    3D object must call `stage.invalidate()`. On phones the resting deck
    does not sway, so a still page draws nothing.
  - The hero headline must not fade in from invisible. It is the largest
    element on the first screen and the fade delayed "largest paint" from
    1.4 s to 3.5 s in the phone test. It rises without fading.
  - The headline and text fonts are preloaded in index.html. Display, mono
    and handwriting fonts ship Latin only.
  - Looping animations pause while their section is off screen. Add new
    loops to the [data-offscreen] list in motion.css. Do not use a
    catch-all selector there.
- A timeline handed to `run()` in table.ts gets its onComplete replaced.
  Put end-of-timeline work in a `.call()` step, never in the timeline's own
  onComplete (this once left the deck stuck after a full shuffle).
- Reduced motion zeroes animation delays as well as durations.
- Third-party content (YouTube) loads only after a press, never at page load,
  and no page address or typed text may reach an iframe except through the
  checked-id helpers in src/content/youtube.ts.
- Never write a brand color into a stylesheet as a hex or rgba(); use the
  token (or color-mix() of it), or a set theme cannot recolor it.
- The theme layer #themeFx is always on screen, so it is not in the
  [data-offscreen] list; browsers throttle it when the tab is hidden.
- A theme's look (shapes, edges, overlays) must be scoped to
  `html[data-set="<code>"] :is(main, .nav, .foot)`, never to html alone: the
  Reality Fracture rifts show a copy of the page outside those, and the
  officer panel must keep its own look.
- Test switches, usable on any build: add `?reduce-motion` to force reduced
  motion, `?fps` for a frame-rate readout, `?set=fin` (any set code) to see a
  theme without saving it, `?set=none` for the club colors, `?set=trk&intro`
  to play a theme's opening on load, `?set=trk&egg=warp` (or redalert, beam,
  vulcan) to see an Easter egg 1.5 s after the page loads, and for Reality
  Fracture `?set=fra&egg=rift` (or jace, alt, mirror), and for The Hobbit
  `?set=hob&egg=fireflies` (or ember, glint, map, door, coins), and for Marvel
  Super Heroes `?set=msh&egg=pow` (or streak, caption, variant, teamup, origin), and
  for Ninja Turtles `?set=tmt&egg=ooze` (or star, pizza, manhole, mutate, party,
  origin), for Secrets of Strixhaven `?set=sos&egg=quiz` (or owl, ink, fractal,
  paint, books, finals, office), for Lorwyn Eclipsed `?set=ecl&egg=wisp` (or
  night, petals, vines, shrooms, caption, eclipse, table), for Avatar
  `?set=tla&egg=embers` (or pebbles, ripple, gust, orbs, caption, burst, table), and
  for Spider-Man `?set=spm&egg=smash` (or chase, boss, spider, corner, news, camera,
  webs, paper), for Edge of Eternities `?set=eoe&egg=comet` (or probe, planet,
  scan, astro, caption, shower, launch), for Final Fantasy `?set=fin&egg=damage`
  (or levelup, airship, crystals, chest, caption, victory, save), for Tarkir:
  Dragonstorm `?set=tdm&egg=shadow` (or strike, gust, storm, banners, dragon,
  caption, dragonstorm, gather), for Aetherdrift `?set=dft&egg=racer` (or flag,
  lights, boost, skid, caption, finish, grid), and for Innistrad Remastered
  `?set=inr&egg=bats` (or moon, ghost, candles, fog, flip, caption, night, candlelit).
- Card links and buttons take their accessible name from their visible
  text. Extra words for screen readers go in the `label` option, which adds
  hidden text; do not use aria-label on cards.
- three.js is loaded with a dynamic import so the text shows first. Keep
  three imports out of main.ts and anything main.ts imports statically.
- The mockup is the visual spec. When building a section, port its markup
  and CSS from design/mockup.html, then replace the 2D stand-ins with 3D.
- Sections still to build are marked with a dashed `.stub` note in the page.

## How we work
Work in phases. At the end of each phase: stop, show the result (with
screenshots), and wait for approval before starting the next. Do not jump
ahead. Commit at the end of every phase and add an entry to LOG.md every
session.

1. Discovery - done 2026-11-14
2. Creative direction - done 2026-11-14. Picked C, "Top Deck" (see below)
3. Design - done 2026-11-14. Approved mockup: design/mockup.html
4. Foundation - done 2026-11-14
5. Sections - one at a time, each approved before the next:
   hero (done 2026-11-14), table + shuffle cutscene (done 2026-11-15),
   club (done 2026-11-15), nights (done 2026-11-15), members (done
   2026-11-15), events (done 2026-11-15), join (done 2026-11-15)
6. Motion and 3D polish - first pass done 2026-11-15
7. QA - done 2026-11-15. Results are in LOG.md.
8. Deploy - live on GitHub Pages 2026-11-15 at
   https://rosiesuchoi.github.io/UWT_TheGathering/. Checks are in LOG.md.
9. Additions asked for on 2026-11-15, each approved before it is pushed
   (a push goes live):
   - Officers in the binder, visitors sign their own card, binder pages
     turn by drag - approved and pushed 2026-11-15.
   - A prize box for the giveaway that can be turned around, in the events
     section. First as an original drawing - approved and pushed
     2026-11-15. The club then sent photos of all six sides and asked for
     the real box - approved and pushed 2026-11-15.
   - Officer panel: sign in with a GitHub token, edit words, members, club
     details and the two nights, and save as one commit that deploys by
     itself - built, approved and pushed 2026-11-15. First real save
     with a real token worked 2026-11-15 (two commits, both deployed).
   - Integrations asked for 2026-11-21, each approved before it is pushed:
     1. Scryfall stand-in art for member cards - approved and pushed.
     2. Video section (live stream, replays, short intros) - approved and
        pushed. The club has no channel or videos yet (see Content still owed).
     3. Favorite-set themes (sets released 2024-11-21 to 2026-11-21) - approved
        and pushed, 14 sets. Secret Lair parked by the club.
10. Magic-coded layer, so the site speaks to real Magic players:
   - Turn tracker and real-card anatomy (type lines, flavor text, "Illus."
     credit) - approved and pushed.
   - Still proposed, not started: a Magic-vocabulary pass over the copy (shown
     before and after first), real-card Easter eggs, and Magic references per
     set theme.
11. Set extras: an opening, Easter eggs and sometimes a new look for each
   favorite set, one at a time in reverse release order, each shown with frames
   and pushed only on approval:
   - Star Trek - pushed.
   - Reality Fracture - pushed.
   - The Hobbit - pushed.
   - Marvel Super Heroes - pushed.
   - Secrets of Strixhaven - pushed (built after the others; it was skipped
     by mistake at first).
   - Teenage Mutant Ninja Turtles - pushed (opening reworked twice at the
     club's request).
   - Lorwyn Eclipsed - pushed.
   - Avatar: The Last Airbender - pushed.
   - Marvel's Spider-Man - pushed.
   - Edge of Eternities - pushed.
   - Final Fantasy - pushed.
   - Tarkir: Dragonstorm - pushed.
   - Aetherdrift - pushed.
   - Innistrad Remastered - pushed. With it, every set in the picker has its extras.
   - Shared by all: Easter eggs every 20 seconds - pushed.
12. Officer cards wear popular commanders from the picked set, crossover sets
   included (club decision) - approved and pushed.
14. Final update (asked for after the course wrap-up), one feature at a time, each
   pushed only on approval:
   - Card editor and prize box editing in the officer panel - pushed.
   - A favorite commander on the join form - pushed.
   - A shared binder (visitors' names seen in every browser, officers remove
     cards) - pushed and switched on (Supabase set up). Storage: Supabase (owner's choice,
     2026-12-13), with officer approval before a name shows. Works once the owner
     sets up the project (supabase/README.md).
   - A joining moment that shows the visitor counted - pushed. With it, the final
     update is done.
13. Wrap-up for the course - to do:
   - Get the site ready for the final show and tell (Monday, December 7).
   - Fill in the Artifact 5 portfolio card: title, link
     (https://rosiesuchoi.github.io/UWT_TheGathering/), a short reflection. A draft
     is in design/portfolio-card.md, to be edited into the owner's own words.
   - Submit the portfolio link on Canvas by Sunday, December 13, 11:59 PM.
   - Demo video (its own Canvas assignment, due Wednesday, December 16, 11:59 PM):
     60-120 s, captioned, made by a script in demo/, committed as an mp4 and linked
     from the Artifact 5 card. Made: demo/mtguwt-demo.mp4 (about 107 s), linked from
     design/portfolio-card.md.

Verify by running the site and looking at it. If something is not working or
was skipped, say so plainly.
