import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { TemporaryAccountProvider } from '@/contexts/temporary-account';
import { TemporaryEventsProvider } from '@/contexts/temporary-events';
import { useColorScheme } from '@/hooks/use-color-scheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <TemporaryAccountProvider>
        <TemporaryEventsProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </TemporaryEventsProvider>
      </TemporaryAccountProvider>
    </ThemeProvider>
  );
}
