# PRD: PocketShare

## Summary

PocketShare is a mobile-first event discovery app for students and employees that turns dense institutional announcements into concise, shareable event cards. It helps users quickly find what an event offers, save the event, receive a timely reminder, and share details with peers.

## Problem

**Problem statement:**

Students and employees miss relevant campus and workplace events because announcements are buried in high-volume email channels, cluttered with excessive text, or disconnected from peer networks. Participants struggle to identify the event's value and retrieve date, time, and location details quickly, so they overlook or forget events.

**How might we:**

How might we design concise, visually scannable event announcements that highlight core value and logistics at a glance, and make it easy to remember and share them?

## Research

- **Participants:** Five students or employees were interviewed about how they receive, revisit, and share institutional event information. Names were excluded from the research records.
- **Key findings:**
  - Outlook or school email is the primary way participants receive campus and workplace information.
  - Participants pay attention when event cards are concise and show useful activities, free food, networking, date, time, and location.
  - Users revisit event information shortly before an event, usually to confirm a small detail or calendar date.
  - Peer sharing happens through AirDrop, physical posters, links, forms, friends, classmates, and social channels, but less-connected participants may not receive event information.
- **What surprised us:** Several participants do not avoid events because they dislike them; busy schedules, repeated announcements, dense text, low relevance, and inbox overload make it difficult for them to notice or act on event details.

Supporting files: [synthesis.md](docs/synthesis.md), [comparative-analysis.md](docs/comparative-analysis.md), [interview notes](docs/interviews/), [journey map](docs/journey-map.png), [affinity wall](docs/affinity-wall.png), and [wireframes](docs/PocketShare-Wireframe_Screenshot-3.jpeg).

## Users

**Event Discoverer**

- **Who they are:** A student or employee who receives institutional announcements but may miss details in email or other channels.
- **Goal:** Quickly decide whether an event is relevant and save or remember the key logistics.
- **Context:** Usually on a mobile device while moving between classes or work, or while checking messages shortly before an event.

**Event Sharer**

- **Who they are:** A student or employee who sees an event and wants to forward it to a friend or peer network.
- **Goal:** Share the event with as little friction as possible.
- **Context:** In a messaging app, social app, or in person while using a phone.

**Event Organizer**

- **Who they are:** A campus center or workplace group that creates and distributes an event announcement.
- **Goal:** Present event information in a clear format that is easy to forward and revisit.
- **Context:** In MVP testing, organizer-created event content is represented by static prototype data rather than an organizer-facing CMS.

## Platform

- **Platform:** Native mobile app built with Expo and React Native.
- **Why:** The research focuses on phone-based, lightweight retrieval and sharing behaviors. Expo supports a single cross-platform prototype for iOS, Android, and web previews while keeping the app usable in Expo Go.

## Core flow

The one flow that must work from start to finish:

1. A user chooses Attendee or Organizer and completes the corresponding temporary sign-up form, or signs in with a selected demo role.
2. The user enters the selected role's event pages; the attendee and organizer flows remain separate until logout.
3. The user scans events and opens a card to review the title, category, host, date, time, location, tags, and brief description.
4. The user exports or previews the event for the device calendar, optionally chooses a reminder, or opens sharing.
5. Attendees see an event viewer count; organizers can add event tags, an image/GIF URL, and an emoji, then preview published or edited events.
6. Logging out clears the temporary role and returns to sign in; the sign-in back control returns to account selection. Role sessions and credentials are not persisted.

## Screens

**Event Feed**

- **User type:** Event Discoverer
- **Purpose:** Scan upcoming events and identify relevant options quickly.
- **Elements:** App title, "Upcoming events" heading, short introduction, category labels, event cards, attendee-only viewer counts, and a preview-only footer.
- **Main action:** Open an event card.
- **Leads to:** Event Details

**Event Details**

- **User type:** Event Discoverer
- **Purpose:** Give the user enough information to decide and act.
- **Elements:** Back control, category and host, event title, date, time, location, visual tags, and a short "what to expect" description.
- **Main action:** Add to calendar.
- **Leads to:** Calendar Export or Set Reminder, then back to Event Details

**Calendar Export**

- **User type:** Event Discoverer
- **Purpose:** Confirm that the event has been prepared for the calendar.
- **Elements:** Event summary, generated calendar filename, download action, and Outlook action.
- **Main action:** Download or open the calendar file.
- **Leads to:** Back to Event Details

**Reminder Preferences**

- **User type:** Event Discoverer
- **Purpose:** Let the user choose when to receive a reminder.
- **Elements:** Selected event summary, day-before and morning-of options, email address field, and explanatory demo copy.
- **Main action:** Turn on the reminder.
- **Leads to:** Back to Event Details

**Peer Sharing**

- **User type:** Event Sharer
- **Purpose:** Make the event easy to send to a person or publish in another channel.
- **Elements:** Copyable event link, shareable flyer preview, event title, logistics, description, tags, and download action.
- **Main action:** Copy the event link or download the flyer image.
- **Leads to:** Back to Event Details

**Temporary Sign-in**

- **Purpose:** Re-enter the attendee or organizer prototype without real account authentication.
- **Elements:** Role selector, email and password fields, and a back control to account selection.
- **Main action:** Open the selected role's temporary pages.
- **Leads to:** The selected role's event feed; logout returns here.

**Organizer Event Management**

- **Purpose:** Create or edit an event preview for the campus community.
- **Elements:** Event name, type, date, time, location, description, comma-separated tags, image/GIF URL, and emoji.
- **Main action:** Publish or save in local in-memory prototype state.
- **Leads to:** Attendee event details after publishing, or organizer event details after editing.

