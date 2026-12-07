# Spider-Man theme opening: shot list

The spec for the opening in `src/ui/extras/spm.ts` and `src/styles/spm.css`.

## Intent

A five-second comic newsroom gag that ends on this website. A furious editor wants
photos of the club; a club photographer posts them and pulls up the site; we push
into the screen and land on the real page.

## Rules for the whole piece

- **Our own characters.** The club asked for the comics' newspaper editor and the
  hero's photographer alter ego. Those are Marvel's characters, so both are our own
  drawings: an editor who is bald, with round glasses, a bow tie and suspenders (no
  flat-top, mustache or cigar), and a young club photographer seen from behind in a
  purple club hoodie with a gold W and a gold beanie. Nobody is named, no line is
  taken from the comics or films, and there is no hero, mask, suit or emblem.
- **Words come from club.json** and go in as text: the club's name, the format, the
  nights and the time.
- **Grade:** night navy, warm desk-lamp light, a fine comic-print dot screen.
- **Always skippable:** any click or key ends it at once. Under reduced motion it does
  not play at all.

## Shot list

| # | Name | Time | Camera | What we see | Notes |
|---|------|------|--------|-------------|-------|
| 1 | The office | 0.0 to 2.3 s | Locked off, slow push in. A short screen shake on the slam. | The editor behind a desk at night, a window with blinds, a filing cabinet, a framed front page with no words. At 0.45 s he slams the desk: papers fly. Bubble one at 0.6 s ("Where are my photos of {club}?!"), bubble two at 1.3 s ("On my desk by deadline!"). | Mouth chatters while he yells. |
| 2 | Whip pan | 2.3 to 2.6 s | Whip pan right to left with motion blur and streaks. | | |
| 3 | The post | 2.6 to 3.65 s | Over the shoulder of the photographer at a laptop by a night window. | A post from the club with three photos of a game night (our own drawings) and a caption of the nights. The pointer moves to Post and clicks; the button turns green and a "Posted" toast shows. | |
| 4 | The site | 3.65 to 4.05 s | Hold. | The website slides up over the post like a new tab: the club's name, "Shuffle up. Draw seven." and the hero's cards. | |
| 5 | Into the screen | 4.05 to 5.15 s | Push into the laptop screen until it fills the frame. | A pale flash at 4.7 s; the real page is revealed under it. | The fade is the hand-off to the site. |

## Done when

- Both characters read as our own, at a glance, on a laptop and on a phone held upright.
- Every word on screen comes from club.json or is our own line.
- The whole piece is skippable, and nothing is left behind after it ends.
