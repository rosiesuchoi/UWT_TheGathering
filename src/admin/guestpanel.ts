// The officer panel's "Guest list" tab: sign in to the guest list (Supabase)
// with the officer account the owner made, then approve or remove visitors'
// cards. These changes happen at once, not with "Save changes": they live in
// the guest list, not in the repository.
//
// The password goes only to the project address in club.json (checked in
// guestlist.ts) and the session is kept in this page's memory only.
import { COLUMNS, GuestListError, guestFetch, guestListOn, loadGuests, rowToGuest, type Guest } from '../content/guestlist';
import { button, el, field } from './dom';

let session: { token: string; email: string; expires: number } | null = null;

async function signIn(email: string, password: string): Promise<void> {
  const res = await guestFetch('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) });
  const body = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!body.access_token) throw new GuestListError('The guest list did not sign you in.');
  const token = body.access_token;
  // Only accounts on the officer list may approve or remove.
  const who = await guestFetch('/rest/v1/binder_officers?select=user_id', {}, token);
  const rows = (await who.json()) as unknown[];
  if (rows.length === 0) throw new GuestListError('That account is not on the officer list. The owner adds officers in Supabase (see supabase/README.md).');
  session = { token, email, expires: Date.now() + (body.expires_in ?? 3600) * 1000 - 60_000 };
}

async function allCards(): Promise<Guest[]> {
  const res = await guestFetch(`/rest/v1/binder_cards?select=${COLUMNS}&order=created_at.desc&limit=500`, {}, session!.token);
  return ((await res.json()) as unknown[]).map(rowToGuest).filter((g): g is Guest => g !== null);
}

const approve = (id: string): Promise<Response> =>
  guestFetch(`/rest/v1/binder_cards?id=eq.${id}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ approved: true }) }, session!.token);

const remove = (id: string): Promise<Response> =>
  guestFetch(`/rest/v1/binder_cards?id=eq.${id}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }, session!.token);

function when(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function guestPanel(): HTMLElement {
  const root = el('div', 'adm-body');
  const status = el('p', 'adm-hint');
  status.setAttribute('role', 'status');

  if (!guestListOn()) {
    root.append(
      el('p', 'adm-note', 'The guest list is not set up yet, so visitors’ cards stay in their own browsers.'),
      el(
        'p',
        'adm-hint',
        'To turn it on, the owner makes a free Supabase project and puts its address and publishable key in club.json as "guestList". The steps are in supabase/README.md in the repository.',
      ),
    );
    return root;
  }

  const body = el('div', 'adm-guests');
  root.append(
    el(
      'p',
      'adm-note',
      'Visitors who tick "put my card in the binder for everyone" wait here until an officer approves them. Approving or removing happens at once, for everyone; it is not part of "Save changes".',
    ),
    status,
    body,
  );

  const paintSignIn = (): void => {
    const form = el('form', 'adm-form');
    let email = '';
    let password = '';
    const pass = field('Password', { value: '', type: 'password', onInput: (v) => (password = v) });
    pass.querySelector('input')?.setAttribute('autocomplete', 'current-password');
    const mail = field('Officer email', { value: '', type: 'email', onInput: (v) => (email = v) });
    mail.querySelector('input')?.setAttribute('autocomplete', 'username');
    const go = el('button', 'adm-btn adm-primary', 'Sign in to the guest list');
    go.type = 'submit';
    form.append(
      el('p', 'adm-hint', 'Use the guest-list account the owner made for you in Supabase. It is separate from your GitHub token.'),
      mail,
      pass,
      go,
    );
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Signing in…';
      go.disabled = true;
      signIn(email.trim(), password)
        .then(() => {
          status.textContent = '';
          void paintList();
        })
        .catch((err: unknown) => {
          status.textContent = err instanceof Error ? err.message : 'Could not sign in.';
          go.disabled = false;
        });
    });
    body.replaceChildren(form);
  };

  const row = (g: Guest): HTMLElement => {
    const item = el('li', 'adm-guest');
    const who = el('div', 'adm-guest-who');
    who.append(el('b', '', g.name), el('span', '', g.commander ? `Favorite commander: ${g.commander.name}` : 'No commander given'), el('span', 'adm-hint', when(g.created)));
    const tools = el('div', 'adm-tools');
    const act = (label: string, job: () => Promise<unknown>, done: string): HTMLButtonElement =>
      button(label, `adm-btn adm-small${label === 'Remove' ? ' adm-danger' : ''}`, () => {
        if (label === 'Remove' && !window.confirm(`Remove ${g.name}'s card from the binder for everyone? This cannot be undone.`)) return;
        status.textContent = 'Working…';
        job()
          .then(() => {
            status.textContent = done;
            void loadGuests();
            void paintList();
          })
          .catch((err: unknown) => {
            status.textContent = err instanceof Error ? err.message : 'That did not work.';
          });
      });
    if (!g.approved) tools.append(act('Approve', () => approve(g.id), `${g.name} is in the binder for everyone.`));
    tools.append(act('Remove', () => remove(g.id), `${g.name}'s card was removed.`));
    item.append(who, tools);
    return item;
  };

  const paintList = async (): Promise<void> => {
    if (!session || Date.now() > session.expires) {
      session = null;
      paintSignIn();
      return;
    }
    let cards: Guest[];
    try {
      cards = await allCards();
    } catch (err) {
      status.textContent = err instanceof Error ? err.message : 'The guest list could not be read.';
      return;
    }
    const waiting = cards.filter((g) => !g.approved);
    const shown = cards.filter((g) => g.approved);
    const list = (items: Guest[], empty: string): HTMLElement => {
      if (items.length === 0) return el('p', 'adm-hint', empty);
      const ul = el('ul', 'adm-guest-list');
      ul.append(...items.map(row));
      return ul;
    };
    const head = el('div', 'adm-tools');
    head.append(
      el('span', 'adm-hint', `Signed in as ${session.email}.`),
      button('Refresh', 'adm-btn adm-small', () => void paintList()),
      button('Sign out of the guest list', 'adm-btn adm-small', () => {
        session = null;
        status.textContent = '';
        paintSignIn();
      }),
    );
    body.replaceChildren(
      head,
      el('p', 'adm-sub', `Waiting for approval (${waiting.length})`),
      list(waiting, 'Nobody is waiting.'),
      el('p', 'adm-sub', `In the binder for everyone (${shown.length})`),
      list(shown, 'No visitor cards yet.'),
    );
  };

  if (session) void paintList();
  else paintSignIn();
  return root;
}
