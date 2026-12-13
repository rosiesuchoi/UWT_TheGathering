// The editing panels: members, club details with the two nights, events, and
// the words on the table's cards. They change the same objects the site reads
// (club, members, events, cardTexts), in place, and call onChange so the page
// shows the result straight away.
import { cardTexts, club, events, members, videos, type CardColor, type CardLook, type CardWords, type ClubEvent, type Member, type Video } from '../content';
import { CHANNEL_ID, VIDEO_ID, parseChannelId, parseVideoId, watchLink } from '../content/youtube';
import { button, check, el, field, select } from './dom';
import { artName, memberArt, nextStandIn, randomStandIn, takenBy } from '../content/art';
import { PRIZE_DIR, addBlob, addPhoto, addPrizeSide, isPending, photoSrc, randomId, slug } from './photos';
import { photoPreviews } from '../ui/edits';
import { refreshPrizes } from '../sections/events';

const COLORS: Array<{ id: CardColor; label: string; css: string }> = [
  { id: 'chalk', label: 'White', css: 'var(--chalk)' },
  { id: 'tide', label: 'Blue', css: 'var(--tide)' },
  { id: 'dusk', label: 'Black', css: 'var(--dusk)' },
  { id: 'ember', label: 'Red', css: 'var(--ember)' },
  { id: 'grove', label: 'Green', css: 'var(--grove)' },
];

const MAX_NAME = 40;
const MAX_ROLE = 40;
const MAX_COMMANDER = 60;

/** Something to tell the officer before saving, or null if the content is fine. */
export function validateContent(): string | null {
  if (!club.name.trim()) return 'The club name is empty.';
  if (!/^https:\/\/\S+$/.test(club.discord)) return 'The Discord link must start with https://';
  for (const [i, n] of club.nights.entries()) {
    const which = n.day.trim() || `Night ${i + 1}`;
    if (!n.day.trim() || !n.time.trim() || !n.venue.trim() || !n.venueShort.trim() || !n.address.trim()) {
      return `${which} has an empty field. Fill in day, time, venue, short name and address.`;
    }
  }
  if (!club.pageTitle.trim()) return 'The browser tab title is empty.';
  for (const [i, m] of members.entries()) {
    if (!m.name.trim()) return `Member ${i + 1} has no name.`;
    if (!m.role.trim()) return `${m.name} has no role.`;
  }
  for (const e of events) {
    const which = e.title.trim() || e.id;
    if (!e.title.trim() || !e.cardName.trim() || !e.cadence.trim() || !e.cadenceShort.trim() || !e.text.trim() || !e.cardText.trim()) {
      return `The event "${which}" has an empty field. Everything except the date and the owed list needs words.`;
    }
  }
  const looks: Array<[string, CardLook]> = [
    ['club card', cardTexts.club],
    ['members card', cardTexts.members],
    ["visitor's card", cardTexts.you],
    ...club.nights.map((n): [string, CardLook] => [`${n.day} card`, n]),
    ...events.map((e): [string, CardLook] => [`${e.cardName} card`, e]),
  ];
  for (const [which, l] of looks) {
    if (l.image && !l.imageAlt?.trim()) return `The ${which} has a picture. Say in a few words what it shows (Card editor).`;
  }
  for (const e of events) {
    const problem = prizeProblem(e);
    if (problem) return problem;
  }
  for (const [name, c] of Object.entries({ club: cardTexts.club, members: cardTexts.members })) {
    if (!c.label.trim() || !c.name.trim() || !c.type.trim() || !c.text.trim()) return `The ${name} card has an empty field.`;
  }
  if (!cardTexts.you.type.trim() || !cardTexts.you.text.trim()) return 'The visitor card has an empty field.';
  const channel = club.stream.channelId;
  if (channel !== null && !CHANNEL_ID.test(channel)) {
    return 'The YouTube channel link is not recognized. Use the channel page link (youtube.com/channel/UC...) or the channel ID, or leave it empty.';
  }
  for (const [i, v] of videos.entries()) {
    if (!v.title.trim()) return `Video ${i + 1} has no title.`;
    if (!VIDEO_ID.test(v.videoId)) return `"${v.title.trim()}" needs a YouTube link the site recognizes (a watch, youtu.be, embed or shorts link, or the 11-character ID).`;
  }
  return null;
}

