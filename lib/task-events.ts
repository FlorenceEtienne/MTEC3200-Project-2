import type { PocketShareEvent } from '@/constants/events'; // Reuses the event shape consumed by feed and detail screens.
function isRecord(value: unknown): value is Record<string, unknown> { // Narrows untrusted Supabase rows before reading their columns.
  return typeof value === 'object' && value !== null && !Array.isArray(value); // Accepts only non-null row objects.
} // Ends the Supabase row guard.
function requiredText(row: Record<string, unknown>, column: string): string { // Reads and validates a required text column.
  const value = row[column]; // Gets the requested column without trusting the API response shape.
  if (typeof value !== 'string') throw new Error(`The tasks table has an invalid ${column} value.`); // Reports missing or wrongly typed data.
  return value; // Returns the validated text value.
} // Ends required text validation.
function optionalText(row: Record<string, unknown>, column: string): string | undefined { // Reads an optional text column.
  const value = row[column]; // Gets the requested optional column.
  if (value === null || value === undefined || value === '') return undefined; // Represents empty optional values as absent.
  if (typeof value !== 'string') throw new Error(`The tasks table has an invalid ${column} value.`); // Reports wrongly typed optional data.
  return value; // Returns the validated text value.
} // Ends optional text validation.
function formatDate(value: string): string { // Converts a database date to a readable event date.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('The tasks table has an invalid event_date value.'); // Requires the date format returned by PostgreSQL.
  const [year, month, day] = value.split('-').map(Number); // Extracts the date parts without a timezone conversion.
  const date = new Date(year, month - 1, day); // Builds a local date for display.
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) throw new Error('The tasks table has an invalid event_date value.'); // Rejects impossible calendar dates.
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); // Uses the device locale for the display date.
} // Ends event date formatting.
function formatTime(value: string): string { // Converts a PostgreSQL time value to a readable 12-hour time.
  const [hourText, minuteText] = value.split(':'); // Reads the hour and minute portions of the database time.
  const hour = Number(hourText); // Converts the hour for validation and formatting.
  const minute = Number(minuteText); // Converts the minute for validation and formatting.
  if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) throw new Error('The tasks table has an invalid event time value.'); // Rejects malformed time values.
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`; // Formats the validated time for event cards.
} // Ends event time formatting.
export function mapTaskToEvent(value: unknown): PocketShareEvent { // Maps one validated tasks-table row into the existing event model.
  if (!isRecord(value)) throw new Error('The tasks table returned an invalid row.'); // Rejects non-object query results.
  const id = requiredText(value, 'id'); // Reads the row identifier used by event routes.
  const title = requiredText(value, 'title'); // Reads the event title shown on cards.
  const host = requiredText(value, 'host'); // Reads the event organizer or host.
  const category = requiredText(value, 'category'); // Reads the event category.
  const rawDate = requiredText(value, 'event_date'); // Reads the event date in PostgreSQL date format.
  const rawStartTime = requiredText(value, 'start_time'); // Reads the event start time in PostgreSQL time format.
  const rawEndTime = requiredText(value, 'end_time'); // Reads the event end time in PostgreSQL time format.
  const location = requiredText(value, 'location'); // Reads the event location.
  const description = requiredText(value, 'description'); // Reads the event description.
  const tagsText = requiredText(value, 'tags'); // Reads the comma-separated tags stored in the text column.
  const startTime = formatTime(rawStartTime); // Formats the start time for display.
  const endTime = formatTime(rawEndTime); // Formats the end time for display.
  const mediaUrl = optionalText(value, 'media_url'); // Reads the optional image or GIF URL.
  const emoji = optionalText(value, 'emoji'); // Reads the optional event emoji.
  return { // Returns an event object used by the existing feed and detail UI.
    id, // Preserves the Supabase UUID for event navigation.
    title, // Preserves the database event title.
    host, // Preserves the database event host.
    category, // Preserves the database event category.
    date: formatDate(rawDate), // Formats the event date for the detail view.
    time: `${startTime}–${endTime}`, // Combines the database times for the detail view.
    dateTime: `${formatDate(rawDate)} · ${startTime}`, // Creates the compact feed-card date and time.
    location, // Preserves the database event location.
    description, // Preserves the database event description.
    tags: tagsText.split(',').map((tag) => tag.trim()).filter(Boolean), // Converts comma-separated text into the card tag array.
    ...(mediaUrl ? { mediaUrl } : {}), // Includes media only when the database has a URL.
    ...(emoji ? { emoji } : {}), // Includes an emoji only when the database has one.
    viewerCount: 0, // Defaults the display-only viewer count because tasks has no viewer_count column.
    shareUrl: `https://events.example/${id}`, // Supplies the prototype share URL because tasks has no share_link column.
    startsAt: `${rawDate}T${rawStartTime}`, // Provides the calendar flow with the database start date and time.
    endsAt: `${rawDate}T${rawEndTime}`, // Provides the calendar flow with the database end date and time.
    reminderDayBefore: 'One day before the event', // Supplies the existing reminder screen with its day-before label.
    reminderMorningOf: 'The morning of the event', // Supplies the existing reminder screen with its morning-of label.
  }; // Ends the mapped event object.
} // Ends task-row mapping.
