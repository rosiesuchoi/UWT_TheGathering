-- The binder's guest list: visitors sign it from the join section, officers
-- approve or remove cards from the officer panel, and approved cards show in
-- every visitor's binder. Run this once in the Supabase SQL editor (see
-- supabase/README.md). Running it again is safe.
--
-- Who can do what (row level security):
--   anyone   - read approved cards; add a card, which always starts unapproved;
--              take their own card off, or ask whether it was approved, with
--              the private code their browser made when they added it
--   officers - read every card, approve, remove (officers are listed in
--              binder_officers; nobody else can change a card)
-- The page holds only the project's publishable (anon) key, which can do no
-- more than "anyone" above. Never put the service_role or secret key in the site.

create table if not exists public.binder_cards (
  id uuid primary key,
  -- Made by the visitor's browser and kept there. Nobody can read it back.
  secret uuid not null,
  created_at timestamptz not null default now(),
  name text not null
    check (char_length(name) between 1 and 24 and name = btrim(name)),
  commander text
    check (commander is null or char_length(commander) between 1 and 80),
  colors text[] not null default '{}'
    check (colors <@ array['chalk', 'tide', 'dusk', 'ember', 'grove']::text[] and cardinality(colors) <= 5),
  -- Only Scryfall art crops, so nobody can make the binder load a picture from anywhere else.
  art_url text
    check (art_url is null or art_url ~ '^https://cards\.scryfall\.io/art_crop/front/[0-9a-f]/[0-9a-f]/[0-9a-f-]{36}\.jpg(\?[0-9]+)?$'),
  artist text
    check (artist is null or char_length(artist) <= 80),
  approved boolean not null default false
);

create table if not exists public.binder_officers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text
);

alter table public.binder_cards enable row level security;
alter table public.binder_officers enable row level security;

revoke all on public.binder_cards from anon, authenticated;
revoke all on public.binder_officers from anon, authenticated;
-- Every column but the private code can be read; only officers change a card.
grant select (id, created_at, name, commander, colors, art_url, artist, approved)
  on public.binder_cards to anon, authenticated;
grant insert on public.binder_cards to anon, authenticated;
grant update (approved), delete on public.binder_cards to authenticated;
grant select on public.binder_officers to authenticated;

create or replace function public.is_binder_officer() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.binder_officers where user_id = auth.uid());
$$;

drop policy if exists "approved cards are public" on public.binder_cards;
create policy "approved cards are public" on public.binder_cards
  for select to anon, authenticated
  using (approved or public.is_binder_officer());

drop policy if exists "anyone can sign the guest list" on public.binder_cards;
create policy "anyone can sign the guest list" on public.binder_cards
  for insert to anon, authenticated
  with check (approved = false);

drop policy if exists "officers approve" on public.binder_cards;
create policy "officers approve" on public.binder_cards
  for update to authenticated
  using (public.is_binder_officer())
  with check (public.is_binder_officer());

drop policy if exists "officers remove" on public.binder_cards;
create policy "officers remove" on public.binder_cards
  for delete to authenticated
  using (public.is_binder_officer());

drop policy if exists "officers see themselves" on public.binder_officers;
create policy "officers see themselves" on public.binder_officers
  for select to authenticated
  using (user_id = auth.uid());

-- A visitor takes their own card off, with the code their browser kept.
create or replace function public.withdraw_card(card_id uuid, card_secret uuid) returns boolean
language sql security definer set search_path = public as $$
  with gone as (
    delete from public.binder_cards where id = card_id and secret = card_secret returning 1
  )
  select exists (select 1 from gone);
$$;

-- A visitor asks about their own card: 'waiting', 'approved', or 'gone' (removed).
create or replace function public.card_status(card_id uuid, card_secret uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select case when approved then 'approved' else 'waiting' end
       from public.binder_cards where id = card_id and secret = card_secret),
    'gone');
$$;

revoke all on function public.withdraw_card(uuid, uuid) from public;
revoke all on function public.card_status(uuid, uuid) from public;
revoke all on function public.is_binder_officer() from public;
grant execute on function public.withdraw_card(uuid, uuid) to anon, authenticated;
grant execute on function public.card_status(uuid, uuid) to anon, authenticated;
grant execute on function public.is_binder_officer() to anon, authenticated;

-- Slows down a flood of fake names: at most 30 new cards an hour, and at most
-- 200 waiting for approval at once. The time of a new card is always now.
create or replace function public.binder_throttle() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.binder_cards where created_at > now() - interval '1 hour') >= 30
     or (select count(*) from public.binder_cards where not approved) >= 200 then
    raise exception 'The guest list is busy. Try again later.';
  end if;
  new.created_at := now();
  new.approved := false;
  return new;
end $$;

drop trigger if exists binder_throttle on public.binder_cards;
create trigger binder_throttle
  before insert on public.binder_cards
  for each row execute function public.binder_throttle();
