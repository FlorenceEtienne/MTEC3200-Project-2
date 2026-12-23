import { Alert, Linking, StyleSheet, View } from 'react-native';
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

function calendarAlert() {
  Alert.alert('Prototype export', 'This .ics download is simulated. No file was downloaded.');
}

export default function CalendarExportScreen() {
  const { eventId, viewAs } = useLocalSearchParams<{
    eventId: string;
    viewAs?: TemporaryAccountRole;
  }>();
  const { events } = useTemporaryEvents();
  const event = events.find((item) => item.id === eventId);
  const detailsRole: TemporaryAccountRole = viewAs === 'organizer' ? 'organizer' : 'attendee';

  async function openOutlook() {
    if (!event) return;
    const outlookUrl = `https://outlook.office.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(
      event.title,
    )}&startdt=${encodeURIComponent(event.startsAt)}&enddt=${encodeURIComponent(
      event.endsAt,
    )}&location=${encodeURIComponent(event.location)}&body=${encodeURIComponent(event.description)}`;
    try {
      await Linking.openURL(outlookUrl);
    } catch (error) {
      Alert.alert(
        'Could not open Outlook',
        error instanceof Error ? error.message : 'The calendar link could not be opened.',
      );
    }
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
          <Eyebrow>Calendar export</Eyebrow>
          <PageTitle>Your calendar file is ready</PageTitle>
          <ThemedText type="small" themeColor="textSecondary">
            This shows what would happen after exporting. No file is downloaded in this prototype.
          </ThemedText>
          <EventSummary event={event} />

          <View style={styles.fileCard}>
            <Eyebrow>Calendar file / .ics</Eyebrow>
            <ThemedText type="smallBold" style={styles.fileName}>
              {event.id}.ics
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Simulated .ics export. No file was downloaded.
            </ThemedText>
          </View>

          <View style={styles.actions}>
            <FlowButton label="Download .ics again" onPress={calendarAlert} />
            <FlowButton label="Open in Outlook" onPress={openOutlook} />
          </View>
          <View style={styles.bottomAction}>
            <FlowButton
              label="Back to event"
              variant="soft"
              onPress={() =>
                router.replace({
                  pathname: '/event/[eventId]',
                  params: { eventId: event.id, viewAs: detailsRole },
                })
              }
            />
          </View>
        </>
      ) : (
        <ThemedText>Event not found. Return to the event directory to choose an event.</ThemedText>
      )}
    </EventFlowPage>
  );
}

const styles = StyleSheet.create({
  fileCard: {
    backgroundColor: '#EEEDF6',
    borderRadius: 12,
    padding: Spacing.three,
    marginTop: Spacing.three,
    gap: Spacing.one,
  },
  fileName: {
    color: '#29283B',
  },
  actions: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  bottomAction: {
    marginTop: Spacing.five,
  },
});
