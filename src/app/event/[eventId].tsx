import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { EventDetail } from '@/components/event-detail';
import { EventFlowPage } from '@/components/event-flow-ui';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';

export default function EventDetailsScreen() {
  const { eventId, viewAs } = useLocalSearchParams<{ eventId: string; viewAs?: string }>();
  const { events } = useTemporaryEvents();
  const event = events.find((item) => item.id === eventId);
  const { account } = useTemporaryAccount();
  const role: TemporaryAccountRole =
    viewAs === 'organizer' || viewAs === 'attendee' ? viewAs : account?.role ?? 'attendee';
  const backRoute =
    account?.role === 'attendee'
      ? '/attendee'
      : account?.role === 'organizer'
        ? '/organizer'
        : '/';

  return (
    <EventFlowPage>
      {event ? (
        <EventDetail
          event={event}
          role={role}
          onBack={() => router.replace(backRoute)}
          onAddToCalendar={() =>
            router.push({
              pathname: '/calendar/[eventId]',
              params: { eventId: event.id, viewAs: role },
            })
          }
          onSetReminder={() =>
            router.push({
              pathname: '/reminder/[eventId]',
              params: { eventId: event.id, viewAs: role },
            })
          }
          onShare={() =>
            router.push({
              pathname: '/share/[eventId]',
              params: { eventId: event.id, viewAs: role },
            })
          }
          onEdit={
            role === 'organizer'
              ? () =>
                  router.push({
                    pathname: '/organizer/edit-event',
                    params: { eventId: event.id },
                  })
              : undefined
          }
        />
      ) : (
        <ThemedText>Event not found. Return to the event feed to choose an event.</ThemedText>
      )}
    </EventFlowPage>
  );
}
