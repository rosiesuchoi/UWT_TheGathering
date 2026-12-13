// Extra lines for the footer's "Card art credits", from parts of the page
// other than the members list (a visitor's favorite commander, guest cards).
// ui/chrome.ts applyArtCredits() reads them.

export interface Credit {
  name: string;
  artist: string;
}

const sources = new Set<() => Credit[]>();

export function addCreditSource(fn: () => Credit[]): void {
  sources.add(fn);
}

export function extraCredits(): Credit[] {
  return [...sources].flatMap((fn) => fn());
}
