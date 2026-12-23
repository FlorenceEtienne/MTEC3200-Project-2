import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Platform, Share, StyleSheet, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import {
  BackToEvent,
  EventFlowPage,
  Eyebrow,
  FlowButton,
  PageTitle,
} from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function PeerSharingScreen() {
  const { eventId, viewAs } = useLocalSearchParams<{
    eventId: string;
    viewAs?: TemporaryAccountRole;
  }>();
  const { events } = useTemporaryEvents();
  const event = events.find((item) => item.id === eventId);
  const detailsRole: TemporaryAccountRole = viewAs === 'organizer' ? 'organizer' : 'attendee';
  const theme = useTheme();
  const [sharing, setSharing] = useState(false);

  async function copyEventLink() {
    if (!event || sharing) return;
    setSharing(true);
    try {
      if (Platform.OS === 'web' && navigator.clipboard) {
        await navigator.clipboard.writeText(event.shareUrl);
        Alert.alert('Link copied', 'The event link is ready to share.');
      } else {
        await Share.share({ message: event.shareUrl, title: event.title });
      }
    } catch (error) {
      Alert.alert(
        'Could not share the link',
        error instanceof Error ? error.message : 'The event link could not be shared.',
      );
    } finally {
      setSharing(false);
    }
  }

  function prepareFlyer() {
    Alert.alert('Flyer prepared', 'Flyer download is simulated in this prototype.');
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
          <Eyebrow>Peer sharing</Eyebrow>
          <PageTitle>Share this event</PageTitle>
          <ThemedText type="small" themeColor="textSecondary">
            Send a link that opens the event details, or share the flyer as an image.
          </ThemedText>

          <ThemedText type="smallBold" style={styles.sectionLabel}>
            Event link
          </ThemedText>
          <View style={styles.linkRow}>
            <TextInput
              accessibilityLabel="Event link"
              editable={false}
              value={event.shareUrl}
              selectTextOnFocus
              style={[
                styles.linkInput,
                { backgroundColor: theme.background, borderColor: theme.backgroundSelected, color: theme.text },
              ]}
            />
            <FlowButton label={sharing ? 'Sharing…' : 'Copy link'} onPress={copyEventLink} disabled={sharing} />
          </View>

          <ThemedText type="smallBold" style={styles.sectionLabel}>
            Shareable flyer
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.flyer}>
            <Eyebrow>{event.host} / Campus Events</Eyebrow>
            <ThemedText type="subtitle" style={styles.flyerTitle}>
              {event.title}
            </ThemedText>
            {event.mediaUrl ? (
              <Image
                accessibilityLabel={`${event.title} flyer image`}
                contentFit="cover"
                source={{ uri: event.mediaUrl }}
                style={styles.flyerImage}
              />
            ) : null}
            {event.emoji ? (
              <ThemedText accessibilityLabel={`Event emoji: ${event.emoji}`} style={styles.flyerEmoji}>
                {event.emoji}
              </ThemedText>
            ) : null}
            <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
            <ThemedText type="smallBold">
              {event.dateTime}
              {'\n'}
              {event.location}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.flyerDescription}>
              {event.description}
              {'\n'}
              {event.tags.join('  ·  ')}
            </ThemedText>
          </ThemedView>

          <View style={styles.actions}>
            <FlowButton label="Download flyer image" onPress={prepareFlyer} />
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
          <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
            The link is a prototype URL; flyer download is simulated.
          </ThemedText>
        </>
      ) : (
        <ThemedText>Event not found. Return to the event directory to choose an event.</ThemedText>
      )}
    </EventFlowPage>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  linkInput: {
    minWidth: 0,
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: Spacing.two,
    fontSize: 14,
  },
  flyer: {
    borderRadius: 12,
    padding: Spacing.three,
  },
  flyerTitle: {
    fontSize: 28,
    lineHeight: 34,
    marginTop: Spacing.two,
    marginBottom: Spacing.two,
  },
  flyerImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: Spacing.two,
  },
  flyerEmoji: {
    fontSize: 28,
    marginBottom: Spacing.two,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.two,
  },
  flyerDescription: {
    marginTop: Spacing.two,
  },
  actions: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  note: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
});
