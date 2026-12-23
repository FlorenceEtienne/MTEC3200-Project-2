import type { EventCardData } from '@/components/event-card';

export type PocketShareEvent = EventCardData & {
  date: string;
  time: string;
  shareUrl: string;
  startsAt: string;
  endsAt: string;
  reminderDayBefore: string;
  reminderMorningOf: string;
};

export const EVENTS: PocketShareEvent[] = [
  {
    id: 'career-connections-mixer',
    category: 'Career',
    title: 'Career Connections Mixer',
    host: 'Career Center',
    date: 'Thursday, October 15',
    time: '4:00–5:30 PM',
    dateTime: 'Thu, Oct 15 · 4:00 PM',
    location: 'Student Center, Room 204',
    description:
      'Meet alumni and local employers in quick, informal conversations. Drop in anytime; no registration or prior experience required.',
    tags: ['Networking', 'Free snacks', 'Open to all'],
    viewerCount: 42,
    shareUrl: 'https://events.example/ccm',
    startsAt: '2026-10-15T16:00:00',
    endsAt: '2026-10-15T17:30:00',
    reminderDayBefore: 'Wed, Oct 14 at 9:00 AM',
    reminderMorningOf: 'Thu, Oct 15 at 9:00 AM',
  },
  {
    id: 'printmaking-open-studio',
    category: 'Workshop',
    title: 'Printmaking Open Studio',
    host: 'Arts Department',
    date: 'Friday, October 16',
    time: '2:00–4:00 PM',
    dateTime: 'Fri, Oct 16 · 2:00 PM',
    location: 'Arts Lab',
    description:
      'Try a hands-on printmaking session in a welcoming studio. All experience levels are welcome.',
    tags: ['Hands-on', 'All levels'],
    viewerCount: 18,
    shareUrl: 'https://events.example/printmaking',
    startsAt: '2026-10-16T14:00:00',
    endsAt: '2026-10-16T16:00:00',
    reminderDayBefore: 'Thu, Oct 15 at 9:00 AM',
    reminderMorningOf: 'Fri, Oct 16 at 9:00 AM',
  },
  {
    id: 'campus-volunteer-fair',
    category: 'Community',
    title: 'Campus Volunteer Fair',
    host: 'Student Life',
    date: 'Monday, October 19',
    time: '12:00–2:00 PM',
    dateTime: 'Mon, Oct 19 · 12:00 PM',
    location: 'Main Atrium',
    description:
      'Meet local community groups and learn about ways to get involved. Stop by at any time during the fair.',
    tags: ['Meet local groups', 'Drop in'],
    viewerCount: 31,
    shareUrl: 'https://events.example/volunteer-fair',
    startsAt: '2026-10-19T12:00:00',
    endsAt: '2026-10-19T14:00:00',
    reminderDayBefore: 'Sun, Oct 18 at 9:00 AM',
    reminderMorningOf: 'Mon, Oct 19 at 9:00 AM',
  },
];

export function getEvent(eventId: string): PocketShareEvent | undefined {
  return EVENTS.find((event) => event.id === eventId);
}