/** Pick, change or remove a member's photo. The picture is shrunk here and uploaded with the next save. */
function photoControls(m: Member, onChange: () => void): HTMLElement {
  const box = el('div', 'adm-photo');
  const thumb = el('div', 'adm-thumb');
  const side = el('div', 'adm-photo-side');
  const input = el('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.hidden = true;
  const msg = el('p', 'adm-hint');
  msg.setAttribute('role', 'status');
  const choose = button('Add photo', 'adm-btn adm-small', () => input.click());
  const remove = button('Remove photo', 'adm-btn adm-small adm-danger', () => {
    m.photo = null;
    msg.textContent = '';
    paint();
    onChange();
  });
  const paint = (): void => {
    thumb.replaceChildren();
    if (m.photo) {
      const img = el('img');
      img.src = photoSrc(m.photo);
      img.alt = `Photo of ${m.name.trim() || 'this member'}`;
      thumb.append(img);
    } else {
      thumb.append(el('span', '', 'No photo'));
    }
    choose.textContent = m.photo ? 'Change photo' : 'Add photo';
    remove.hidden = !m.photo;
  };
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    msg.textContent = 'Preparing the picture…';
    addPhoto(file, m.name)
      .then((name) => {
        m.photo = name;
        msg.textContent = 'Photo ready. It is uploaded when you press Save changes.';
        paint();
        onChange();
      })
      .catch((e: unknown) => {
        msg.textContent = e instanceof Error ? e.message : 'That picture could not be used.';
      });
  });
  const tools = el('div', 'adm-tools');
  tools.append(choose, remove);
  side.append(tools, msg);
  box.append(thumb, side, input);
  paint();
  return box;
}

/** The stand-in card art a member wears until there is a photo, with a button to try another. */
function artControls(m: Member, onChange: () => void): HTMLElement {
  const box = el('div', 'adm-photo-side');
  const line = el('p', 'adm-hint');
  line.setAttribute('role', 'status');
  const paint = (): void => {
    const art = memberArt(m, members);
    line.textContent = m.photo
      ? `Stand-in card art (${artName(art)}) is hidden while a photo is set.`
      : `Stand-in card art: ${artName(art)}, art by ${art.artist}. Not their favorite commander, just a picture.`;
  };
  const tools = el('div', 'adm-tools');
  tools.append(
    button('Different picture', 'adm-btn adm-small', () => {
      m.art = nextStandIn(memberArt(m, members), takenBy(members, m));
      paint();
      onChange();
    }),
  );
  box.append(line, tools);
  paint();
  return box;
}

function memberRow(m: Member, index: number, actions: { up: () => void; down: () => void; remove: () => void }, onChange: () => void): HTMLElement {
  const row = el('fieldset', 'adm-row');
  const legend = el('legend', '', m.name.trim() || 'New member');
  row.append(legend);

  row.append(
    field('Name', {
      value: m.name,
      max: MAX_NAME,
      onInput: (v) => {
        m.name = v;
        legend.textContent = v.trim() || 'New member';
        onChange();
      },
    }),
    field('Role', {
      value: m.role,
      max: MAX_ROLE,
      hint: 'For example President, Treasurer or Member.',
      onInput: (v) => {
        m.role = v;
        onChange();
      },
    }),
    field('Favorite commander', {
      value: m.commander ?? '',
      max: MAX_COMMANDER,
      hint: 'Optional. Leave empty if it is not known yet.',
      onInput: (v) => {
        m.commander = v.trim() === '' ? null : v;
        onChange();
      },
    }),
  );

  const colors = el('div', 'adm-colors');
  colors.setAttribute('role', 'group');
  colors.setAttribute('aria-label', `Colors of ${m.name.trim() || 'this member'}'s commander`);
  COLORS.forEach((c) => {
    colors.append(
      check(
        c.label,
        m.colors.includes(c.id),
        (on) => {
          const set = new Set(m.colors);
          if (on) set.add(c.id);
          else set.delete(c.id);
          // Always in the game's order: the first color sets the card's look.
          m.colors = COLORS.map((x) => x.id).filter((id) => set.has(id));
          onChange();
        },
        c.css,
      ),
    );
  });
  row.append(el('p', 'adm-sub', 'Commander colors'), colors);
  row.append(photoControls(m, onChange), artControls(m, onChange));

  const tools = el('div', 'adm-tools');
  const up = button('Move earlier', 'adm-btn adm-small', actions.up);
  up.dataset.act = 'up';
  up.disabled = index === 0;
  const down = button('Move later', 'adm-btn adm-small', actions.down);
  down.dataset.act = 'down';
  down.disabled = index === members.length - 1;
  tools.append(up, down, button('Remove', 'adm-btn adm-small adm-danger', actions.remove));
  row.append(tools);
  return row;
}

