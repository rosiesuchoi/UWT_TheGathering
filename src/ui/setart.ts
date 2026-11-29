// Keeps the member pictures and the footer credits in step with the favorite set.
// themes.ts announces every change ('mtguwt:set'); this loads that set's
// commanders (src/content/set-art.ts) and redraws what shows them.
import { activeSet, loadSetArt } from '../content/set-art';
import { refreshMembers } from '../sections/members';
import { applyArtCredits } from './chrome';

export function initSetArt(): void {
  let wanted: string | null = null;

  const apply = async (code: string | null): Promise<void> => {
    wanted = code;
    try {
      await loadSetArt(code);
    } catch {
      return; // the list could not load (offline); the general pictures stay
    }
    if (wanted !== code) return; // a newer pick arrived while this one loaded
    refreshMembers();
    applyArtCredits();
    // The notice about other companies' art shows only for Universes Beyond sets.
    const notice = document.getElementById('ubNotice');
    if (notice) notice.hidden = activeSet()?.line !== 'universes-beyond';
  };

  window.addEventListener('mtguwt:set', (e) => void apply((e as CustomEvent<string | null>).detail));
  // A saved pick may already have been painted before this ran.
  const now = document.documentElement.dataset.set ?? null;
  if (now) void apply(now);
}
