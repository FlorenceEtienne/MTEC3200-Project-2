import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EventCard } from '@/components/event-card';
import { EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';

export function RoleEventFeed({
  role,
  onOptions,
}: {
  role: TemporaryAccountRole;
  onOptions: () => void;
}) {
  const { account } = useTemporaryAccount();
  const { events } = useTemporaryEvents();
  const isOrganizer = role === 'organizer';

  if (account?.role !== role) {
    return (
      <EventFlowPage>
        <PageTitle>Temporary {role} pages</PageTitle>
        <ThemedText type="small" themeColor="textSecondary">
          Choose this account type to enter its demo pages.
        </ThemedText>
        <View style={styles.createButton}>
          <FlowButton label="Choose account type" onPress={() => router.replace('/')} />
        </View>
      </EventFlowPage>
    );
  }

  return (
    <EventFlowPage headerAction={{ label: 'Options', onPress: onOptions }}>
      <Eyebrow>{`${role} / event feed`}</Eyebrow>
      <PageTitle>Upcoming events</PageTitle>
      <ThemedText type="small" themeColor="textSecondary">
        {account.name ? `Welcome, ${account.name}. ` : ''}
        Browse events from the campus community.
      </ThemedText>
      {isOrganizer && (
        <View style={styles.createButton}>
          <FlowButton
            label="Create an event"
            variant="primary"
            onPress={() => router.push('/organizer/create-event')}
          />
        </View>
      )}
      <View style={styles.eventList}>
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            showViewers={role === 'attendee'}
            onPress={() =>
              router.push({
                pathname: '/event/[eventId]',
                params: { eventId: event.id, viewAs: role },
              })
            }
          />
        ))}
      </View>
      <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
        Temporary {role} preview. No account data is saved.
      </ThemedText>
    </EventFlowPage>
  );
}

const styles = StyleSheet.create({
  createButton: {
    marginTop: Spacing.three,
  },
  eventList: {
    gap: Spacing.three,
    marginTop: Spacing.three,
  },
  footer: {
    marginTop: Spacing.four,
    textAlign: 'center',
  },
});
