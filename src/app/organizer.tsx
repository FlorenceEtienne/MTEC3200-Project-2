import { router } from 'expo-router';

import { RoleEventFeed } from '@/components/role-event-feed';

export default function OrganizerEventsScreen() {
  return (
    <RoleEventFeed
      role="organizer"
      onOptions={() => router.push('/organizer/options')}
    />
  );
}
