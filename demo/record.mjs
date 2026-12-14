// Records the Artifact 5 demo video: a scripted walkthrough of the live site with
// captions on screen, saved as demo/mtguwt-demo.mp4 (1280 x 720, 60-120 s).
//
//   npm run demo                      record the live site
//   DEMO_URL=http://localhost:4174/ npm run demo   record a local preview instead
//
// How it works: Playwright drives the installed Google Chrome (no browser download),
// Chrome's screencast hands over every frame with its time, captions are drawn on the
// page itself (so they are burned into the video), and ffmpeg turns the frames into an
// H.264 mp4 at 30 fps. ffprobe then checks the length; outside 60-120 s the run fails.
//
// The walkthrough only reads the site: it never ticks "put my card in the binder for
// everyone" and never signs in, so nothing is written anywhere.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ffmpegPath from 'ffmpeg-static';
import ffprobe from 'ffprobe-static';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = process.env.DEMO_URL ?? 'https://rosiesuchoi.github.io/UWT_TheGathering/';
const OUT = path.join(HERE, 'mtguwt-demo.mp4');
const FRAMES = path.join(HERE, '.frames');
const W = 1280;
const H = 720;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- Captions and title cards, drawn on the page ----------------------------------

/** Shows a caption at the bottom of the screen (or hides it with an empty string). */
async function caption(page, text) {
  await page.evaluate((t) => {
    let el = document.getElementById('demoCap');
    if (!el) {
      el = document.createElement('div');
      el.id = 'demoCap';
      el.style.cssText =
        'position:fixed;left:50%;bottom:5vh;transform:translateX(-50%);max-width:84vw;padding:12px 22px;' +
        'background:rgba(12,8,26,.86);color:#fff;font:600 23px/1.35 "Hanken Grotesk",system-ui,sans-serif;' +
        'border-radius:10px;border:1px solid rgba(201,162,63,.7);text-align:center;z-index:2147483647;' +
        'pointer-events:none;box-shadow:0 8px 30px rgba(0,0,0,.45)';
      document.documentElement.append(el);
    }
    el.textContent = t;
    el.style.display = t ? 'block' : 'none';
  }, text);
}

/** A full-screen card with a title and lines under it (or removes it when lines is null). */
async function card(page, title, lines) {
  await page.evaluate(
    ([t, ls]) => {
      document.getElementById('demoCard')?.remove();
      if (!ls) return;
      const el = document.createElement('div');
      el.id = 'demoCard';
      el.style.cssText =
        'position:fixed;inset:0;z-index:2147483646;display:grid;place-content:center;gap:18px;text-align:center;' +
        'background:radial-gradient(circle at 50% 40%,#4b2e83,#1b1033 70%);color:#f1edf9;padding:40px;' +
        'font:500 26px/1.4 "Hanken Grotesk",system-ui,sans-serif';
      const h = document.createElement('div');
      h.textContent = t;
      h.style.cssText = 'font:400 86px/1 Anton,Impact,sans-serif;letter-spacing:.02em;color:#c9a23f';
      el.append(h);
      for (const line of ls) {
        const p = document.createElement('div');
        p.textContent = line;
        el.append(p);
      }
      document.documentElement.append(el);
    },
    [title, lines],
  );
}

// ---- Moving around the page ---------------------------------------------------------

/** Clicks a nav link and lets the smooth scroll land. */
async function goSection(page, hash) {
  await page.locator(`.nav a[href="${hash}"]`).first().click();
  await wait(1400);
}

/** Waits until the smooth scroll has come to rest. */
async function settle(page) {
  let last = NaN;
  for (let i = 0; i < 40; i++) {
    const y = await page.evaluate(() => window.scrollY);
    if (y === last) return;
    last = y;
    await wait(90);
  }
}

/** Wheels down (or up) until the element's top is near the given height on screen,
 *  letting the smooth scroll settle after each turn so it never overshoots. */
async function wheelTo(page, selector, offset = 90) {
  for (let i = 0; i < 25; i++) {
    const top = await page.evaluate((s) => document.querySelector(s)?.getBoundingClientRect().top ?? 0, selector);
    if (Math.abs(top - offset) < 60) break;
    await page.mouse.wheel(0, Math.max(-1400, Math.min(1400, top - offset)));
    await settle(page);
  }
  await wait(400);
}

/** Presses a button by its words through the page, so the page does not scroll to it. */
async function press(page, words) {
  await page.evaluate((w) => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === w)?.click(), words);
}

/** Moves the pointer through a few points, slowly, so the table and cards react. */
async function sweep(page, points, ms = 600) {
  for (const [x, y] of points) {
    await page.mouse.move(x, y, { steps: 20 });
    await wait(ms);
  }
}

// ---- The walkthrough ------------------------------------------------------------------

