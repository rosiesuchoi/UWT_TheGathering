# Favorite Set Anime Entrance Videos — MAPPA & ufotable Sakuga Prompt Pack

How to drop true **24fps MAPPA / ufotable studio-grade anime entrance clips** into any of the 14 Favorite Sets for **\$0** with **zero code changes**.

---

## 1. Zero-Config Drop-In Workflow

1. Generate a **5–6 second, 16:9** 24fps anime clip using any **free** video generator:
   - **Free daily-credit web tiers:** Kling Web (free daily credits), Hailuo / MiniMax, PixVerse, Luma Dream Machine, Runway free tier.
   - **Free unlimited local GPU (NVIDIA):** ComfyUI + **Wan 2.1 I2V (14B or 1.3B)** or **LTX-Video** seeded with the painted first frames below.
2. *(Recommended for fast GitHub Pages loading)* Compress to ~1–2.5 MB with `ffmpeg`:
   ```bash
   ffmpeg -i raw.mp4 -vf "scale=1280:-2" -c:v libx264 -crf 24 -preset slow -movflags +faststart -an public/intros/tdm.mp4
   ```
   *(Drop `-an` if your clip includes anime SFX/music—the player automatically tries unmuted playback on dropdown clicks and falls back to muted autoplay if a browser blocks sound.)*
3. Save the file directly into **`public/intros/<code>.mp4`** (or `.webm`) using the exact set code below.
4. **That's it!** Vite's `virtual:intro-videos` plugin (`vite.config.ts`) automatically detects the clip in dev and production builds, plays it fullscreen with cinema bars + instant skip, and fires a **pure CSS 3D screen shatter** (`tdm`, `fra`) or set-tinted light bloom right at the climax. Any set without a video file automatically plays its built-in ufotable/MAPPA composited fallback.

### Preview & Test Switches
- `/?set=tdm&intro` — plays `public/intros/tdm.mp4` automatically once added
- `/?set=tdm&intro&introMode=fallback` — forces the built-in ufotable/MAPPA composited fallback
- `/?set=tdm&intro&introMode=svg` — forces the original lightweight SVG intro

---

## 2. Ready-to-Upload First Frames (for Image-to-Video)

Seeding Image-to-Video (I2V) with a painted key-art frame produces **far stronger MAPPA / ufotable anatomy, lighting, and fluid limb motion** than text-only generation. These painted 16:9 plates are already in `public/intros/`:
- `tdm`: `tdm-ugin-rise.webp` (Ugin manifesting) or `tdm-steppe.webp` (Tarkir storm steppe)
- `inr`: `inr-manor.webp` (Moonlit gothic manor)
- `dft`: `dft-grid.webp` (Cyber night starting grid & hover racer)
- `eoe`: `eoe-nebula.webp` (Ringed gas giant & cosmic nebula)
- `ecl`: `ecl-meadow.webp` (Sunlit fairytale meadow)
- `tla`: `tla-fire.webp`, `tla-earth.webp`, `tla-water.webp`, `tla-air.webp`

---

## 3. Magic (In-Universe) Sets — 7 MAPPA / ufotable Sakuga Prompts

