# The binder's guest list (Supabase)

Visitors who sign their card in the join section are added to a guest list.
An officer approves or removes each card in the officer panel ("Edit details",
then "Guest list"). Approved cards show in the binder for everyone, in any
browser. Until the steps below are done, the site works as before: a visitor's
card stays in their own browser.

Everything here is free on Supabase's free plan. Supabase pauses a free project
after about a week with no visits; the binder then shows only the officers, and
an owner restores the project from the Supabase dashboard.

## Set it up (the owner, once, about 15 minutes)

Dashboard labels may differ a little from these.

1. Make a free account at supabase.com, ideally with a club email address so
   the club keeps it when officers change, and create a new project. Any name;
   pick a region on the US west coast. Keep the database password somewhere
   safe. The site never needs it.
2. Open the project's **SQL Editor**, paste all of `supabase/guest-list.sql`,
   and press **Run**. It creates the guest list, its rules and the officer list.
3. **Authentication, Sign In / Providers**: turn off **Allow new users to sign
   up**. Only the accounts you add in step 4 can sign in.
4. **Authentication, Users, Add user, Create new user**: one per officer, with
   their email and a password they choose (let them type it), and **Auto
   confirm user** ticked. Then, in the SQL Editor, make each one an officer:

   ```sql
   insert into public.binder_officers (user_id, note)
   select id, email from auth.users where email = 'officer@example.com';
   ```

   To take someone off, delete their row from `binder_officers` (or the user).
5. **Project Settings, API Keys** (or **Data API**): copy the **Project URL**
   (`https://<something>.supabase.co`) and the **publishable** key (older
   projects call it the `anon` `public` key). Put both in
   `src/content/club.json` as

   ```json
   "guestList": { "url": "https://<something>.supabase.co", "key": "<publishable key>" }
   ```

   or send them to whoever maintains the site. These two are meant to be
   public: the rules from step 2 decide what they can do.

   **Never** copy the `service_role` or **secret** key anywhere in the site or
   the repository. It skips every rule.

## What the rules allow

- Anyone: read approved cards; add a card, which always starts unapproved.
- The visitor who added a card: take it off, or see whether it was approved,
  with a private code their browser keeps (nobody can read the code back).
- Officers (in `binder_officers`, signed in): see every card, approve, remove.
- A card holds a name (up to 24 characters), an optional favorite commander,
  its colors and its Scryfall art address (only `cards.scryfall.io` art crops
  are accepted). No email or other personal detail is collected.
- At most 30 new cards an hour and 200 waiting at once, so a flood of fake
  names stops by itself.
