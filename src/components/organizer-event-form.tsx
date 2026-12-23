import { useEffect, useState } from 'react'; // Loads the create-form defaults after Supabase returns.
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import type { PocketShareEvent } from '@/constants/events'; // Uses the shared event type without relying on hard-coded feed samples.
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';
import { TemporaryRolePage } from '@/components/temporary-role-page';
import { useTheme } from '@/hooks/use-theme';
import { mapTaskToEvent } from '../../lib/task-events'; // Maps Supabase rows to the existing event form shape.
import { supabase } from '../../lib/supabase'; // Uses the configured Supabase client for the create-form prefill.

export function OrganizerEventForm({
  mode,
  eventId,
}: {
  mode: 'create' | 'edit';
  eventId?: string;
}) {
  const { account } = useTemporaryAccount();
  const { events, addEvent, updateEvent } = useTemporaryEvents();
  const currentEventId = eventId; // Edits only the selected Supabase-backed event.
  const event = mode === 'edit' ? events.find((item) => item.id === currentEventId) : undefined;
  const [title, setTitle] = useState(event?.title ?? '');
  const [host, setHost] = useState(event?.host ?? account?.organization ?? account?.name ?? 'Campus organizer'); // Keeps the selected task host when creating an event.
  const [category, setCategory] = useState(event?.category ?? 'Campus');
  const [date, setDate] = useState(event?.startsAt.slice(0, 10) ?? '');
  const [time, setTime] = useState(event?.time ?? '');
  const [location, setLocation] = useState(event?.location ?? '');
  const [description, setDescription] = useState(event?.description ?? '');
  const [tagsText, setTagsText] = useState(event?.tags.join(', ') ?? '');
  const [mediaUrl, setMediaUrl] = useState(event?.mediaUrl ?? '');
  const [mediaError, setMediaError] = useState('');
  const [emoji, setEmoji] = useState(event?.emoji ?? '');
  const [message, setMessage] = useState(mode === 'create' ? 'Loading the first upcoming event...' : ''); // Shows prefill progress in the existing message area.
  const [isPrefillingTask, setIsPrefillingTask] = useState(mode === 'create'); // Prevents publishing before the create form has loaded its source task.
  const isEditing = mode === 'edit';

  useEffect(() => { // Prefills create mode from the first upcoming Supabase task without changing the form layout.
    if (mode !== 'create') return; // Leaves edit mode bound to its selected event without starting a task lookup.
    let isMounted = true; // Prevents state updates after the form unmounts.
    async function prefillFromFirstUpcomingTask() { // Loads task rows and selects the earliest future event.
      try { // Handles missing configuration, query errors, and invalid task data.
        if (!supabase) throw new Error('Supabase runtime configuration is unavailable; check the Expo app configuration.'); // Reports missing client settings in the existing message area.
        const { data, error: queryError } = await supabase.from('tasks').select('id,title,host,category,event_date,start_time,end_time,location,description,tags,media_url,emoji').order('event_date', { ascending: true }).order('start_time', { ascending: true }); // Fetches the columns used by the task-to-event mapper.
        if (queryError) throw new Error(queryError.message); // Surfaces table, permission, and network errors.
        const now = Date.now(); // Captures one time boundary for selecting the next upcoming task.
        const sourceTask = (data ?? []).map(mapTaskToEvent).find((task) => new Date(task.startsAt).getTime() > now); // Chooses the earliest task that has not started yet.
        if (!sourceTask) throw new Error('No upcoming tasks were found in Supabase.'); // Explains why no task values could be loaded.
        if (!isMounted) return; // Skips field updates when the form has already unmounted.
        setTitle(sourceTask.title); // Prefills the event name from the selected task.
        setHost(sourceTask.host); // Carries over the task host for the published preview.
        setCategory(sourceTask.category); // Prefills the event type from the selected task.
        setDate(sourceTask.startsAt.slice(0, 10)); // Prefills the task date in the form's YYYY-MM-DD format.
        setTime(sourceTask.time); // Prefills the task's start and end times.
        setLocation(sourceTask.location); // Prefills the event location.
        setDescription(sourceTask.description); // Prefills the event description.
        setTagsText(sourceTask.tags.join(', ')); // Converts the mapped tags back to the form's comma-separated format.
        setMediaUrl(sourceTask.mediaUrl ?? ''); // Prefills the optional image or GIF URL.
        setEmoji(sourceTask.emoji ?? ''); // Prefills the optional event emoji.
        setMessage(''); // Clears the loading message after successful prefill.
      } catch (loadError) { // Makes task loading failures visible without falling back to sample data.
        if (isMounted) setMessage(loadError instanceof Error ? loadError.message : 'The upcoming task could not be loaded.'); // Shows the failure in the existing message area.
      } finally { // Ends the prefill state after the request settles.
        if (isMounted) setIsPrefillingTask(false); // Allows the form to be submitted after loading succeeds or fails.
      } // Ends task request handling.
    } // Ends the create-form prefill function.
    void prefillFromFirstUpcomingTask(); // Starts the Supabase lookup without blocking the screen render.
    return () => { isMounted = false; }; // Cancels state updates when navigating away.
  }, [mode]); // Runs once when create mode mounts and skips edit mode.

  function submitEvent() {
    if (isPrefillingTask) { // Prevents a publish action from racing the initial task lookup.
      setMessage('Loading event details from Supabase. Please wait.'); // Explains why submission is temporarily unavailable.
      return; // Waits for the create-form prefill to finish.
    } // Ends the prefill submission guard.
    if (isEditing && !event) {
      setMessage('This event is no longer available to edit.');
      return;
    }
    if (!title.trim()) {
      setMessage('Enter an event name.');
      return;
    }
    if (!category.trim()) {
      setMessage('Enter an event type.');
      return;
    }
    if (!isValidDate(date)) {
      setMessage('Enter a valid date in YYYY-MM-DD format.');
      return;
    }
    const eventTimes = getEventTimes(date, time);
    if (!eventTimes) {
      setMessage('Enter a time such as 4:00 PM - 5:30 PM.');
      return;
    }
    if (!location.trim()) {
      setMessage('Enter an event location.');
      return;
    }
    if (mediaUrl.trim() && !isWebUrl(mediaUrl.trim())) {
      setMessage('Enter a valid image or GIF URL beginning with http:// or https://.');
      return;
    }

    const id =
      event?.id ??
      `${title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${Date.now()}`;
    const nextEvent: PocketShareEvent = {
      id,
      category: category.trim(),
      title: title.trim(),
      host: host.trim() || account?.organization || account?.name || 'Campus organizer', // Preserves the Supabase task host or uses the organizer account as a fallback.
      date,
      time: time.trim(),
      dateTime: `${date} · ${time.trim()}`,
      location: location.trim(),
      description: description.trim(),
      tags: tagsText
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      ...(mediaUrl.trim() ? { mediaUrl: mediaUrl.trim() } : {}),
      ...(emoji.trim() ? { emoji: emoji.trim() } : {}),
      viewerCount: event?.viewerCount ?? 0,
      shareUrl: event?.shareUrl ?? `https://events.example/${id}`,
      startsAt: eventTimes.startsAt,
      endsAt: eventTimes.endsAt,
      reminderDayBefore: event?.reminderDayBefore ?? 'A day before the event',
      reminderMorningOf: event?.reminderMorningOf ?? 'The morning of the event',
    };

    if (isEditing) {
      updateEvent(nextEvent);
    } else {
      addEvent(nextEvent);
    }
    router.replace({
      pathname: '/event/[eventId]',
      params: { eventId: nextEvent.id, viewAs: isEditing ? 'organizer' : 'attendee' },
    });
  }

  return (
    <TemporaryRolePage role="organizer">
      <EventFlowPage>
        <BackLink label="‹ Organizer options" onPress={() => router.replace('/organizer/options')} />
        <Eyebrow>Organizer / event management</Eyebrow>
        <PageTitle>{isEditing ? 'Edit event' : 'Create an event'}</PageTitle>
        <ThemedText type="small" themeColor="textSecondary">
          {isEditing
            ? 'Update the details and media for this event.'
            : 'Create an event for the campus community.'}
        </ThemedText>

        {isEditing && !event ? (
          <ThemedText type="small" themeColor="textSecondary" style={styles.message}>
            This event could not be found in the temporary event list.
          </ThemedText>
        ) : (
          <>
            <View style={styles.fields}>
              <OrganizerEventField
                label="Event name"
                value={title}
                onChangeText={setTitle}
                placeholder="Enter event name"
              />
              <OrganizerEventField
                label="Event type"
                value={category}
                onChangeText={setCategory}
                placeholder="Career, workshop, community..."
              />
              <OrganizerEventField
                label="Date"
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
              />
              <OrganizerEventField
                label="Time"
                value={time}
                onChangeText={setTime}
                placeholder="4:00 PM - 5:30 PM"
              />
              <OrganizerEventField
                label="Location"
                value={location}
                onChangeText={setLocation}
                placeholder="Enter a room or venue"
              />
              <OrganizerEventField
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Tell attendees what to expect"
                multiline
              />
              <OrganizerEventField
                label="Tags (comma-separated)"
                value={tagsText}
                onChangeText={setTagsText}
                placeholder="Networking, Free snacks, Open to all"
              />
              <OrganizerEventField
                label="Image or GIF URL"
                value={mediaUrl}
                onChangeText={(value) => {
                  setMediaUrl(value);
                  setMediaError('');
                }}
                placeholder="https://example.com/event.gif"
                autoCapitalize="none"
              />
              <OrganizerEventField
                label="Emoji"
                value={emoji}
                onChangeText={setEmoji}
                placeholder="Add an emoji"
              />
            </View>

            {mediaUrl.trim() && isWebUrl(mediaUrl.trim()) ? (
              <Image
                accessibilityLabel="Event image or GIF preview"
                contentFit="cover"
                onError={() => setMediaError('Could not load the image or GIF preview.')}
                onLoad={() => setMediaError('')}
                source={{ uri: mediaUrl.trim() }}
                style={styles.mediaPreview}
              />
            ) : null}
            {mediaError ? (
              <ThemedText type="small" themeColor="textSecondary" style={styles.message}>
                {mediaError}
              </ThemedText>
            ) : null}
            {emoji.trim() ? (
              <ThemedText accessibilityLabel={`Event emoji preview: ${emoji}`} style={styles.emojiPreview}>
                {emoji}
              </ThemedText>
            ) : null}
            {tagsText.trim() ? (
              <ThemedText type="small" themeColor="textSecondary" style={styles.tagsPreview}>
                Tags: {tagsText}
              </ThemedText>
            ) : null}

            <View style={styles.action}>
              {message ? (
                <ThemedText
                  accessibilityLiveRegion="polite"
                  type="small"
                  themeColor="textSecondary"
                  style={styles.message}>
                  {message}
                </ThemedText>
              ) : null}
              <FlowButton
                label={isEditing ? 'Save changes' : 'Publish event'}
                variant="primary"
                onPress={submitEvent}
              />
              <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
                Prototype only. Changes stay in memory and are not published to a live service.
              </ThemedText>
            </View>
          </>
        )}
      </EventFlowPage>
    </TemporaryRolePage>
  );
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function getEventTimes(dateValue: string, timeValue: string) {
  const match = timeValue.trim().match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?\s*(?:[-–]\s*(\d{1,2}):(\d{2})\s*(AM|PM))?$/i,
  );
  if (!match) return null;

  function toMinutes(hourText: string, minuteText: string, periodText?: string) {
    let hour = Number(hourText);
    const minute = Number(minuteText);
    if (hour < 1 || hour > 12 || minute > 59) return null;
    if (periodText?.toUpperCase() === 'AM') hour = hour === 12 ? 0 : hour;
    if (periodText?.toUpperCase() === 'PM') hour = hour === 12 ? 12 : hour + 12;
    return hour * 60 + minute;
  }

  const startMinutes = toMinutes(match[1], match[2], match[3] ?? match[6]);
  const endMinutes = match[4]
    ? toMinutes(match[4], match[5], match[6] ?? match[3])
    : null;
  if (startMinutes === null || (match[4] && endMinutes === null)) return null;

  const start = new Date(`${dateValue}T00:00:00`);
  start.setMinutes(startMinutes);
  const end = new Date(start);
  if (endMinutes === null) {
    end.setHours(end.getHours() + 1);
  } else {
    end.setHours(Math.floor(endMinutes / 60), endMinutes % 60, 0, 0);
    if (end.getTime() <= start.getTime()) end.setDate(end.getDate() + 1);
  }
  return { startsAt: start.toISOString(), endsAt: end.toISOString() };
}

function isWebUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function OrganizerEventField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  autoCapitalize = 'sentences',
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  autoCapitalize?: 'none' | 'sentences';
}) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <ThemedText type="smallBold" style={styles.label}>
        {label}
      </ThemedText>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        value={value}
        style={[
          styles.input,
          multiline && styles.multiline,
          {
            backgroundColor: theme.background,
            borderColor: theme.backgroundSelected,
            color: theme.text,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  field: {
    gap: Spacing.one,
  },
  label: {
    fontSize: 12,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    fontSize: 14,
  },
  multiline: {
    minHeight: 88,
    paddingTop: Spacing.two,
    textAlignVertical: 'top',
  },
  mediaPreview: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginTop: Spacing.three,
  },
  emojiPreview: {
    fontSize: 32,
    marginTop: Spacing.two,
  },
  tagsPreview: {
    marginTop: Spacing.two,
  },
  action: {
    marginTop: Spacing.four,
  },
  message: {
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
  note: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
});
