// The card editor: the seven table cards, each with a live preview, its color,
// its picture (one of our drawings or an uploaded picture), the gold frame and
// the foil layer. The club, members and visitor cards also take their words
// here; the night and event cards take theirs from "Club and nights" and
// "Events". Everything edits club.json, events.json and cards.json in place.
import { cardTexts, club, events, type CardColor, type CardGlyph, type CardLook, type CardTone } from '../content';
import { rebuildSiteCards, siteCard } from '../content/cards';
import { createCard } from '../ui/card';
import { button, check, el, field, select } from './dom';
import { wordsFor } from './panels';
import { addCardPicture } from './photos';

const ACCENTS: Array<[CardColor, string]> = [
  ['chalk', 'White'],
  ['tide', 'Blue'],
  ['dusk', 'Black'],
  ['ember', 'Red'],
  ['grove', 'Green'],
];
const ALL_TONES: Array<[CardTone, string]> = [['gold', 'Club gold'], ...ACCENTS, ['foil', 'Holo foil']];

const DRAWINGS: Array<[CardGlyph, string]> = [
  ['mark', 'Club logo'],
  ['cup', 'Coffee cup'],
  ['d20', 'Die'],
  ['people', 'Two people'],
  ['person', 'One person'],
  ['ticket', 'Ticket'],
  ['deck', 'A deck'],
  ['plus', 'Plus sign'],
  ['play', 'Play button'],
];

/** One card's editable look, wherever it is stored. */
interface Target {
  slot: string;
  legend: string;
  look: CardLook;
  getTone: () => CardTone;
  setTone: (t: CardTone) => void;
  tones: Array<[CardTone, string]>;
  getGlyph: () => CardGlyph;
  setGlyph: (g: CardGlyph) => void;
  /** The frame and foil the card has when the editor has not set them. */
  usualRare: boolean;
  usualFoil: boolean;
  /** Words edited here, or a note on where they are edited. */
  words: ((onChange: () => void) => HTMLElement) | string;
}

function targets(): Target[] {
  const out: Target[] = [];
  const c = cardTexts.club;
  out.push({
    slot: 'club',
    legend: 'The club card (001)',
    look: c,
    getTone: () => c.tone ?? 'gold',
    setTone: (t) => (c.tone = t),
    tones: ALL_TONES,
    getGlyph: () => c.glyph ?? 'mark',
    setGlyph: (g) => (c.glyph = g),
    usualRare: false,
    usualFoil: false,
    words: (onChange) => wordsFor('Words', c, onChange),
  });
  club.nights.forEach((n, i) => {
    out.push({
      slot: `night-${i}`,
      legend: `The ${n.day.trim() || `night ${i + 1}`} card`,
      look: n,
      getTone: () => n.tone,
      setTone: (t) => (n.tone = t as CardColor),
      tones: ACCENTS,
      getGlyph: () => n.glyph,
      setGlyph: (g) => (n.glyph = g),
      usualRare: false,
      usualFoil: false,
      words: 'Its words come from the night: Edit details, then "Club and nights". The color also tints that night in the Nights section.',
    });
  });
  const m = cardTexts.members;
  out.push({
    slot: 'members',
    legend: 'The members card',
    look: m,
    getTone: () => m.tone ?? 'grove',
    setTone: (t) => (m.tone = t),
    tones: ALL_TONES,
    getGlyph: () => m.glyph ?? 'people',
    setGlyph: (g) => (m.glyph = g),
    usualRare: false,
    usualFoil: false,
    words: (onChange) => wordsFor('Words', m, onChange),
  });
  events.forEach((e, i) => {
    out.push({
      slot: `event-${i}`,
      legend: `The ${e.cardName.trim() || `event ${i + 1}`} card`,
      look: e,
      getTone: () => e.tone,
      setTone: (t) => (e.tone = t as CardColor),
      tones: ACCENTS,
      getGlyph: () => e.glyph,
      setGlyph: (g) => (e.glyph = g),
      usualRare: e.rare,
      usualFoil: e.rare,
      words: 'Its words come from the event: Edit details, then "Events". The prize box is there too.',
    });
  });
  const y = cardTexts.you;
  out.push({
    slot: 'you',
    legend: "The visitor's card (100/100)",
    look: y,
    getTone: () => y.tone ?? 'foil',
    setTone: (t) => (y.tone = t),
    tones: ALL_TONES,
    getGlyph: () => y.glyph ?? 'plus',
    setGlyph: (g) => (y.glyph = g),
    usualRare: false,
    usualFoil: true,
    words: (onChange) => wordsFor('Words', y, onChange),
  });
  return out;
}

