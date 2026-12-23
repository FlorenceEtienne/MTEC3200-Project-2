import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { TemporaryRolePage } from '@/components/temporary-role-page';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount } from '@/contexts/temporary-account';

export default function AttendeeOptionsScreen() {
  const { endTemporarySession } = useTemporaryAccount();
  return (
    <TemporaryRolePage role="attendee">
      <EventFlowPage>
        <BackLink label="‹ Events" onPress={() => router.replace('/attendee')} />
        <Eyebrow>Attendee / options</Eyebrow>
        <PageTitle>Attendee options</PageTitle>
        <View style={styles.options}>
          <FlowButton
            label="Recently viewed events"
            onPress={() => router.push('/attendee/recently-viewed')}
          />
          <FlowButton
            label="Saved events"
            onPress={() => router.push('/attendee/saved-events')}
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
          This temporary attendee session ends when you log out or close the app.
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
