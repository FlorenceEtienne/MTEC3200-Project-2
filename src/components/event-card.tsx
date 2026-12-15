import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type EventCardData = {
  id: string;
  category: string;
  title: string;
  host: string;
  dateTime: string;
  location: string;
  description: string;
  tags: string[];
};

type EventCardProps = {
  event: EventCardData;
  onPress: () => void;
};

export function EventCard({ event, onPress }: EventCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${event.title}, ${event.dateTime}, ${event.location}`}
      style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView
        type="background"
        style={[styles.card, { borderColor: theme.backgroundSelected }]}>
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
            <ThemedView key={tag} type="backgroundElement" style={styles.tag}>
              <ThemedText type="small" themeColor="textSecondary">
                {tag}
              </ThemedText>
            </ThemedView>
          ))}
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.75,
  },
  card: {
    borderWidth: 1,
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
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});