/** A small copy of the card as it will look, redrawn on every change. */
function preview(slot: string): { node: HTMLElement; paint: () => void } {
  const node = el('div', 'adm-card-prev');
  node.setAttribute('aria-hidden', 'true');
  const paint = (): void => {
    rebuildSiteCards();
    const data = siteCard(slot);
    if (!data) return;
    // The visitor's card shows "Your name here" in the editor; visitors see their own name.
    node.replaceChildren(createCard(data));
  };
  return { node, paint };
}

function pictureControls(t: Target, redraw: () => void): HTMLElement {
  const box = el('div', 'adm-field');
  const msg = el('p', 'adm-hint');
  msg.setAttribute('role', 'status');
  const input = el('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.hidden = true;

  const altWrap = el('div');
  const paintAlt = (): void => {
    altWrap.replaceChildren();
    if (!t.look.image) return;
    altWrap.append(
      field('What the picture shows', {
        value: t.look.imageAlt ?? '',
        max: 100,
        hint: 'A few words for people who cannot see it, like "Our table at Iruda Cafe". Needed before saving.',
        onInput: (v) => {
          t.look.imageAlt = v;
          redraw();
        },
      }),
    );
  };

  const choose = button('Use a picture', 'adm-btn adm-small', () => input.click());
  const remove = button('Back to the drawing', 'adm-btn adm-small adm-danger', () => {
    t.look.image = null;
    delete t.look.imageAlt;
    msg.textContent = '';
    paintButtons();
    paintAlt();
    redraw();
  });
  const paintButtons = (): void => {
    choose.textContent = t.look.image ? 'Change picture' : 'Use a picture';
    remove.hidden = !t.look.image;
  };
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    msg.textContent = 'Preparing the picture…';
    addCardPicture(file, t.slot)
      .then((name) => {
        t.look.image = name;
        msg.textContent = 'Picture ready. It is uploaded when you press Save changes.';
        paintButtons();
        paintAlt();
        redraw();
      })
      .catch((e: unknown) => {
        msg.textContent = e instanceof Error ? e.message : 'That picture could not be used.';
      });
  });

  const tools = el('div', 'adm-tools');
  tools.append(choose, remove);
  box.append(
    el('p', 'adm-sub', 'Picture'),
    el('p', 'adm-hint', 'A picture replaces the drawing in the art box. Use the club’s own photos or art, not official card art.'),
    tools,
    msg,
    altWrap,
    input,
  );
  paintButtons();
  paintAlt();
  return box;
}

function cardRow(t: Target, onChange: () => void): HTMLElement {
  const row = el('fieldset', 'adm-row');
  row.append(el('legend', '', t.legend));
  const prev = preview(t.slot);
  const redraw = (): void => {
    onChange();
    prev.paint();
  };

  const controls = el('div', 'adm-card-controls');
  controls.append(
    select('Color', t.tones, t.getTone(), (v) => {
      t.setTone(v as CardTone);
      redraw();
    }),
    select('Drawing (when there is no picture)', DRAWINGS, t.getGlyph(), (v) => {
      t.setGlyph(v as CardGlyph);
      redraw();
    }),
    check('Gold frame', t.look.rare ?? t.usualRare, (on) => {
      t.look.rare = on;
      redraw();
    }),
    check('Holo foil that follows the pointer', t.look.foil ?? t.usualFoil, (on) => {
      t.look.foil = on;
      redraw();
    }),
  );

  const top = el('div', 'adm-card-top');
  top.append(prev.node, controls);
  row.append(top, pictureControls(t, redraw));
  if (typeof t.words === 'string') row.append(el('p', 'adm-hint', t.words));
  else row.append(t.words(redraw));
  prev.paint();
  return row;
}

/** The card editor's whole panel. */
export function cardEditor(onChange: () => void): HTMLElement {
  const root = el('div', 'adm-body');
  root.append(
    el(
      'p',
      'adm-note',
      'The seven cards dealt to the table. Each change shows in the small copy beside it. The night and event cards, the club card and the binder update on the page as you go; the hero and table cards update after you save and the site republishes.',
    ),
    ...targets().map((t) => cardRow(t, onChange)),
  );
  return root;
}