export function membersPanel(onChange: () => void): HTMLElement {
  const root = el('div', 'adm-body');
  root.append(
    el(
      'p',
      'adm-note',
      'Each member is one card in the binder, in this order. Only add people who have agreed to appear on a public site.',
    ),
  );
  const list = el('div', 'adm-list');
  const undo = el('div', 'adm-undo');
  let removed: { index: number; member: Member } | null = null;

  const paint = (focus?: { index: number; act: 'up' | 'down' | 'name' }): void => {
    list.replaceChildren(
      ...members.map((m, i) =>
        memberRow(
          m,
          i,
          {
            up: () => {
              if (i === 0) return;
              [members[i - 1], members[i]] = [members[i]!, members[i - 1]!];
              paint({ index: i - 1, act: 'up' });
              onChange();
            },
            down: () => {
              if (i === members.length - 1) return;
              [members[i + 1], members[i]] = [members[i]!, members[i + 1]!];
              paint({ index: i + 1, act: 'down' });
              onChange();
            },
            remove: () => {
              removed = { index: i, member: members[i]! };
              members.splice(i, 1);
              paint();
              onChange();
              undo.querySelector('button')?.focus();
            },
          },
          onChange,
        ),
      ),
    );
    if (members.length === 0) list.append(el('p', 'adm-hint', 'No members yet. The binder shows placeholder cards until there is one.'));

    undo.replaceChildren();
    if (removed) {
      const r = removed;
      undo.append(
        button(`Undo: put ${r.member.name.trim() || 'the member'} back`, 'adm-btn adm-small', () => {
          members.splice(Math.min(r.index, members.length), 0, r.member);
          removed = null;
          paint({ index: Math.min(r.index, members.length - 1), act: 'name' });
          onChange();
        }),
      );
    }

    if (focus) {
      const row = list.children[focus.index];
      const target = focus.act === 'name' ? row?.querySelector('input') : row?.querySelector<HTMLElement>(`[data-act="${focus.act}"]`);
      // A button that was just switched off cannot keep focus; use the other one.
      if (target instanceof HTMLButtonElement && target.disabled) row?.querySelector<HTMLElement>('[data-act]:not(:disabled)')?.focus();
      else target?.focus();
    }
  };

  const add = button('Add a member', 'adm-btn', () => {
    members.push({ name: '', role: 'Member', commander: null, colors: [], photo: null, art: randomStandIn(takenBy(members)) });
    paint({ index: members.length - 1, act: 'name' });
    onChange();
  });

  paint();
  root.append(list, undo, add);
  return root;
}

