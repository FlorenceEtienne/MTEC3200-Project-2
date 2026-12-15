import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export type EventCardData = {
  id: string;
  category: string;
  title: string;
  dateTime: string;
  location: string;
  tags: string[];
};

type EventCardProps = {
  event: EventCardData;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <ThemedView
      type="background"
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`${event.title}, ${event.dateTime}, ${event.location}`}>
      <View style={styles.cardHeader}>
        <ThemedText type="smallBold" style={styles.category}>
          {event.category}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Details →
        </ThemedText>
      </View>

      <ThemedText type="default" style={styles.title}>
        {event.title}
      </ThemedText>

      <ThemedText type="small" themeColor="textSecondary" style={styles.meta}>
        {event.dateTime}
        {' · '}
        {event.location}
      </ThemedText>

      <View style={styles.tags}>
        {event.tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <ThemedText type="small" themeColor="textSecondary">
              {tag}
            </ThemedText>
          </View>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#D4D5DD',
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.one,
  },
  category: {
    color: '#5452A6',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontWeight: 700,
  },
  meta: {
    marginTop: 4,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginTop: Spacing.two,
  },
  tag: {
    backgroundColor: '#F0F0F3',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});
