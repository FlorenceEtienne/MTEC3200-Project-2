# Welcome to PocketShare 👋

PocketShare is a mobile-first event discovery app for students and employees. It turns dense institutional announcements into concise, shareable event cards and helps people find the details they need.

## Problem

Students and employees miss relevant campus and workplace events because announcements are buried in high-volume email channels, cluttered with dense text, or disconnected from peer networks. It is difficult to identify the event's value and quickly retrieve the date, time, and location.

## Solution

PocketShare provides a scannable upcoming-event feed, focused event details, calendar export or preview, opt-in reminder preferences, a copyable event link, and a shareable flyer preview and download.

The MVP uses local prototype event data. Calendar export and reminder behavior are simulated or platform-dependent, and no backend or account authentication is included.

## Platform

PocketShare is a native mobile app built with Expo and React Native. It is designed for portrait phone layouts and supports Expo Go on iOS and Android, with reasonable web behavior for testing.

## Tech stack

- Expo ~58.0.26
- React Native 0.88.1
- React 19.3.0
- React DOM 19.3.0
- Expo Router ~58.0.32 with typed routes
- React Native Web ~0.21.4
- React Native Safe Area Context ~5.11.1
- React Native Gesture Handler ~3.3.0
- React Native Reanimated 4.7.1
- React Native Worklets 0.13.0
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

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the Expo development server

   ```bash
   npm run start
   ```

The start command explicitly targets Expo Go. You can also run `npx expo start --go`.
Scan the terminal QR code with Expo Go on a physical device, or choose from:

- [Expo Go](https://expo.dev/go), on a physical device
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- The web browser

You can also start a specific target directly:

```bash
npm run android
npm run ios
npm run web
```

`expo-dev-client` is installed for development builds. To start the app in an installed development build instead of Expo Go, run `npx expo start --dev-client`.

The app uses [Expo Router](https://docs.expo.dev/router/introduction/) file-based routing. Add reusable UI in `src/components/` and app routes in `src/app/`.

## How to run checks

```bash
npm run lint
npx tsc --noEmit
npx expo-doctor
```

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