export function clubPanel(onChange: () => void): HTMLElement {
  const root = el('div', 'adm-body');
  root.append(
    el(
      'p',
      'adm-note',
      'The page below shows your changes as you type. The cards on the hero and the table update after you save and the site republishes.',
    ),
  );

  const about = el('fieldset', 'adm-row');
  about.append(
    el('legend', '', 'The club'),
    field('Club name', {
      value: club.name,
      max: 60,
      onInput: (v) => {
        club.name = v;
        onChange();
      },
    }),
    check('This is the official name', club.nameConfirmed, (on) => {
      club.nameConfirmed = on;
      onChange();
    }),
    field('Discord invite link', {
      value: club.discord,
      max: 200,
      type: 'url',
      hint: 'Must start with https://. Make the invite never expire, or the link stops working.',
      onInput: (v) => {
        club.discord = v.trim();
        onChange();
      },
    }),
    field('Browser tab title', {
      value: club.pageTitle,
      max: 70,
      hint: 'The words on the browser tab and in search results.',
      onInput: (v) => {
        club.pageTitle = v;
        onChange();
      },
    }),
    field('Search description', {
      value: club.pageDescription,
      max: 200,
      multiline: true,
      hint: 'One or two sentences shown under the title in search results. It changes when the site republishes.',
      onInput: (v) => {
        club.pageDescription = v;
        onChange();
      },
    }),
    field('Intro for the club section', {
      value: club.blurb ?? '',
      max: 400,
      multiline: true,
      hint: 'Two or three sentences in the officers\' own words. Leave empty to show the "owed" note.',
      onInput: (v) => {
        club.blurb = v.trim() === '' ? null : v;
        onChange();
      },
    }),
  );
  root.append(about);

  club.nights.forEach((n, i) => {
    const box = el('fieldset', 'adm-row');
    const legend = el('legend', '', n.day.trim() || `Night ${i + 1}`);
    box.append(
      legend,
      field('Day', {
        value: n.day,
        max: 20,
        onInput: (v) => {
          n.day = v;
          legend.textContent = v.trim() || `Night ${i + 1}`;
          onChange();
        },
      }),
      field('Time', {
        value: n.time,
        max: 20,
        hint: 'For example 6 PM.',
        onInput: (v) => {
          n.time = v;
          onChange();
        },
      }),
      field('Venue', {
        value: n.venue,
        max: 60,
        onInput: (v) => {
          n.venue = v;
          onChange();
        },
      }),
      field('Short venue name', {
        value: n.venueShort,
        max: 20,
        hint: 'Fits on the night\'s card.',
        onInput: (v) => {
          n.venueShort = v;
          onChange();
        },
      }),
      field('Address', {
        value: n.address,
        max: 120,
        onInput: (v) => {
          n.address = v;
          onChange();
        },
      }),
      check('The club has confirmed this address', n.addressConfirmed, (on) => {
        n.addressConfirmed = on;
        onChange();
      }),
      field('Card flavor text (optional)', {
        value: n.flavor ?? '',
        max: 70,
        hint: FLAVOR_HINT,
        onInput: (v) => {
          n.flavor = v.trim() === '' ? undefined : v;
          onChange();
        },
      }),
    );
    root.append(box);
  });
  root.append(el('p', 'adm-hint', 'The table has room for exactly two nights, so nights cannot be added or removed here.'));
  return root;
}

/** Events: the two cards, their entries and their prize boxes. */
// ---- The prize box ---------------------------------------------------------

const SIDES: Array<[side: string, label: string, hint?: string]> = [
  ['front', 'Front'],
  ['back', 'Back'],
  ['left', 'Left side'],
  ['right', 'Right side'],
  ['top', 'Top', 'The back edge of the box at the top of the picture.'],
  ['bottom', 'Bottom', 'The front edge of the box at the top of the picture.'],
];

/** Photo folders started in this page and not saved yet: every side must be picked before saving. */
const freshFolders = new Set<string>();

const sideKey = (folder: string, side: string): string => `${folder}/${side}.webp`;
const sideSrc = (folder: string, side: string): string =>
  photoPreviews.get(sideKey(folder, side)) ?? `${import.meta.env.BASE_URL}prizes/${sideKey(folder, side)}`;

function prizeProblem(e: ClubEvent): string | null {
  const p = e.prize;
  if (!p) return null;
  const which = e.title.trim() || e.id;
  if (!p.name.trim() || !p.kind.trim()) return `The prize of "${which}" needs a name and a kind (Edit details, Events).`;
  const [, h, d] = p.size ?? [1, 1.4, 0.44];
  if (!(h >= 0.1 && h <= 3 && d >= 0.05 && d <= 3)) return `The prize box of "${which}" has a height or depth out of range.`;
  if (p.photos && freshFolders.has(p.photos)) {
    const missing = SIDES.filter(([side]) => !isPending(sideKey(p.photos!, side))).map(([, label]) => label.toLowerCase());
    if (missing.length > 0) return `The prize box of "${which}" still needs photos of its ${missing.join(', ')}.`;
  }
  return null;
}

/** Start a fresh photo folder from the box's current photos, so the saved box is untouched until the commit. */
async function freshFolderFrom(old: string, except: string, name: string): Promise<string> {
  const folder = `${slug(name || 'prize')}-${randomId()}`;
  await Promise.all(
    SIDES.filter(([side]) => side !== except).map(async ([side]) => {
      const res = await fetch(sideSrc(old, side));
      if (!res.ok) throw new Error('The current photos could not be read. Reload the page and try again.');
      addBlob(sideKey(folder, side), `${PRIZE_DIR}${sideKey(folder, side)}`, await res.blob());
    }),
  );
  freshFolders.add(folder);
  return folder;
}

