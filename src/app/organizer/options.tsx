import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { TemporaryRolePage } from '@/components/temporary-role-page';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';

export default function OrganizerOptionsScreen() {
  const { endTemporarySession } = useTemporaryAccount();
  const { events } = useTemporaryEvents();
  const eventToEdit = events[0];
  return (
    <TemporaryRolePage role="organizer">
      <EventFlowPage>
        <BackLink label="‹ Events" onPress={() => router.replace('/organizer')} />
        <Eyebrow>Organizer / options</Eyebrow>
        <PageTitle>Organizer options</PageTitle>
        <View style={styles.options}>
          <FlowButton
            label="Create an event"
            onPress={() => router.push('/organizer/create-event')}
          />
          <FlowButton
            label={eventToEdit ? `Edit ${eventToEdit.title}` : 'Edit an event'}
            onPress={() =>
              eventToEdit
                ? router.push({
                    pathname: '/organizer/edit-event',
                    params: { eventId: eventToEdit.id },
                  })
                : undefined
            }
          />
          <FlowButton
            label="Log out"
            variant="soft"
            onPress={() => {
              endTemporarySession();
              router.replace('/sign-in');
            }}
          />
        </View>
        <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
          This temporary organizer session ends when you log out or close the app.
        </ThemedText>
      </EventFlowPage>
    </TemporaryRolePage>
  );
}

const styles = StyleSheet.create({
  options: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  note: {
    textAlign: 'center',
    marginTop: Spacing.three,
  },
});