## Features

**Must-have (MVP):**

- Standardized, scannable event card template with title, host, date, time, location, value tags, and a short description.
- Upcoming-event feed with category labels and concise event summaries.
- Event-detail screen that prioritizes logistics and immediate value.
- Calendar export using an `.ics` file or an Outlook opening action.
- Opt-in reminder selection for the day before or morning of an event.
- Copyable short event link.
- Downloadable shareable flyer image.
- Attendee-only event viewer counts and event media previews.
- Temporary organizer event creation/edit previews with tags, image/GIF URLs, and emoji.
- Temporary role selection on sign-in; credentials are not authenticated or persisted.

**Nice to have, but not MVP:**

- Personalized topic or interest filtering.
- Native social media auto-formatting for campus accounts or digital screens.
- Weekly digest mode.
- Real reminder delivery through email or notifications.
- Real event organizer publishing to a live service; create/edit actions only update in-memory prototype data.
- Search and a dynamic event directory.

**Out of scope:**

- Full social networking features such as profiles, in-app messaging, public comments, or follows.
- Paid registration, ticketing, waitlists, or attendance check-in hardware.
- Replacement of institutional email or learning-management systems.
- Live synchronization with Outlook, campus calendars, or event databases.
- Real account authentication.

## Data

- **Event:** ID, title, host, category, date, time, location, description, tags, optional image/GIF URL and emoji, viewer count, share link, and calendar data.
- **Supabase feed row (`public.tasks`):** ID, title, host, category, event date, start/end times, location, description, comma-separated tags, and optional media URL and emoji.
- **Reminder preference:** Selected event, reminder timing, email address, and enabled state.
- **Share action:** Event ID and selected share method: copy link or download flyer.

The event feed reads from Supabase `public.tasks`; reminder and sharing data can remain local prototype data. No account system is required. Reminder and sharing actions should clearly indicate when they are simulated.

## Technical requirements

- Expo SDK 58 or the current app dependency version, with React Native 0.88.1 and Expo Router.
- Mobile-first layouts that work in portrait orientation and can preview on web.
- Expo Router file-based navigation under `src/app/`.
- Cross-platform text, spacing, and controls without custom native code or development-only native modules.
- Prototype-only local state or AsyncStorage for reminder preferences.
- Calendar export should create a valid `.ics` data payload or provide a clearly labeled working preview for platforms that cannot generate or open it.
- Share link should copy or prepare a shareable URL for the selected event.
- Flyer export should create or download an image in supported environments.
- No API keys, passwords, or secrets in source code.
- The event feed reads `public.tasks` through the Supabase JavaScript client with public read access protected by row-level security.
- The app must run in Expo Go where the selected modules permit.
- The app must pass Expo lint and TypeScript checks before completion.

## Success criteria

- A person outside the team completes the event-feed-to-sharing core flow without help.
- At least 4 of 5 test participants can identify the event name, date, time, and location within 30 seconds of opening an event card.
- At least 4 of 5 test participants can find and activate a calendar action and a reminder or sharing action without guidance.
- Event title, date, time, location, and value tags remain readable on a standard phone viewport.
- At least 80% of tested core actions finish successfully in the supported prototype environment.
- No participant confusion between simulated, download, and real-sent reminder behavior.

## Milestones

**Milestone 1: Event Feed**

- **What gets built:** The app shell and feed screen with the PocketShare heading, event cards, categories, and navigation to one detail screen.
- **Done when:** A tester can open the feed and select an event from at least three card examples.

**Milestone 2: Event Details**

- **What gets built:** The event-detail screen with title, host, date, time, location, tags, description, and actions to continue into calendar or sharing.
- **Done when:** A tester can locate all core event logistics and choose an action.

**Milestone 3: Calendar Export**

- **What gets built:** The calendar-confirmation screen, `.ics` or platform-compatible download action, and Outlook action.
- **Done when:** A tester can start the calendar export and see a clear success or platform limitation state.

**Milestone 4: Reminder Preference**

- **What gets built:** Reminder options, event summary, email field, selected state, and a turn-on action with simulated behavior clearly labeled.
- **Done when:** A tester can select a timing and save a prototype reminder preference locally.

**Milestone 5: Peer Sharing**

- **What gets built:** Copyable event link and shareable flyer preview with copy and download actions.
- **Done when:** A tester can copy a link or prepare a flyer and understand what the app did.

## Assumptions and risks

- **Riskiest assumption:** Busy students and employees will adopt a new streamlined event link or calendar workflow and will notice or attend more events rather than continuing to tune out institutional announcements.
- Participants prefer concise event details, but some may not open a new app or separate event link consistently.
- Calendar export behavior varies by platform and browser or native app capability.
- Reminder preferences do not create real notifications or emails in an MVP that lacks a backend.
- Static event content may make the prototype feel complete while masking the need for live event maintenance.
- Peer sharing helps only if the receiving person can open a lightweight event page or image without installing extra software.
- Filtering and digest features are not validated by the MVP and should remain out of scope.

## Open questions

- Should the MVP use a real event detail link or an internal Expo route only? A real event detail link.
- Which event categories should appear in the first prototype beyond Career, Workshop, and Community? Meetups, business opportunities, or ceremony.
- Should reminder state be stored only on the device, or will the project add email delivery later? It will only be stored on the device.
- Does the target audience need iOS, Android, and web parity, or is one mobile platform sufficient for MVP validation? It will need all three.
- Which flyer format and dimensions should be used for shared downloads? Standard flyer sizes.
