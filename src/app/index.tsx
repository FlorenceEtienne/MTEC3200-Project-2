import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { EventFlowPage, Eyebrow, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ChooseAccountTypeScreen() {
  return (
    <EventFlowPage>
      <Eyebrow>Sign up</Eyebrow>
      <PageTitle>Choose an account type</PageTitle>
      <ThemedText type="small" themeColor="textSecondary">
        How will you use Campus Events?
      </ThemedText>
      <View style={styles.options}>
        <AccountTypeCard
          title="Attendee"
          description="Find campus events you want to attend."
          onPress={() => router.push('/signup/attendee')}
        />
        <AccountTypeCard
          title="Organizer"
          description="Host events for the campus community."
          onPress={() => router.push('/signup/organizer')}
        />
      </View>
      <Pressable
        accessibilityRole="link"
        onPress={() => router.push('/sign-in')}
        style={styles.signInLink}>
        <ThemedText type="small" themeColor="textSecondary">
          Already have an account? <ThemedText type="smallBold">Sign in</ThemedText>
        </ThemedText>
      </Pressable>
    </EventFlowPage>
  );
}

function AccountTypeCard({
  title,
  description,
  onPress,
}: {
  title: string;
  description: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Continue as ${title.toLowerCase()}`}
      onPress={onPress}
      style={({ pressed }) => [styles.cardPressable, pressed && styles.pressed]}>
      <ThemedView type="background" style={[styles.card, { borderColor: theme.backgroundSelected }]}>
        <ThemedText type="default" style={styles.cardTitle}>
          {title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {description}
        </ThemedText>
        <ThemedText type="smallBold" style={styles.cardAction}>
          Continue as {title.toLowerCase()} →
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  options: {
    gap: Spacing.two,
    marginTop: Spacing.four,
  },
  cardPressable: {
    borderRadius: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  cardTitle: {
    fontWeight: '700',
  },
  cardAction: {
    color: '#45417C',
  },
  signInLink: {
    alignSelf: 'center',
    marginTop: Spacing.four,
  },
  pressed: {
    opacity: 0.75,
  },
});