### `tdm` — Tarkir: Dragonstorm (`public/intros/tdm.mp4`)
*Recommended first frame: `public/intros/tdm-ugin-rise.webp`*
> High-budget 24fps theatrical Japanese 2D anime sakuga action sequence in the style of ufotable (Fate/stay night: Heaven's Feel) and MAPPA (Jujutsu Kaisen S2), 5 seconds, 16:9. Starting on a colossal ethereal silver-white and translucent cyan Spirit Dragon (Ugin) hovering before a roaring twilight dragonstorm vortex; its luminous turquoise eyes snap open with an anamorphic cyan lens flare as massive articulated spectral wings sweep smoothly outward and forelimbs flare wide in fluid frame-by-frame animation, whipping colorless turquoise spirit-fire embers and crackling lightning arcs into orbiting geometric planeswalker rings. A dramatic speed-ramped camera whips around into a heroic low-angle close-up as Ugin rears his neck back, jaws opening wide to unleash a blinding torrent of turquoise-white ghostfire straight into the lens, triggering a stark black-and-white sakuga impact frame and crystalline air shockwaves that shatter into dazzling cyan-white light at the end. Crisp hand-drawn anime linework, volumetric ufotable lighting and particle compositing, zero text, zero card borders, zero logos.

### `inr` — Innistrad Remastered (`public/intros/inr.mp4`)
*Recommended first frame: `public/intros/inr-manor.webp`*
> High-budget 24fps theatrical Japanese 2D gothic anime sakuga sequence in the style of ufotable (Fate/stay night: Heaven's Feel) and MAPPA, 5 seconds, 16:9. Dynamic camera swoops rapidly past rain-swept gothic cathedral spires beneath a towering silver full moon as ink-black bats scatter into crimson mist. Descending fluidly from the moonlight, a pale-haired archangel warrior in dark gothic armor flares enormous feathered wings and grips a gleaming silver-gold spear with both hands—her billowing dark cloak and silver hair flowing organically in 24fps animation. She pivots mid-air and drives the spear downward in a sweeping speed-ramped strike, unleashing a blinding pillar of golden-white moonlight, flying embers, and stark impact-frame shockwaves that fill the frame. Rich volumetric moonlight god-rays, deep gothic contrast, crisp hand-drawn cel animation, zero text, zero logos.

### `dft` — Aetherdrift (`public/intros/dft.mp4`)
*Recommended first frame: `public/intros/dft-grid.webp`*
> High-budget 24fps theatrical Japanese 2D cyber-racing anime sakuga sequence in the style of MAPPA (Chainsaw Man) and Redline, 5 seconds, 16:9. On a rain-slick neon night street circuit, overhead crimson race-start lights snap off to electric green; a sleek teal-and-gunmetal dual-thruster hover racer roars to life as a pilot shifts gears inside the glowing cockpit and twin plasma turbines ignite with violent cyan-gold backfire. A kinetic low-angle tracking camera whips past the chassis at supersonic speed as raindrops stretch into blazing anamorphic neon streaks, fiery amber-orange nitro flames and sparks erupting around the hull with brief chromatic-aberration shock punches, accelerating straight into a blinding amber-white finish flash. Crisp cel-shaded anime motion smears, heavy speed-ramping, zero text, zero numbers, zero logos.

### `eoe` — Edge of Eternities (`public/intros/eoe.mp4`)
*Recommended first frame: `public/intros/eoe-nebula.webp`*
> High-budget 24fps theatrical Japanese 2D sci-fi anime sakuga sequence in the style of ufotable volumetric compositing and Makoto Shinkai, 5 seconds, 16:9. A sweeping orbital camera glides past a colossal luminous ringed gas giant in a deep indigo-violet starfield as a lone armored cosmic sentinel turns smoothly in zero gravity, cape rippling in stellar wind toward the horizon. Ahead, a monumental supermassive black hole ignites with a razor-sharp cyan-white photon ring and swirling tilted plasma accretion disk. Gravitational currents pull luminous ribbons of starlight, glowing dust motes, and anamorphic blue-violet light flares inward as the camera accelerates smoothly toward the blazing event horizon, culminating in a blinding cyan-white singularity bloom. Fluid cosmic sakuga physics, zero text, zero logos.

### `ecl` — Lorwyn Eclipsed (`public/intros/ecl.mp4`)
*Recommended first frame: `public/intros/ecl-meadow.webp`*
> High-budget 24fps theatrical Japanese 2D fantasy anime transformation sequence in the style of ufotable (Demon Slayer lush nature compositing) and Kyoto Animation, 5 seconds, 16:9. A sunlit spring meadow of swaying wildflowers, drifting pink petals, and an ancient round-canopy tree transforms seamlessly in real time as a giant black moon glides across the sun overhead. Volumetric golden light shafts cool into enchanting twilight indigo-violet; glowing lavender mushrooms bloom organically and hundreds of luminous fairy wisps spiral upward around the wind-swept grass as a blazing lavender-gold diamond-ring solar corona flares across the sky with a crisp horizontal anamorphic glint, filling the frame in radiant twilight light. Fluid 24fps petal, grass, and lighting animation, zero text, zero logos.

### `sos` — Secrets of Strixhaven (`public/intros/sos.mp4`)
> High-budget 24fps theatrical Japanese 2D fantasy anime sakuga sequence in the style of ufotable (Fate series spellcraft compositing), 5 seconds, 16:9. A graceful barn owl banks smoothly past soaring moonlit magic-academy spires under a starry cobalt sky, wings beating with fluid feather motion as it releases a gold-sealed parchment letter spinning mid-air. The glowing wax seal fractures in an anamorphic flash as five dynamic cel-shaded ribbons of arcane light—gold, electric blue, emerald green, fiery crimson, and deep violet—uncoil and whip rapidly around a rotating 3D golden geometric spell circle with drifting luminous stardust, surging straight toward the lens into a warm golden sunburst. Crisp anime linework, volumetric light bloom, zero text, zero readable letters, zero logos.

### `fra` — Reality Fracture (`public/intros/fra.mp4`)
> High-budget 24fps theatrical Japanese 2D anime sakuga sequence in the style of MAPPA (Jujutsu Kaisen Domain Expansion) and ufotable, 5 seconds, 16:9. A dark violet twilight sky fractures abruptly along jagged neon-teal and electric-magenta fault lines like shattering glass. A hooded blue-cloaked planeswalker mage seen from a dynamic low angle whips both arms outward—cloak snapping violently in reversed gravity—as shards of alternate starry skies and crackling magenta-cyan energy tendrils surge fluidly out of a spiraling dimensional rift. Rapid speed-ramped camera whips inward through a stark black-and-white ink impact frame and chromatic aberration shock until the entire viewport splinters in blinding cyan-magenta light. Fluid cloth and particle sakuga animation, zero text, zero logos.

---

## 4. Universes Beyond Sets — 7 Lore-Accurate MAPPA / ufotable Prompts

### `trk` — Star Trek (`public/intros/trk.mp4`)
> High-budget 24fps theatrical Japanese 2D sci-fi anime sequence in the style of ufotable mechanical compositing and modern Space Battleship Yamato / Macross films, 5 seconds, 16:9. The iconic USS Enterprise (NCC-1701)—classic circular primary saucer, glowing blue navigational deflector dish, swept pylons, and twin nacelles with glowing red Bussard collectors and cyan warp grilles—glides smoothly out of a luminous deep-space nebula, banking gracefully past a sweeping camera with crisp volumetric hull rim-lighting. Its warp nacelles surge blinding electric blue-white with a sharp horizontal anamorphic flare as starlight stretches into shimmering cyan warp streaks and the starship leaps fluidly into warp speed in a brilliant cyan-white flash. Zero text, zero watermarks.

### `spm` — Marvel's Spider-Man (`public/intros/spm.mp4`)
> High-budget 24fps stylized action anime sequence in the style of MAPPA dynamic character acting and Into the Spider-Verse, 5 seconds, 16:9. Inside a moody rain-streaked night newsroom overlooking glowing skyscrapers, a furious flat-top-haired newspaper editor with a mustache and cigar (J. Jonah Jameson) slams both palms onto his wooden desk—papers erupting smoothly into the air with crisp anime motion smears as he shouts passionately—then a seamless high-speed whip-pan rushes straight out the office window across the neon city skyline where Spider-Man launches fluidly past the camera on a taut shimmering web line, triggering a blinding camera-shutter flash that fills the frame. Expressive 24fps limb and cloth animation, dramatic lighting, zero text, zero watermarks.

### `tmt` — Teenage Mutant Ninja Turtles (`public/intros/tmt.mp4`)
> High-budget 24fps high-action Japanese 2D anime sakuga sequence in the style of MAPPA (Jujutsu Kaisen hand-to-hand choreography) and Rise of the TMNT, 5 seconds, 16:9. Dramatic low-angle shot in a moody rain-wet brick sewer alley as glowing neon-green mutagen ooze splashes upward in fluid cel-shaded waves and volumetric emerald mist. Emerging smoothly through the glowing green vapor, four agile Teenage Mutant Ninja Turtles heroes snap into dynamic martial-arts action—blue, red, purple, and orange bandanas whipping in the air, glowing white ninja eyes locking on, twin katana, twin sai, bo staff, and nunchaku flashing with blazing cel-shaded smear arcs and a stark black-and-white sakuga impact frame before surging straight at the lens in a vibrant neon-green light burst. Fluid 24fps limb, weapon, and cloth animation, zero text, zero logos.

### `msh` — Marvel Super Heroes (`public/intros/msh.mp4`)
> High-budget 24fps dynamic anime-comic action sequence in the style of MAPPA sakuga choreography and Into the Spider-Verse, 5 seconds, 16:9. A vibrant comic-book page bursts open as a kinetic speed-ramped camera dives straight through living multi-layered comic panels erupting into fluid 24fps action—armored and caped heroes streaking across a sunlit city skyline, crackling lightning hammer arcs, explosive cel-shaded shockwaves, and dynamic team-up leaps—culminating in a heroic energy shockwave with crisp anamorphic gold flares and a stark impact frame that blasts through the final panel in a golden-white flash. Crisp ink linework, volumetric halftone lighting, zero text, zero card borders, zero watermarks.

### `tla` — Avatar: The Last Airbender (`public/intros/tla.mp4`)
*Recommended first frame: `public/intros/tla-fire.webp`*
> High-budget 24fps theatrical Japanese 2D elemental sakuga sequence in the style of ufotable (Demon Slayer Hinokami Kagura & Water Breathing), 5 seconds, 16:9. One continuous fluid martial-arts elemental chain: roaring golden-orange flames with drifting glowing embers whip smoothly into erupting jagged basalt earth pillars, which shatter in crisp debris into a towering curling sapphire ocean wave bursting with luminous foam and painted water crests, seamlessly dissolving into radiant silver-white wind cyclones spiraling high above sunlit clouds. All four fluid elemental streams orbit rapidly inward with volumetric god-rays and fuse into a blinding white-gold Avatar-state bloom filling the screen. Pure 24fps hand-drawn elemental physics, zero text, zero logos.

### `fin` — Final Fantasy (`public/intros/fin.mp4`)
> High-budget 24fps theatrical Japanese 2D fantasy anime film sequence in the style of ufotable volumetric compositing and Makoto Shinkai, 5 seconds, 16:9. Over a tranquil moonlit ocean reflecting a starry sky, a colossal radiant faceted sapphire Crystal rises smoothly from the water, casting shimmering ribbons of blue-white light across fluid ripples as glowing crystal motes drift upward. The camera sweeps gracefully around the monolith as volumetric light rays fracture along its facets with crisp anamorphic blue glints, bursting into hundreds of sparkling sapphire crystal shards that fill the frame in pure white-blue light. Lush painterly water and light refraction, zero text, zero UI, zero logos.

### `hob` — The Hobbit (`public/intros/hob.mp4`)
> High-budget 24fps theatrical Japanese 2D fantasy anime sequence in the style of ufotable scenic lighting and Studio Ghibli painterly warmth, 5 seconds, 16:9. On a lush emerald hillside dotted with wildflowers and golden afternoon sunbeams, an iconic round green wooden door with a gleaming brass center knob swings smoothly inward on its hinges. Warm golden hearth-light, volumetric sun shafts, sunlit dust motes, and dozens of glowing fireflies spill gently outward as the camera glides smoothly forward through the round doorway into radiant warm golden light. Hand-painted foliage, gentle breeze physics, zero text, zero logos.
