import { AttendeeCollectionPage } from '@/components/attendee-collection-page';

export default function SavedEventsScreen() {
  return (
    <AttendeeCollectionPage
      title="Saved events"
      emptyMessage="No saved events yet."
    />
  );
}