async function walkthrough(page) {
  // Opening title.
  await card(page, 'MTG @ UWT', [
    'A showcase website for a brand new Magic: The Gathering club',
    'at the University of Washington Tacoma.',
    'Artifact 5 · TCSS 490 · Autumn 2026',
  ]);
  await wait(4500);
  await card(page, '', null);

  // The hero.
  await caption(page, 'The hero: the card is the interface. A foil card numbered 100/100 waits for your name.');
  await sweep(page, [[900, 330], [980, 260], [860, 420]], 700);
  await wait(1200);

  // The shuffle cutscene.
  await caption(page, 'Click the card: a 3D deck gathers, shuffles and deals seven cards onto the table.');
  await page.locator('#heroFan button').first().click();
  await page.waitForFunction(() => document.documentElement.classList.contains('cutscene'), null, { timeout: 5000 }).catch(() => {});
  await page.waitForFunction(() => !document.documentElement.classList.contains('cutscene'), null, { timeout: 15000 }).catch(() => {});
  await wait(1200);

  // The table.
  await caption(page, 'The table is the hub: each card links to its section, and the table leans toward the pointer.');
  await sweep(page, [[300, 300], [980, 300], [640, 560], [640, 360]], 650);

  // Club and nights.
  await caption(page, 'Every section is drawn as a playing card, with a real card\'s anatomy: name, type line, text and flavor.');
  await goSection(page, '#club');
  await wait(3400);
  await caption(page, 'Two Commander nights a week, both at 6 PM. All of the words come from data files officers can edit.');
  await goSection(page, '#nights');
  await wait(3400);

  // Joining.
  await caption(page, 'Join: sign your own card, and name your favorite commander if you like.');
  await wheelTo(page, '#join', 60);
  await page.locator('#signName').click();
  await page.keyboard.type('Demo Player', { delay: 70 });
  await page.locator('#signCommander').click();
  await page.keyboard.type("Atraxa, Praetors' Voice", { delay: 45 });
  await page.keyboard.press('Escape');
  await page.locator('#signBtn').click();
  await wait(2600);

  // The binder.
  await caption(page, 'The binder: officers first, then your own card, wearing your favorite commander\'s art.');
  await wheelTo(page, '#binder', 70);
  await wait(4200);
  await press(page, 'Next page');
  await caption(page, 'Its pages turn like a real binder, by button or by drag.');
  await wait(3000);

  // The prize box.
  await caption(page, 'Events: a raffle every week, and an end-of-quarter giveaway box you can spin.');
  await wheelTo(page, '.pz-box', 180);
  await wait(1200);
  await press(page, 'Turn the box');
  await wait(3800);

  // Set themes and their openings.
  await caption(page, 'Pick a favorite set and the whole site changes, opening with its own anime-style cut.');
  await wheelTo(page, '#top', 0);
  await wait(2000);
  await caption(page, 'Marvel Super Heroes: our own nameless caped hero, drawn as key poses that cut on twos.');
  await page.selectOption('#setPick', 'msh');
  await wait(6400);
  await caption(page, 'Secrets of Strixhaven: our own student writes a spell, and it comes alive.');
  await page.selectOption('#setPick', 'sos');
  await wait(6400);
  await caption(page, 'Teenage Mutant Ninja Turtles: ooze, and four shadows growing up a brick wall.');
  await page.selectOption('#setPick', 'tmt');
  await wait(5600);
  await caption(page, 'Each theme restyles every section. This one turns the page into a sewer, pipes and all.');
  await wait(600);
  await goSection(page, '#club');
  await wait(2600);
  await caption(page, 'Hidden Easter eggs too: the Konami code starts a pizza party.');
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) {
    await page.keyboard.press(key);
    await wait(60);
  }
  await wait(4200);

  // Officers.
  await caption(page, 'Officers edit everything on the page itself: sign in with a GitHub token, and a save is one commit that redeploys.');
  await wheelTo(page, '#foot', 120);
  await wait(3200);
  await press(page, 'Officer sign-in');
  await wait(3200);
  await page.keyboard.press('Escape');
  await caption(page, '');

  // Closing card.
  await card(page, 'MTG @ UWT', [
    'rosiesuchoi.github.io/UWT_TheGathering',
    'Vite + TypeScript, three.js, GSAP and Lenis · built with Claude Code',
    'Not affiliated with Wizards of the Coast.',
  ]);
  await wait(5000);
}

// ---- Recording ---------------------------------------------------------------------------

async function record() {
  fs.rmSync(FRAMES, { recursive: true, force: true });
  fs.mkdirSync(FRAMES, { recursive: true });

  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--hide-scrollbars'] });
  const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await page.goto(SITE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await wait(1500);

  const frames = [];
  const cdp = await context.newCDPSession(page);
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    frames.push({ data, t: metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: W, maxHeight: H, everyNthFrame: 1 });

  const started = Date.now();
  await walkthrough(page);
  await wait(300);
  await cdp.send('Page.stopScreencast');
  const wall = (Date.now() - started) / 1000;
  await browser.close();

  // Each frame lasts until the next one; the last one holds for half a second.
  let list = 'ffconcat version 1.0\n';
  frames.forEach((f, i) => {
    const name = `f${String(i).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(FRAMES, name), Buffer.from(f.data, 'base64'));
    const next = frames[i + 1];
    const dur = next ? Math.max(0.001, next.t - f.t) : 0.5;
    list += `file '${name}'\nduration ${dur.toFixed(4)}\n`;
  });
  list += `file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'\n`;
  fs.writeFileSync(path.join(FRAMES, 'list.txt'), list);
  console.log(`${frames.length} frames over ${wall.toFixed(1)} s of walkthrough`);

  execFileSync(
    ffmpegPath,
    [
      '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(FRAMES, 'list.txt'),
      '-vf', `fps=30,scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2,format=yuv420p`,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-movflags', '+faststart', OUT,
    ],
    { stdio: 'inherit' },
  );
  fs.rmSync(FRAMES, { recursive: true, force: true });
}

/** The video's length in seconds, from ffprobe. */
function lengthOf(file) {
  const out = execFileSync(ffprobe.path, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file]);
  return Number(String(out).trim());
}

await record();
const secs = lengthOf(OUT);
const mb = fs.statSync(OUT).size / 1e6;
console.log(`${path.relative(process.cwd(), OUT)}: ${secs.toFixed(1)} s, ${mb.toFixed(1)} MB`);
if (secs < 60 || secs > 120) {
  console.error('The video must run between 60 and 120 seconds.');
  process.exit(1);
}