type Prize = NonNullable<ClubEvent['prize']>;

/** The prize's fields in the order events.json keeps them, so switching something off and on again is no change. */
function ordered(p: Prize): Prize {
  const out: Prize = { name: p.name, kind: p.kind, colors: p.colors };
  if (p.photos) out.photos = p.photos;
  if (p.size) out.size = p.size;
  return out;
}

/** Edit an event's prize box: its words, colors, proportions and the six side photos. */
function prizeControls(e: ClubEvent, onChange: () => void): HTMLElement {
  const box = el('div', 'adm-prize');
  const body = el('div', 'adm-prize-body');
  let kept = e.prize;
  let keptFolder = e.prize?.photos;
  let timer = 0;
  // The box on the page is rebuilt once typing pauses, so it does not flicker with each key.
  const redraw = (): void => {
    onChange();
    window.clearTimeout(timer);
    timer = window.setTimeout(refreshPrizes, 300);
  };

  const paint = (): void => {
    body.replaceChildren();
    const p = e.prize;
    if (!p) return;
    const colors = el('div', 'adm-colors');
    colors.setAttribute('role', 'group');
    colors.setAttribute('aria-label', 'Colors of the prize');
    COLORS.forEach((c) =>
      colors.append(
        check(c.label, p.colors.includes(c.id), (on) => {
          const set = new Set(p.colors);
          if (on) set.add(c.id);
          else set.delete(c.id);
          p.colors = COLORS.map((x) => x.id).filter((id) => set.has(id));
          redraw();
        }, c.css),
      ),
    );
    const [, h0, d0] = p.size ?? [1, 1.4, 0.44];
    const share = (label: string, value: number, hint: string, apply: (n: number) => void): HTMLElement =>
      field(label, {
        value: String(value),
        type: 'number',
        max: 5,
        hint,
        onInput: (v) => {
          const n = Number(v);
          if (!Number.isFinite(n)) return;
          apply(n);
          redraw();
        },
      });
    body.append(
      field('Prize name', { value: p.name, max: 40, onInput: (v) => ((p.name = v), redraw()) }),
      field('What kind of prize', { value: p.kind, max: 40, hint: 'For example "Commander deck".', onInput: (v) => ((p.kind = v), redraw()) }),
      el('p', 'adm-sub', 'Its colors'),
      colors,
      share('Height, as a share of the width', h0, 'The front is 1 wide. A box as tall as it is wide is 1; the Mutant Menace box is 0.78.', (n) => {
        const [, , d] = p.size ?? [1, 1.4, 0.44];
        p.size = [1, n, d];
      }),
      share('Depth, as a share of the width', d0, 'How thick the box is. The Mutant Menace box is 0.24.', (n) => {
        const [, hh] = p.size ?? [1, 1.4, 0.44];
        p.size = [1, hh, n];
      }),
      check('Show photos of the real box (otherwise our drawing)', Boolean(p.photos), (on) => {
        if (on) {
          if (keptFolder) p.photos = keptFolder;
          else {
            const folder = `${slug(p.name || 'prize')}-${randomId()}`;
            freshFolders.add(folder);
            p.photos = keptFolder = folder;
          }
        } else {
          keptFolder = p.photos;
          delete p.photos;
        }
        if (e.prize) e.prize = ordered(e.prize);
        paint();
        redraw();
      }),
    );
    if (p.photos) body.append(sidesGrid(e, redraw, (folder) => (keptFolder = folder)));
  };

  box.append(
    el('p', 'adm-sub', 'Prize box'),
    check('This event gives away a boxed prize', Boolean(e.prize), (on) => {
      if (on) e.prize = kept ?? { name: '', kind: '', colors: [] };
      else {
        kept = e.prize;
        delete e.prize;
      }
      paint();
      redraw();
    }),
    body,
  );
  paint();
  return box;
}

