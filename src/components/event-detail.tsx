import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import type { PocketShareEvent } from '@/constants/events';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type EventDetailProps = {
  event: PocketShareEvent;
  onBack: () => void;
  onAddToCalendar: () => void;
  onSetReminder: () => void;
  onShare: () => void;
  role: TemporaryAccountRole;
  onEdit?: () => void;
};

export function EventDetail({
  event,
  onBack,
  onAddToCalendar,
  onSetReminder,
  onShare,
  role,
  onEdit,
}: EventDetailProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to all events"
        onPress={onBack}
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedText type="smallBold" style={styles.backLabel}>
          ‹ All events
        </ThemedText>
      </Pressable>

      <ThemedText type="smallBold" style={styles.eyebrow}>
        {event.category} / Event details
      </ThemedText>
      <ThemedText type="subtitle" style={styles.title}>
        {event.title}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.host}>
        Hosted by {event.host}
      </ThemedText>

      {role === 'attendee' ? (
        <ThemedText
          accessibilityLabel={`${event.viewerCount ?? 0} viewers`}
          type="small"
          themeColor="textSecondary"
          style={styles.viewerCount}>
          👁 {event.viewerCount ?? 0} viewers
        </ThemedText>
      ) : null}

      {event.mediaUrl ? (
        <Image
          accessibilityLabel={`${event.title} event image`}
          contentFit="cover"
          source={{ uri: event.mediaUrl }}
          style={styles.media}
        />
      ) : null}
      {event.emoji ? (
        <ThemedText accessibilityLabel={`Event emoji: ${event.emoji}`} style={styles.emoji}>
          {event.emoji}
        </ThemedText>
      ) : null}

      <View style={styles.tags}>
        {event.tags.map((tag) => (
          <ThemedView key={tag} type="backgroundElement" style={styles.tag}>
            <ThemedText type="small" themeColor="textSecondary">
              {tag}
            </ThemedText>
          </ThemedView>
        ))}
      </View>

      <ThemedView
        type="background"
        style={[styles.logistics, { borderColor: theme.backgroundSelected }]}>
        <View style={styles.logisticRow}>
          <ThemedText type="small" themeColor="textSecondary">
            Date
          </ThemedText>
          <ThemedText type="smallBold" style={styles.logisticValue}>
            {event.date}
          </ThemedText>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
        <View style={styles.logisticRow}>
          <ThemedText type="small" themeColor="textSecondary">
            Time
          </ThemedText>
          <ThemedText type="smallBold" style={styles.logisticValue}>
            {event.time}
          </ThemedText>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
        <View style={styles.logisticRow}>
          <ThemedText type="small" themeColor="textSecondary">
            Location
          </ThemedText>
          <ThemedText type="smallBold">{event.location}</ThemedText>
        </View>
      </ThemedView>

      <ThemedText type="default" style={styles.sectionTitle}>
        What to expect
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {event.description}
      </ThemedText>

      {role === 'attendee' ? (
        <>
          <View style={styles.secondaryActions}>
            <ActionButton label="Set reminder" onPress={onSetReminder} />
            <ActionButton label="Share event" onPress={onShare} />
          </View>
          <ActionButton label="Add to calendar" onPress={onAddToCalendar} primary />
        </>
      ) : (
        <View style={styles.secondaryActions}>
          {onEdit ? <ActionButton label="Edit event" onPress={onEdit} primary /> : null}
        </View>
      )}
      <ThemedText type="small" themeColor="textSecondary" style={styles.prototypeNote}>
        {role === 'organizer'
          ? 'Organizer preview. Event changes remain in this temporary session.'
          : 'Prototype only. Calendar downloads are simulated.'}
      </ThemedText>
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  primary = false,
}: {
  label: string;
  onPress: () => void;
  primary?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        {
          backgroundColor: primary ? '#45417C' : theme.background,
          borderColor: primary ? '#45417C' : theme.backgroundSelected,
          opacity: pressed ? 0.75 : 1,
        },
      ]}>
      <ThemedText
        type="smallBold"
        style={[styles.actionLabel, primary && styles.primaryActionLabel]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  backLabel: {
    color: '#5452A6',
    marginBottom: Spacing.four,
  },
  eyebrow: {
    color: '#5452A6',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    marginTop: Spacing.one,
  },
  host: {
    marginTop: Spacing.one,
  },
  viewerCount: {
    marginTop: Spacing.two,
  },
  media: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: Spacing.three,
  },
  emoji: {
    fontSize: 32,
    marginTop: Spacing.two,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginTop: Spacing.three,
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  logistics: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    marginTop: Spacing.three,
  },
  logisticRow: {
    paddingVertical: Spacing.three,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  logisticValue: {
    flexShrink: 1,
    textAlign: 'right',
  },
  divider: {
    height: 1,
  },
  sectionTitle: {
    fontWeight: 700,
    marginTop: Spacing.four,
    marginBottom: Spacing.one,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.four,
  },
  actionButton: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  actionLabel: {
    color: '#45417C',
    textAlign: 'center',
  },
  primaryActionLabel: {
    color: '#ffffff',
  },
  prototypeNote: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
});
