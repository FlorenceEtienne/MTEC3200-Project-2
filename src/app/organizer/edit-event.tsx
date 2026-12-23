import { useLocalSearchParams } from 'expo-router';

import { OrganizerEventForm } from '@/components/organizer-event-form';

export default function EditEventScreen() {
  const { eventId } = useLocalSearchParams<{ eventId?: string }>();
  return <OrganizerEventForm key={eventId} mode="edit" eventId={eventId} />;
}
