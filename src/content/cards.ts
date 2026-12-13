// The seven cards that are dealt to the table. Six describe the club and the
// seventh is the visitor's. They are built from club.json and events.json, so
// editing those files changes the cards everywhere they appear.
import type { CardData } from '../ui/card';
import { photoPreviews } from '../ui/edits';
import { cardTexts, club, events, type CardGlyph, type CardLook, type CardTone } from './index';

/** Where a card's picture is shown from: the temporary preview while an officer has not saved it yet. */
export function cardImageSrc(name: string): string {
  return photoPreviews.get(name) ?? `${import.meta.env.BASE_URL}cards/${name}`;
}

/** A card's look from the card editor, falling back to its usual one. */
function look(l: CardLook & { tone?: CardTone; glyph?: CardGlyph }, usual: { tone: CardTone; glyph: CardGlyph; rare?: boolean; foil?: boolean }): Pick<CardData, 'tone' | 'glyph' | 'rare' | 'foil' | 'image' | 'imageAlt'> {
  return {
    tone: l.tone ?? usual.tone,
    glyph: l.glyph ?? usual.glyph,
    rare: l.rare ?? usual.rare ?? false,
    foil: l.foil ?? usual.foil ?? false,
    ...(l.image ? { image: cardImageSrc(l.image), imageAlt: l.imageAlt ?? '' } : {}),
  };
}

export interface SiteCard extends CardData {
  /** Slot on the table this card is dealt to. See index.html, [data-card]. */
  slot: string;
  /** Section the card jumps to. */
  href: string;
  /** Handwritten label under the card on the table. */
  label: string;
}

const numbered = (n: number): string => `${String(n).padStart(3, '0')}/100`;

function build(): SiteCard[] {
  const cards: Array<Omit<SiteCard, 'number'>> = [
    {
      slot: 'club',
      href: '#club',
      label: cardTexts.club.label,
      name: cardTexts.club.name,
      type: cardTexts.club.type,
      text: cardTexts.club.text,
      flavor: cardTexts.club.flavor,
      ...look(cardTexts.club, { tone: 'gold', glyph: 'mark' }),
    },
    ...club.nights.map((n, i) => ({
      slot: `night-${i}`,
      href: '#nights',
      label: n.day.toLowerCase(),
      name: n.day,
      type: `Land — ${n.venueShort}`,
      text: `${n.day}s, ${n.time}.`,
      flavor: n.flavor,
      ...look(n, { tone: n.tone, glyph: n.glyph }),
    })),
    {
      slot: 'members',
      href: '#members',
      label: cardTexts.members.label,
      name: cardTexts.members.name,
      type: cardTexts.members.type,
      text: cardTexts.members.text,
      flavor: cardTexts.members.flavor,
      ...look(cardTexts.members, { tone: 'grove', glyph: 'people' }),
    },
    ...events.map((e, i) => ({
      slot: `event-${i}`,
      href: '#events',
      label: '',
      name: e.cardName,
      type: `${e.cardType?.trim() || 'Event'} — ${e.cadenceShort}`,
      text: e.cardText,
      flavor: e.flavor,
      ...look(e, { tone: e.tone, glyph: e.glyph, rare: e.rare, foil: e.rare }),
    })),
  ];
  const numberedCards: SiteCard[] = cards.map((c, i) => ({ ...c, number: numbered(i + 1) }));

  // The visitor's card is always the 100th.
  numberedCards.push({
    slot: 'you',
    href: '#join',
    label: '',
    name: 'Your name here',
    type: cardTexts.you.type,
    text: cardTexts.you.text,
    flavor: cardTexts.you.flavor,
    number: '100/100',
    ...look(cardTexts.you, { tone: 'foil', glyph: 'plus', foil: true }),
  });
  return numberedCards;
}

export const siteCards: SiteCard[] = build();

/** Rebuild the cards from club.json and events.json after the admin panel edits them. Same array, new contents. */
export function rebuildSiteCards(): void {
  siteCards.splice(0, siteCards.length, ...build());
}

export function siteCard(slot: string): SiteCard | undefined {
  return siteCards.find((c) => c.slot === slot);
}
