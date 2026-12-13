// Join section: the visitor's own card, the form that signs it, the Discord
// button, and a recap of the nights. Styles are in src/styles/join.css.
import { club } from '../content';
import { siteCard } from '../content/cards';
import { createCard } from '../ui/card';
import { attachTilt } from '../ui/tilt';
import { commanderNames, findCommander } from '../content/commanders';
import { addMyCard, checkMyCard, guestListOn, myCardStatus, myEntry, onGuests, withdrawMyCard } from '../content/guestlist';
import { bindVisitorCard, onVisitorName, setVisitorCommander, setVisitorName, visitorCommander, visitorName } from '../ui/visitor';

/** Fill the suggestions under the commander box the first time it is used. */
function initCommanderBox(input: HTMLInputElement): void {
  const list = document.getElementById('commanderList');
  if (!list) return;
  const fill = (): void => {
    input.removeEventListener('focus', fill);
    input.removeEventListener('input', fill);
    void commanderNames().then((names) => {
      const frag = document.createDocumentFragment();
      for (const [name] of names) {
        const opt = document.createElement('option');
        opt.value = name;
        frag.append(opt);
      }
      list.replaceChildren(frag);
    });
  };
  input.addEventListener('focus', fill);
  input.addEventListener('input', fill);
}

/** The form that puts the visitor's name on their card. */
function initSignup(): void {
  const form = document.getElementById('signForm');
  const input = document.getElementById('signName');
  const button = document.getElementById('signBtn');
  const note = document.getElementById('signNote');
  const clear = document.getElementById('signClear');
  const cmd = document.getElementById('signCommander');
  if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;
  const cmdBox = cmd instanceof HTMLInputElement ? cmd : null;
  if (cmdBox) initCommanderBox(cmdBox);
  const cmdNote = document.getElementById('signCmdNote');
  const cmdHint = cmdNote?.textContent ?? '';
  // The guest list: a tick box that makes the card public once an officer approves it.
  const shareBox = document.getElementById('signShareBox');
  const share = document.getElementById('signShare');
  const shareOn = guestListOn() && share instanceof HTMLInputElement;
  if (shareOn && shareBox) shareBox.hidden = false;
  let problem = '';

  const unsigned = note?.textContent ?? '';
  const show = (name: string | null): void => {
    if (document.activeElement !== input) input.value = name ?? '';
    if (cmdBox && document.activeElement !== cmdBox) cmdBox.value = visitorCommander()?.name ?? '';
    if (button) button.textContent = name ? 'Update my card' : 'Sign my card';
    if (clear) clear.hidden = !name;
    if (shareOn && share instanceof HTMLInputElement && document.activeElement !== share) share.checked = Boolean(myEntry());
    if (note) {
      const lead = name ? `Welcome to the table, ${name}.${visitorCommander() ? ` ${visitorCommander()!.name} leads your deck.` : ''}` : '';
      // Be plain about where the card is: this browser, waiting, or public.
      let where = shareOn ? 'Your name is saved in this browser only, unless you tick the box above to show your card to everyone.' : unsigned;
      if (name) {
        const status = shareOn ? myCardStatus() : 'none';
        where =
          status === 'approved'
            ? 'Your card is in the binder for everyone. Thank you for joining the table.'
            : status === 'waiting'
              ? 'Your card is waiting for an officer to approve it. Then everyone who visits sees it in the binder.'
              : status === 'gone'
                ? 'An officer took your card off the binder for everyone. It is still here in your browser.'
                : shareOn
                  ? 'Your card is in the binder, in this browser only. Tick the box above to show it to everyone.'
                  : 'Your card is in the binder, in this browser only. Say hello on Discord and an officer will add you for everyone.';
      }
      note.textContent = problem || [lead, where].filter(Boolean).join(' ');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Read both boxes now: saving the commander redraws the form.
    const typedName = input.value;
    const typed = cmdBox?.value.trim() ?? '';
    const wantsShare = shareOn && share instanceof HTMLInputElement && share.checked;
    const finish = (found: Awaited<ReturnType<typeof findCommander>>): void => {
      if (cmdNote) cmdNote.textContent = cmdHint;
      cmdBox?.removeAttribute('aria-invalid');
      problem = '';
      setVisitorCommander(found);
      const saved = setVisitorName(typedName);
      input.value = saved ?? '';
      if (!shareOn) return;
      const mine = myEntry();
      // Add the card (or replace it if the name or commander changed), or take it off.
      const same = mine && mine.name === saved && mine.commander === (found?.name ?? null) && myCardStatus() !== 'gone';
      const job = saved && wantsShare ? (same ? null : addMyCard(saved, found)) : mine ? withdrawMyCard() : null;
      job?.catch((err: unknown) => {
        problem = err instanceof Error ? err.message : 'The guest list could not be reached.';
        show(visitorName());
      });
    };
    if (!typed) return finish(null);
    void findCommander(typed).then((found) => {
      if (found) return finish(found);
      // Not a card that can be a commander: say so, keep what they typed, save nothing.
      if (cmdNote) cmdNote.textContent = `"${typed}" is not a card that can be a commander. Pick a name from the suggestions, or leave the box empty.`;
      cmdBox?.setAttribute('aria-invalid', 'true');
      cmdBox?.focus();
    });
  });
  clear?.addEventListener('click', () => {
    problem = '';
    if (shareOn && myEntry()) {
      withdrawMyCard().catch((err: unknown) => {
        problem = err instanceof Error ? `${err.message} Your card is still in the binder for everyone.` : '';
        show(visitorName());
      });
    }
    setVisitorCommander(null);
    if (cmdBox) cmdBox.value = '';
    setVisitorName(null);
    input.value = '';
    input.focus();
  });
  onVisitorName(show);
  onGuests(() => show(visitorName()));
  show(visitorName());
  if (shareOn && myEntry()) void checkMyCard();
}

/** When and where, one more time, right under the button. */
export function refreshJoinRecap(): void {
  const recap = document.getElementById('joinRecap');
  if (!recap) return;
  recap.replaceChildren(
    ...club.nights.map((n) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      term.textContent = `${n.day}, ${n.time}`;
      const detail = document.createElement('dd');
      detail.textContent = n.venue;
      row.append(term, detail);
      return row;
    }),
  );
}

export function initJoin(): void {
  // The 100th card: foil, with the visitor's name on it once they sign.
  const mount = document.getElementById('joinCard');
  const data = siteCard('you');
  if (mount && data) {
    const card = createCard(data, { className: 'idle' });
    bindVisitorCard(card);
    attachTilt(card);
    mount.append(card);
  }

  initSignup();
  refreshJoinRecap();
}
