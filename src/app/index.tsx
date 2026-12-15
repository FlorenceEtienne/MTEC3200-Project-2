import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EventDetail } from '@/components/event-detail';
import { EventCard, type EventCardData } from '@/components/event-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const EVENTS: EventCardData[] = [
  {
    id: 'career-connections-mixer',
    category: 'Career',
    title: 'Career Connections Mixer',
    host: 'Career Center',
    dateTime: 'Thu, Oct 15 · 4:00 PM',
    location: 'Student Center',
    description:
      'Meet alumni and local employers in quick, informal conversations. Drop in anytime; no registration or prior experience required.',
    tags: ['Networking', 'Free snacks'],
  },
  {
    id: 'printmaking-open-studio',
    category: 'Workshop',
    title: 'Printmaking Open Studio',
    host: 'Arts Department',
    dateTime: 'Fri, Oct 16 · 2:00 PM',
    location: 'Arts Lab',
    description:
      'Try a hands-on printmaking session in a welcoming studio. All experience levels are welcome.',
    tags: ['Hands-on', 'All levels'],
  },
  {
    id: 'campus-volunteer-fair',
    category: 'Community',
    title: 'Campus Volunteer Fair',
    host: 'Student Life',
    dateTime: 'Mon, Oct 19 · 12:00 PM',
    location: 'Main Atrium',
    description:
      'Meet local community groups and learn about ways to get involved. Stop by at any time during the fair.',
    tags: ['Meet local groups', 'Drop in'],
  },
];

export default function HomeScreen() {
  const theme = useTheme();
  const [selectedEvent, setSelectedEvent] = useState<EventCardData | null>(null);

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <ThemedText type="smallBold" style={styles.appName}>
            Campus Events
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Event directory
          </ThemedText>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <ThemedView style={styles.content}>
            {selectedEvent ? (
              <EventDetail event={selectedEvent} onBack={() => setSelectedEvent(null)} />
            ) : (
              <>
                <View style={styles.headingBlock}>
                  <ThemedText type="smallBold" themeColor="textSecondary" style={styles.eyebrow}>
                    Discover
                  </ThemedText>
                  <ThemedText type="subtitle" style={styles.title}>
                    Upcoming events
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
                    See what&apos;s happening and what&apos;s worth your time.
                  </ThemedText>
                </View>

                <View style={styles.eventList}>
                  {EVENTS.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      onPress={() => setSelectedEvent(event)}
                    />
                  ))}
                </View>

                <ThemedText
                  type="small"
                  themeColor="textSecondary"
                  style={[styles.footer, { borderTopColor: theme.backgroundSelected }]}>
                  Select an event to see its details.
                </ThemedText>
              </>
            )}
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  topBar: {
    minHeight: 58,
    paddingHorizontal: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appName: {
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Platform.OS === 'web' ? 104 : BottomTabInset + Spacing.three,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
  },
  headingBlock: {
    paddingTop: Platform.OS === 'web' ? Spacing.three : Spacing.two,
    paddingBottom: Spacing.three,
  },
  eyebrow: {
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#5452A6',
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    marginTop: Spacing.one,
  },
  subtitle: {
    marginTop: Spacing.one,
  },
  eventList: {
    gap: Spacing.three,
  },
  footer: {
    marginTop: 'auto',
    borderTopWidth: 1,
    paddingVertical: Spacing.four,
    textAlign: 'center',
  },
});
