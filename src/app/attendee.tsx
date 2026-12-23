import { router } from 'expo-router';

import { RoleEventFeed } from '@/components/role-event-feed';

export default function AttendeeEventsScreen() {
  return (
    <RoleEventFeed
      role="attendee"
      onOptions={() => router.push('/attendee/options')}
    />
  );
}
