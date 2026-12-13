// Join section: the visitor's own card, the form that signs it, the Discord
// button, and a recap of the nights. Styles are in src/styles/join.css.
import { club } from '../content';
import { siteCard } from '../content/cards';
import { createCard } from '../ui/card';
import { attachTilt } from '../ui/tilt';
import { commanderNames, findCommander } from '../content/commanders';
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

  const unsigned = note?.textContent ?? '';
  const show = (name: string | null): void => {
    if (document.activeElement !== input) input.value = name ?? '';
    if (cmdBox && document.activeElement !== cmdBox) cmdBox.value = visitorCommander()?.name ?? '';
    if (button) button.textContent = name ? 'Update my card' : 'Sign my card';
    if (clear) clear.hidden = !name;
    if (note) {
      // Be plain about what signing does: this site has no server.
      note.textContent = name
        ? `Welcome to the table, ${name}.${visitorCommander() ? ` ${visitorCommander()!.name} leads your deck.` : ''} Your card is in the binder, in this browser only. Say hello on Discord and an officer will add you for everyone.`
        : unsigned;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Read both boxes now: saving the commander redraws the form.
    const typedName = input.value;
    const typed = cmdBox?.value.trim() ?? '';
    const finish = (found: Awaited<ReturnType<typeof findCommander>>): void => {
      if (cmdNote) cmdNote.textContent = cmdHint;
      cmdBox?.removeAttribute('aria-invalid');
      setVisitorCommander(found);
      input.value = setVisitorName(typedName) ?? '';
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
    setVisitorCommander(null);
    if (cmdBox) cmdBox.value = '';
    setVisitorName(null);
    input.value = '';
    input.focus();
  });
  onVisitorName(show);
  show(visitorName());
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
