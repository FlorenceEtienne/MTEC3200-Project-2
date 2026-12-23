import type { ConfigContext, ExpoConfig } from 'expo/config'; // Imports the Expo config types used by this dynamic configuration.
export default ({ config }: ConfigContext): ExpoConfig => ({ // Extends the existing app.json configuration.
  ...config, // Preserves the existing Expo app settings.
  name: config.name ?? 'PocketShare', // Keeps the app name defined for Expo's complete config type.
  slug: config.slug ?? 'PocketShare', // Keeps the configured app slug defined for Expo's complete config type.
  extra: { // Adds runtime values that the app can read through expo-constants.
    ...config.extra, // Preserves any existing runtime configuration.
    supabaseUrl: process.env.NEXT_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL, // Uses the requested URL name with the existing .env.local name as a fallback.
    supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, // Maps the browser-safe Supabase publishable key into Expo runtime config.
  }, // Ends the Expo extra configuration.
}); // Exports the merged Expo configuration.
