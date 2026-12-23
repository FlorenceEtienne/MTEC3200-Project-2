import { createClient } from '@supabase/supabase-js'; // Imports the Supabase client factory.
import Constants from 'expo-constants'; // Reads the runtime configuration supplied by Expo.
const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl; // Retrieves the Supabase project URL without exposing its value in source code.
const supabasePublishableKey = Constants.expoConfig?.extra?.supabasePublishableKey; // Retrieves the public publishable key from Expo runtime configuration.
export const supabase = typeof supabaseUrl === 'string' && supabaseUrl && typeof supabasePublishableKey === 'string' && supabasePublishableKey ? createClient(supabaseUrl, supabasePublishableKey) : null; // Creates the shared client when Expo runtime config is available and avoids failing during server rendering.
