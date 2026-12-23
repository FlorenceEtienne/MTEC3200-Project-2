import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { TemporaryRolePage } from '@/components/temporary-role-page';

export function AttendeeCollectionPage({
  title,
  emptyMessage,
}: {
  title: 'Recently viewed events' | 'Saved events';
  emptyMessage: string;
}) {
  return (
    <TemporaryRolePage role="attendee">
      <EventFlowPage>
        <BackLink label="‹ Attendee options" onPress={() => router.replace('/attendee/options')} />
        <Eyebrow>Attendee / events</Eyebrow>
        <PageTitle>{title}</PageTitle>
        <View style={styles.emptyCard}>
          <ThemedText type="smallBold">{emptyMessage}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={styles.emptyDescription}>
            Browse the event feed to find something to attend.
          </ThemedText>
          <FlowButton
            label="Browse events →"
            onPress={() => router.replace('/attendee')}
          />
        </View>
      </EventFlowPage>
    </TemporaryRolePage>
  );
}

const styles = StyleSheet.create({
  emptyCard: {
    borderWidth: 1,
    borderColor: '#D8D8E0',
    borderRadius: 12,
    padding: Spacing.three,
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  emptyDescription: {
    marginBottom: Spacing.one,
  },
});
