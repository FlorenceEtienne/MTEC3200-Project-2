import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import {
  BackToEvent,
  EventFlowPage,
  EventSummary,
  Eyebrow,
  FlowButton,
  PageTitle,
} from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ReminderTiming = 'day-before' | 'morning-of';

export default function ReminderPreferencesScreen() {
  const { eventId, viewAs } = useLocalSearchParams<{
    eventId: string;
    viewAs?: TemporaryAccountRole;
  }>();
  const { events } = useTemporaryEvents();
  const event = events.find((item) => item.id === eventId);
  const detailsRole: TemporaryAccountRole = viewAs === 'organizer' ? 'organizer' : 'attendee';
  const theme = useTheme();
  const [timing, setTiming] = useState<ReminderTiming>('day-before');
  const [email, setEmail] = useState('');

  function saveReminder() {
    if (!event) return;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Enter an email address', 'Use a valid email address to save this demo preference.');
      return;
    }
    Alert.alert(
      'Reminder preference saved',
      `The ${timing === 'day-before' ? 'day-before' : 'morning-of'} preference is saved for this demo. No email or notification will be sent.`,
      [
        {
          text: 'Back to event',
          onPress: () =>
            router.replace({
              pathname: '/event/[eventId]',
              params: { eventId: event.id, viewAs: detailsRole },
            }),
        },
      ],
    );
  }

  return (
    <EventFlowPage>
      {event ? (
        <>
          <BackToEvent
            onPress={() =>
              router.replace({
                pathname: '/event/[eventId]',
                params: { eventId: event.id, viewAs: detailsRole },
              })
            }
          />
          <Eyebrow>Opt-in reminder</Eyebrow>
          <PageTitle>Get a reminder</PageTitle>
          <ThemedText type="small" themeColor="textSecondary">
            Pick when the reminder would arrive. This demo uses a sample email address.
          </ThemedText>
          <EventSummary event={event} />

          <ThemedText type="smallBold" style={styles.sectionLabel}>
            Send it
          </ThemedText>
          <ReminderOption
            selected={timing === 'day-before'}
            label="The day before"
            detail={event.reminderDayBefore}
            onPress={() => setTiming('day-before')}
          />
          <ReminderOption
            selected={timing === 'morning-of'}
            label="The morning of"
            detail={event.reminderMorningOf}
            onPress={() => setTiming('morning-of')}
          />

          <ThemedText type="smallBold" style={styles.sectionLabel}>
            Email address
          </ThemedText>
          <TextInput
            accessibilityLabel="Email address"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="you@example.edu"
            placeholderTextColor={theme.textSecondary}
            value={email}
            style={[
              styles.emailInput,
              {
                backgroundColor: theme.background,
                borderColor: theme.backgroundSelected,
                color: theme.text,
              },
            ]}
          />

          <View style={styles.bottomAction}>
            <FlowButton label="Turn on reminder" variant="primary" onPress={saveReminder} />
            <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
              Demo only. No email will be sent.
            </ThemedText>
          </View>
        </>
      ) : (
        <ThemedText>Event not found. Return to the event directory to choose an event.</ThemedText>
      )}
    </EventFlowPage>
  );
}

function ReminderOption({
  selected,
  label,
  detail,
  onPress,
}: {
  selected: boolean;
  label: string;
  detail: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.option,
        {
          backgroundColor: selected ? '#EEEDF6' : theme.background,
          borderColor: selected ? '#5452A6' : theme.backgroundSelected,
        },
      ]}>
      <ThemedText style={styles.radio}>{selected ? '◉' : '○'}</ThemedText>
      <View>
        <ThemedText type="smallBold">{label}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {detail}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  option: {
    minHeight: 58,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.two,
  },
  radio: {
    color: '#45417C',
    fontSize: 18,
  },
  emailInput: {
    height: 48,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  bottomAction: {
    marginTop: Spacing.five,
  },
  note: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
});
