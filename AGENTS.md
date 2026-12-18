# AGENTS.md

Instructions the AI follows for every task in this project.

## Project overview

PocketShare is a mobile-first Expo event discovery app for students and employees. It converts dense institutional announcements into concise, shareable event cards and supports calendar export, reminder preferences, and peer sharing. Read `PRD.md` before starting any task for the full product requirements.

The MVP core flow is: open the event feed, open an event detail, export or preview the calendar event, optionally select a reminder, and copy or prepare a shareable flyer.

## Tech stack

**Native app**

- Expo ~58.0.26
- React Native 0.88.1
- React 19.3.0
- React DOM 19.3.0
- Expo Router ~58.0.32 with typed routes
- React Native Web ~0.21.4
- React Native Gesture Handler ~3.3.0
- React Native Reanimated 4.7.1
- React Native Worklets 0.13.0
- React Native Safe Area Context ~5.11.1
- React Native Screens ~4.30.1
- Expo UI ~58.0.29
- Expo Constants ~58.0.16
- Expo Device ~58.0.5
- Expo Font ~58.0.12
- Expo Glass Effect ~58.0.5
- Expo Image ~58.0.18
- Expo Linking ~58.0.17
- Expo Splash Screen ~58.0.14
- Expo Status Bar ~58.0.5
- Expo Symbols ~58.0.5
- Expo System UI ~58.0.7
- Expo Web Browser ~58.1.0
- TypeScript ~6.0.3
- React types ~19.3.0
- No backend or database is required for the MVP

Use installed libraries before adding dependencies. Any native dependency must be compatible with Expo Go and Expo SDK 58. If a package has native code or an Expo-equivalent package, add it with `npx expo install`.

## Commands

- **Install dependencies:** `npm install`
- **Run the app in Expo Go:** `npm run start` or `npx expo start --go`
- **Run an installed development build:** `npx expo start --dev-client`
- **Run Android:** `npm run android`
- **Run iOS:** `npm run ios`
- **Run web:** `npm run web`
- **Lint:** `npm run lint`
- **Typecheck:** `npx tsc --noEmit`
- **Expo dependency check:** `npx expo-doctor`
- **Fix compatible dependency versions:** `npx expo install --fix`
- **Reset starter files:** `npm run reset-project`

Use `npx expo install <package>` instead of `npm install` when adding an Expo or React Native package. Run lint and typecheck after every code change.

## Project structure

- `PRD.md`: product scope and requirements. Read before implementation
- `docs/`: research, design, wireframes, and testing files. Do not edit
- `src/app/`: Expo Router screens and layouts
- `src/components/`: reusable UI components
- `src/constants/`: shared constants and theme values
- `src/hooks/`: reusable React hooks
- `src/global.css`: global web styles
- `assets/`: images and Expo app assets
- `package.json`: dependencies and scripts
- `app.json`: Expo configuration

Keep route files in `src/app/` and put reusable UI outside route files.

## Working rules

- Work on one screen or feature at a time
- Stop after each implementation step so it can be tested before continuing
- Explain every change in plain language, including which files changed and why
- Ask before adding a new dependency
- Do not change files unrelated to the current task
- Do not add features that are not in `PRD.md`
- Keep the code simple. Choose the clearest solution over the most advanced one
- Use local prototype data unless the task explicitly requires persistence
- Clearly label simulated reminder and calendar behavior
- Never put API keys or passwords in code. Use environment configuration only when a real integration requires it
- After every code change, add a dated entry to `PROGRESS.md` describing what changed
- Preserve existing behavior and validate changes with the smallest relevant command

## Platform rules

**Native app**

- Use Expo Router for navigation
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`
- Design mobile-first for portrait layouts
- Use phone-width layouts by default and provide reasonable web behavior
- Use only libraries that work in Expo Go
- Do not create or edit `ios/` or `android/` directories
- Configure native behavior in `app.json` and config plugins
- Do not use custom native code or development builds unless they are explicitly approved
- Do not use features that require a paid developer account
- Support iOS, Android, and web where the same implementation is practical
- Keep event title, date, time, location, and value tags readable at standard phone widths
- Reuse the existing theme, color, typography, and component patterns

Before using a newer or uncertain Expo, EAS, or React Native API, verify the installed Expo SDK major version and consult the matching Expo SDK documentation rather than relying on older training knowledge.

## Code style

- Use TypeScript and clear, descriptive names
- Keep route components focused on one screen
- Add short comments only where logic is not self-explanatory
- Preserve existing file and naming conventions
- Avoid unnecessary casts, native-only APIs, and brittle platform checks
- Use `SafeAreaView` or the existing safe-area patterns where needed
- Keep text and controls accessible, with readable contrast and sensible labels
- Do not disable type checking or lint rules to hide errors
- Use local state or AsyncStorage for prototype reminder preferences if persistence is required

## MVP scope

The implementation must prioritize:

- The upcoming-event feed
- A scannable event-detail screen
- Calendar export or preview
- Opt-in reminder timing
- A copyable event link
- A shareable flyer preview and download

Reminder delivery, live calendar synchronization, account authentication, search, live event management, and data backends are prototype exclusions unless the requirement is expanded in `PRD.md`.

## Out of scope

- Full social networking features such as profiles, in-app messaging, public comments, or follows
- Paid registration, ticketing, waitlists, or attendance check-in hardware
- Replacing institutional email or learning-management systems
- Live synchronization with Outlook, campus calendars, or event databases
- Real account authentication
- Personalized topic filtering
- Native social media auto-formatting
- Weekly digest mode
- Real reminder delivery by email or notification
- Real event organizer editing or publishing
