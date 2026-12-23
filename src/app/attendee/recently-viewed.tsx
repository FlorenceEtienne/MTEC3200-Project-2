import { AttendeeCollectionPage } from '@/components/attendee-collection-page';

export default function RecentlyViewedEventsScreen() {
  return (
    <AttendeeCollectionPage
      title="Recently viewed events"
      emptyMessage="No recently viewed events yet."
    />
  );
}
