# Progress

## 2026-12-23

- Added the Figma account selection panel and attendee/organizer sign-up prototypes, routed from the feed's Sign up action.
- Added role-specific fields and in-form validation; signup starts an in-memory role session without sending or storing credentials.
- Signup now starts an in-memory attendee or organizer session and opens that role's pages. Added attendee event collections/options and organizer options/create/edit pages.
- Sessions contain no credentials and are cleared on logout or app restart. Organizer event publishing and edits remain prototypes.
- Made account selection the app's initial screen; returning from signup and logging out now goes back to account selection.
- Added a temporary role-selecting sign-in screen; logout now returns to sign-in and its back control returns to account selection.
- Added attendee viewer counts on event cards/details, plus event image/GIF URL, emoji, and tags in organizer create/edit previews.
- Create/publish and edit/save now update temporary in-memory event data and open the attendee or organizer event detail preview respectively.
- Removed the share action from organizer event details while keeping attendee sharing available.
- Added the shared Supabase JavaScript client, using Expo runtime config to read the public settings from `.env.local` without putting values in source.
- Replaced the event feed's hard-coded initial samples with Supabase `tasks` rows, mapping the supplied event columns into the existing card model and surfacing loading, empty, and error states.
- Added a Supabase migration for the read-only public `tasks` feed table; the remote table must be created by applying the migration before feed rows can load.
- Updated the create-event form to prefill from the earliest upcoming Supabase task, including its host, optional media, and emoji, while keeping the existing layout.
- Created the remote `public.tasks` table and seeded three upcoming prototype events for the feed and create-event prefill.

## 2026-12-22

- Rebuilt the PocketShare flow as five connected Expo Router screens matching the wireframe: event feed, event details, calendar export, reminder preferences, and peer sharing.
- Added navigation from event cards/shared links to details, detail actions to each follow-up panel, and return paths back to the event.
- Kept calendar download, reminder delivery, and flyer download clearly labeled as prototype behavior; added event-link sharing and an Outlook calendar action.
- Updated the shared event data and detail actions to match the wireframe's event summary and logistics.
- Matched the root theme provider to the app's hydration-safe color-scheme hook to prevent a web hydration mismatch during first render.

## 2026-12-15

- Built the PocketShare event feed home screen from the PRD and wireframe.
- Added a reusable event card component with category, title, date, time, location, and value tags.
- Replaced the Expo Starter web tab brand with Campus Events.
- Kept the implementation on local prototype data and did not add backend or reminder functionality.
- Validated the implementation with `npx tsc --noEmit`; the duplicate style key found during the first check was removed.
- Made event cards interactive with a detail view and back action, fixed dark-mode tag contrast, and moved the web tab bar to the bottom with scroll clearance.
- Updated Expo SDK dependencies and regenerated the npm lockfile; `npx expo install --check` and TypeScript now pass.
- Installed `expo-dev-client` using the Expo SDK-compatible version; dependency compatibility and TypeScript checks pass.
- Set standard start commands to explicitly use Expo Go so the CLI does not default to the installed development-client workflow.
