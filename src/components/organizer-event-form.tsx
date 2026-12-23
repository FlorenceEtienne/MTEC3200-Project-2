import { useState } from 'react';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { EVENTS, type PocketShareEvent } from '@/constants/events';
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { useTemporaryEvents } from '@/contexts/temporary-events';
import { TemporaryRolePage } from '@/components/temporary-role-page';
import { useTheme } from '@/hooks/use-theme';

export function OrganizerEventForm({
  mode,
  eventId,
}: {
  mode: 'create' | 'edit';
  eventId?: string;
}) {
  const { account } = useTemporaryAccount();
  const { events, addEvent, updateEvent } = useTemporaryEvents();
  const currentEventId = eventId ?? EVENTS[0]?.id;
  const event = mode === 'edit' ? events.find((item) => item.id === currentEventId) : undefined;
  const [title, setTitle] = useState(event?.title ?? '');
  const [category, setCategory] = useState(event?.category ?? 'Campus');
  const [date, setDate] = useState(event?.startsAt.slice(0, 10) ?? '');
  const [time, setTime] = useState(event?.time ?? '');
  const [location, setLocation] = useState(event?.location ?? '');
  const [description, setDescription] = useState(event?.description ?? '');
  const [tagsText, setTagsText] = useState(event?.tags.join(', ') ?? '');
  const [mediaUrl, setMediaUrl] = useState(event?.mediaUrl ?? '');
  const [mediaError, setMediaError] = useState('');
  const [emoji, setEmoji] = useState(event?.emoji ?? '');
  const [message, setMessage] = useState('');
  const isEditing = mode === 'edit';

  function submitEvent() {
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
      host: account?.organization ?? account?.name ?? 'Campus organizer',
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