/** The six side photos, each with a button to replace it. */
function sidesGrid(e: ClubEvent, redraw: () => void, setFolder: (folder: string) => void): HTMLElement {
  const wrap = el('div', 'adm-field');
  const msg = el('p', 'adm-hint');
  msg.setAttribute('role', 'status');
  const grid = el('div', 'adm-sides');
  const paintGrid = (): void => {
    const p = e.prize;
    if (!p?.photos) return;
    const folder = p.photos;
    grid.replaceChildren(
      ...SIDES.map(([side, label, hint]) => {
        const cell = el('div', 'adm-side');
        const thumb = el('div', 'adm-thumb');
        const have = !freshFolders.has(folder) || isPending(sideKey(folder, side));
        if (have) {
          const img = el('img');
          img.src = sideSrc(folder, side);
          img.alt = `${label} of the box`;
          thumb.append(img);
        } else {
          thumb.append(el('span', '', 'Needed'));
        }
        const input = el('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.hidden = true;
        input.addEventListener('change', () => {
          const file = input.files?.[0];
          input.value = '';
          if (!file || !e.prize?.photos) return;
          msg.textContent = `Preparing the ${label.toLowerCase()}…`;
          const prize = e.prize;
          const start = freshFolders.has(prize.photos!) ? Promise.resolve(prize.photos!) : freshFolderFrom(prize.photos!, side, prize.name);
          start
            .then(async (target) => {
              await addPrizeSide(file, target, side);
              prize.photos = target;
              setFolder(target);
              msg.textContent = 'Photo ready. It is uploaded when you press Save changes.';
              paintGrid();
              redraw();
            })
            .catch((err: unknown) => {
              msg.textContent = err instanceof Error ? err.message : 'That picture could not be used.';
            });
        });
        const name = el('p', 'adm-side-name', label);
        cell.append(thumb, name);
        if (hint) cell.append(el('p', 'adm-hint', hint));
        cell.append(button(have ? 'Replace' : 'Add', 'adm-btn adm-small', () => input.click()), input);
        return cell;
      }),
    );
  };
  wrap.append(
    el('p', 'adm-sub', 'The six sides'),
    el(
      'p',
      'adm-hint',
      'One photo per side, cropped to the edges of the box and squared up, like the ones there now. Use the club’s own photos of the real prize. The box keeps its current photos on the site until you save.',
    ),
    grid,
    msg,
  );
  paintGrid();
  return wrap;
}

export function eventsPanel(onChange: () => void): HTMLElement {
  const root = el('div', 'adm-body');
  root.append(
    el(
      'p',
      'adm-note',
      'The words of each event: its card on the table and its entry in "Two ways to win". Put the date in once it is known, and empty the "still owed" box when nothing is missing.',
    ),
  );
  events.forEach((e, i) => {
    const box = el('fieldset', 'adm-row');
    const legend = el('legend', '', e.title.trim() || `Event ${i + 1}`);
    const set =
      (apply: (v: string) => void) =>
      (v: string): void => {
        apply(v);
        onChange();
      };
    box.append(
      legend,
      field('Title', {
        value: e.title,
        max: 60,
        onInput: (v) => {
          e.title = v;
          legend.textContent = v.trim() || `Event ${i + 1}`;
          onChange();
        },
      }),
      field('Small label above the title', { value: e.cadence, max: 40, hint: 'For example "Every week".', onInput: set((v) => (e.cadence = v)) }),
      field('Description', { value: e.text, max: 300, multiline: true, onInput: set((v) => (e.text = v)) }),
      field('Date', {
        value: e.date ?? '',
        max: 40,
        hint: 'Shown in bold after the description. Leave empty if there is no date yet.',
        onInput: set((v) => (e.date = v.trim() === '' ? null : v)),
      }),
      field('Still owed', {
        value: e.owed.join(', '),
        max: 120,
        hint: 'Details the club has not given yet, separated by commas. They show as orange "owed" tags. Empty this when nothing is missing.',
        onInput: set((v) => (e.owed = v.split(',').map((x) => x.trim()).filter(Boolean))),
      }),
      el('p', 'adm-sub', 'On its card'),
      field('Card name', { value: e.cardName, max: 20, onInput: set((v) => (e.cardName = v)) }),
      field('Card type', {
        value: e.cardType ?? '',
        max: 16,
        hint: 'The word before the dash on the type line, like Sorcery or Artifact. Empty means Event.',
        onInput: set((v) => (e.cardType = v.trim() === '' ? undefined : v)),
      }),
      field('Card type line, after the dash', { value: e.cadenceShort, max: 24, hint: 'For example Weekly.', onInput: set((v) => (e.cadenceShort = v)) }),
      field('Card text', { value: e.cardText, max: 80, onInput: set((v) => (e.cardText = v)) }),
      field('Card flavor text (optional)', { value: e.flavor ?? '', max: 70, hint: FLAVOR_HINT, onInput: set((v) => (e.flavor = v.trim() === '' ? undefined : v)) }),
      el('p', 'adm-hint', 'The card’s color, picture and frame are in the Card editor.'),
      prizeControls(e, onChange),
    );
    root.append(box);
  });
  root.append(el('p', 'adm-hint', 'Events cannot be added or removed here: the table has room for exactly two.'));
  return root;
}

const FLAVOR_HINT = 'The italic line under the card text, like flavor text on a real card. It shows on larger cards only. Leave empty for none.';

export function wordsFor(legend: string, c: CardWords | { type: string; text: string; flavor?: string }, onChange: () => void): HTMLElement {
  const box = el('fieldset', 'adm-row');
  const set =
    (apply: (v: string) => void) =>
    (v: string): void => {
      apply(v);
      onChange();
    };
  box.append(el('legend', '', legend));
  if ('name' in c) {
    box.append(
      field('Card name', { value: c.name, max: 20, onInput: set((v) => (c.name = v)) }),
      field('Type line', { value: c.type, max: 34, hint: 'Written like a real card, for example Legendary Enchantment — Club.', onInput: set((v) => (c.type = v)) }),
      field('Card text', { value: c.text, max: 80, onInput: set((v) => (c.text = v)) }),
      field('Flavor text (optional)', { value: c.flavor ?? '', max: 70, hint: FLAVOR_HINT, onInput: set((v) => (c.flavor = v.trim() === '' ? undefined : v)) }),
      field('Handwritten label on the table', { value: c.label, max: 20, onInput: set((v) => (c.label = v)) }),
    );
  } else {
    box.append(
      field('Type line', { value: c.type, max: 34, onInput: set((v) => (c.type = v)) }),
      field('Card text', { value: c.text, max: 80, onInput: set((v) => (c.text = v)) }),
      field('Flavor text (optional)', { value: c.flavor ?? '', max: 70, hint: FLAVOR_HINT, onInput: set((v) => (c.flavor = v.trim() === '' ? undefined : v)) }),
    );
  }
  return box;
}

/** What a pasted YouTube link was read as, in words. */
function idNote(note: HTMLElement, text: string, id: string | null, what: string): void {
  note.textContent = text.trim() === '' ? '' : id ? `Recognized ${what}: ${id}` : `Not recognized as a ${what}. Nothing will show, and saving is blocked until this is fixed.`;
}

const MAX_VIDEO_TITLE = 60;
const MAX_VIDEO_TEXT = 80;

function videoRow(v: Video, index: number, actions: { up: () => void; down: () => void; remove: () => void }, onChange: () => void): HTMLElement {
  const row = el('fieldset', 'adm-row');
  const legend = el('legend', '', v.title.trim() || 'New video');
  row.append(legend);
  const set =
    (apply: (value: string) => void) =>
    (value: string): void => {
      apply(value);
      onChange();
    };

  const linkNote = el('p', 'adm-hint');
  linkNote.setAttribute('role', 'status');
  const warn = el('p', 'adm-hint');
  const paintWarn = (): void => {
    const lines: string[] = [];
    if (!v.consent) lines.push('Hidden on the site until the consent box below is ticked.');
    if (v.kind === 'intro' && !v.captions) lines.push('An intro needs captions before it is posted.');
    warn.textContent = lines.join(' ');
  };
  const link = field('YouTube link or ID', {
    value: v.videoId ? watchLink(v.videoId) : '',
    max: 200,
    hint: 'Paste the video link from the address bar or the Share button. The video itself stays on YouTube.',
    onInput: (value) => {
      const id = parseVideoId(value);
      v.videoId = id ?? '';
      idNote(linkNote, value, id, 'video');
      onChange();
    },
  });

  row.append(
    field('Title', {
      value: v.title,
      max: MAX_VIDEO_TITLE,
      onInput: (value) => {
        v.title = value;
        legend.textContent = value.trim() || 'New video';
        onChange();
      },
    }),
    link,
    linkNote,
    select(
      'Kind',
      [
        ['replay', 'Replay of a game night'],
        ['intro', 'Intro: a short video about the club'],
      ],
      v.kind,
      (value) => {
        v.kind = value === 'intro' ? 'intro' : 'replay';
        paintWarn();
        onChange();
      },
    ),
    field('Date', { value: v.date ?? '', max: 24, hint: 'Optional. For example Nov 14.', onInput: set((value) => (v.date = value.trim() === '' ? null : value)) }),
    field('Short text for the card', { value: v.description, max: MAX_VIDEO_TEXT, onInput: set((value) => (v.description = value)) }),
    check('Everyone shown in this video has agreed to appear on a public site', v.consent, (on) => {
      v.consent = on;
      paintWarn();
      onChange();
    }),
    check('Captions are on and checked', v.captions, (on) => {
      v.captions = on;
      paintWarn();
      onChange();
    }),
    warn,
  );
  paintWarn();

  const tools = el('div', 'adm-tools');
  const up = button('Move earlier', 'adm-btn adm-small', actions.up);
  up.disabled = index === 0;
  const down = button('Move later', 'adm-btn adm-small', actions.down);
  down.disabled = index === videos.length - 1;
  tools.append(up, down, button('Remove', 'adm-btn adm-small adm-danger', actions.remove));
  row.append(tools);
  return row;
}

/** Videos: the club's YouTube channel for live streams, and the replays and intros. */
export function videosPanel(onChange: () => void): HTMLElement {
  const root = el('div', 'adm-body');
  root.append(
    el(
      'p',
      'adm-note',
      'Videos stay on YouTube. The site shows a poster for each, and the video loads from YouTube only when a visitor presses play. A video appears on the site only after you tick that everyone in it has agreed.',
    ),
  );

  const stream = el('fieldset', 'adm-row');
  stream.append(el('legend', '', 'Live streams'));
  const channelNote = el('p', 'adm-hint');
  channelNote.setAttribute('role', 'status');
  stream.append(
    field('YouTube channel link or ID', {
      value: club.stream.channelId ?? '',
      max: 200,
      hint: 'The channel page link (youtube.com/channel/UC...) or the channel ID. A link with an @name does not contain it. In YouTube Studio it is under Settings, Channel, Advanced settings. Leave empty until the club has a channel.',
      onInput: (value) => {
        if (value.trim() === '') {
          club.stream.channelId = null;
        } else {
          // A typed value that is not an id is kept as '' so saving is blocked until it is fixed.
          club.stream.channelId = parseChannelId(value) ?? '';
        }
        idNote(channelNote, value, club.stream.channelId || null, 'channel');
        onChange();
      },
    }),
    channelNote,
    field('Next stream', {
      value: club.stream.next ?? '',
      max: 60,
      hint: 'Shown on the "Watch live" card, for example "Friday, 6 PM". Optional.',
      onInput: (value) => {
        club.stream.next = value.trim() === '' ? null : value;
        onChange();
      },
    }),
  );
  root.append(stream);

  const list = el('div', 'adm-list');
  const paint = (): void => {
    list.replaceChildren(
      ...videos.map((v, i) =>
        videoRow(
          v,
          i,
          {
            up: () => {
              if (i === 0) return;
              [videos[i - 1], videos[i]] = [videos[i]!, videos[i - 1]!];
              paint();
              onChange();
            },
            down: () => {
              if (i === videos.length - 1) return;
              [videos[i + 1], videos[i]] = [videos[i]!, videos[i + 1]!];
              paint();
              onChange();
            },
            remove: () => {
              videos.splice(i, 1);
              paint();
              onChange();
            },
          },
          onChange,
        ),
      ),
    );
    if (videos.length === 0) list.append(el('p', 'adm-hint', 'No videos yet. The section shows an "owed" note until there is one.'));
  };
  paint();

  const add = button('Add a video', 'adm-btn', () => {
    videos.push({ title: '', kind: 'replay', videoId: '', date: null, description: '', captions: false, consent: false });
    paint();
    list.lastElementChild?.querySelector('input')?.focus();
    onChange();
  });
  root.append(list, add);
  return root;
}
