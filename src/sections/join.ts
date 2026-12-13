// Join section: the visitor's own card, the form that signs it, the Discord
// button, and a recap of the nights. Styles are in src/styles/join.css.
import { club } from '../content';
import { siteCard } from '../content/cards';
import { createCard } from '../ui/card';
import { attachTilt } from '../ui/tilt';
import { commanderNames, findCommander } from '../content/commanders';
import { addMyCard, approvedGuests, checkMyCard, guestListOn, guestsLoaded, loadGuests, myCardStatus, myEntry, onGuests, playersAtTable, withdrawMyCard } from '../content/guestlist';
import { members } from '../content';
import { reducedMotion } from '../core/scroll';

// ---- The joining moment -----------------------------------------------------
// When a visitor shares their card, and again the first time they find it
// approved: sparks in the five colors and gold burst from their card, and a
// ribbon on it says where they stand. Under reduced motion only the ribbon and
// the words change. All numbers come from the binder (members plus approved
// cards); nothing is made up.

const SPARK_COLORS = ['gold', 'chalk', 'tide', 'dusk', 'ember', 'grove'];
const CELEBRATED_KEY = 'mtguwt:guest-celebrated';

function celebrate(): void {
  const mount = document.getElementById('joinCard');
  if (!mount || reducedMotion) return;
  mount.querySelector('.join-burst')?.remove();
  const burst = document.createElement('div');
  burst.className = 'join-burst';
  burst.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i++) {
    const spark = document.createElement('i');
    spark.style.setProperty('--a', `${i * 20 + (i % 2) * 7}deg`);
    spark.style.setProperty('--d', `${130 + (i % 3) * 45}px`);
    spark.style.setProperty('--c', `var(--${SPARK_COLORS[i % SPARK_COLORS.length]})`);
    spark.style.setProperty('--t', `${(i % 4) * 40}ms`);
    burst.append(spark);
  }
  mount.append(burst);
  mount.classList.remove('joined-pop');
  void mount.offsetWidth;
  mount.classList.add('joined-pop');
  window.setTimeout(() => burst.remove(), 1800);
}

/** This visitor's seat number once approved: after the members, in the order cards were approved. */
function seatNumber(): number | null {
  const mine = myEntry();
  if (!mine) return null;
  const i = approvedGuests().findIndex((g) => g.id === mine.id);
  return i < 0 ? null : members.length + i + 1;
}

/** The ribbon on the visitor's card and the line under the form. */
function paintPlace(shareOn: boolean): void {
  const place = document.getElementById('joinPlace');
  const mount = document.getElementById('joinCard');
  const status = shareOn ? myCardStatus() : 'none';
  const seat = status === 'approved' ? seatNumber() : null;
  const others = playersAtTable() - (seat ? 1 : 0);
  let ribbon = '';
  let line = '';
  if (status === 'approved') {
    ribbon = seat ? `Player #${seat}` : 'At the table';
    line = `You are one of ${playersAtTable()} players at the table, and your card is in the binder for everyone.`;
  } else if (status === 'waiting') {
    ribbon = 'In line';
    line = `Your card joins the ${others} ${others === 1 ? 'player' : 'players'} already at the table as soon as an officer approves it.`;
  }
  if (place) {
    place.hidden = !line;
    place.textContent = line;
  }
  let tag = mount?.querySelector<HTMLElement>('.join-stamp') ?? null;
  if (!ribbon) return tag?.remove();
  if (mount && !tag) {
    tag = document.createElement('span');
    tag.className = 'join-stamp';
    tag.setAttribute('aria-hidden', 'true');
    mount.append(tag);
  }
  if (tag) tag.textContent = ribbon;
  // The first time this browser sees its card approved, celebrate once more.
  const mine = myEntry();
  if (status === 'approved' && mine) {
    let seen = '';
    try {
      seen = localStorage.getItem(CELEBRATED_KEY) ?? '';
    } catch {
      // storage blocked: celebrate anyway, once per page
    }
    if (seen !== mine.id) {
      try {
        localStorage.setItem(CELEBRATED_KEY, mine.id);
      } catch {
        // not kept
      }
      celebrate();
    }
  }
}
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
    paintPlace(shareOn);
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
      const adding = Boolean(saved && wantsShare && !same);
      // The count of players needs the approved cards; ask for them if the binder has not yet.
      const job = adding
        ? (guestsLoaded() ? Promise.resolve() : loadGuests()).then(() => addMyCard(saved!, found)).then(celebrate)
        : saved && wantsShare
          ? null
          : mine
            ? withdrawMyCard()
            : null;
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
  if (shareOn && myEntry()) void (guestsLoaded() ? Promise.resolve() : loadGuests()).then(checkMyCard);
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
