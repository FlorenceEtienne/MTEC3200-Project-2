import { Pressable, StyleSheet, View } from 'react-native';

import type { EventCardData } from '@/components/event-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type EventDetailProps = {
  event: EventCardData;
  onBack: () => void;
};

export function EventDetail({ event, onBack }: EventDetailProps) {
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
            Date & time
          </ThemedText>
          <ThemedText type="smallBold">{event.dateTime}</ThemedText>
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
    </View>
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
  divider: {
    height: 1,
  },
  sectionTitle: {
    fontWeight: 700,
    marginTop: Spacing.four,
    marginBottom: Spacing.one,
  },
});
