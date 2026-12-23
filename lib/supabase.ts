import { createClient } from '@supabase/supabase-js'; // Imports the Supabase client factory.
import Constants from 'expo-constants'; // Reads the runtime configuration supplied by Expo.
const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl; // Retrieves the Supabase project URL without exposing its value in source code.
const supabasePublishableKey = Constants.expoConfig?.extra?.supabasePublishableKey; // Retrieves the public publishable key from Expo runtime configuration.
if (typeof supabaseUrl !== 'string' || !supabaseUrl || typeof supabasePublishableKey !== 'string' || !supabasePublishableKey) { // Checks that both required public settings are configured.
  throw new Error('Supabase configuration is missing; check NEXT_SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.'); // Fails clearly instead of creating a broken client.
} // Ends the required configuration check.
export const supabase = createClient(supabaseUrl, supabasePublishableKey); // Exports the app-wide Supabase client.
