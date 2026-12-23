import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'; // Adds the effect needed to load Supabase task rows.

import type { PocketShareEvent } from '@/constants/events'; // Keeps the existing event context value type.
import { mapTaskToEvent } from '../../lib/task-events'; // Converts task rows to the app's event-card data shape.
import { supabase } from '../../lib/supabase'; // Uses the configured Supabase client.

type TemporaryEventsContextValue = {
  events: PocketShareEvent[];
  isLoading: boolean; // Exposes the task-table loading state to the feed.
  error: string | null; // Exposes query and data-mapping errors to the feed.
  addEvent: (event: PocketShareEvent) => void;
  updateEvent: (event: PocketShareEvent) => void;
};

const TemporaryEventsContext = createContext<TemporaryEventsContextValue | null>(null);

export function TemporaryEventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<PocketShareEvent[]>([]); // Starts empty instead of displaying hard-coded event samples.
  const [isLoading, setIsLoading] = useState(true); // Tracks the initial Supabase request.
  const [error, setError] = useState<string | null>(null); // Stores a visible error instead of silently falling back to samples.

  useEffect(() => { // Loads task rows when the shared event provider mounts.
    let isMounted = true; // Prevents state updates after the provider unmounts.
    async function loadTasks() { // Requests and maps the Supabase tasks table.
      try { // Handles both PostgREST errors and invalid row data.
        if (!supabase) throw new Error('Supabase runtime configuration is unavailable; check the Expo app configuration.'); // Reports missing client settings inside the feed instead of crashing server rendering.
        const { data, error: queryError } = await supabase.from('tasks').select('id,title,host,category,event_date,start_time,end_time,location,description,tags,media_url,emoji').order('event_date', { ascending: true }).order('start_time', { ascending: true }); // Fetches the exact task columns used by the event feed.
        if (queryError) throw new Error(queryError.message); // Surfaces table, permission, and network errors.
        const loadedEvents = (data ?? []).map(mapTaskToEvent); // Converts each task row into the event model used by existing screens.
        if (!isMounted) return; // Skips updates when the provider has already unmounted.
        setEvents(loadedEvents); // Replaces the sample list with the Supabase results.
        setError(null); // Clears any previous load error after a successful response.
      } catch (loadError) { // Captures request and mapping failures for the feed's error state.
        if (!isMounted) return; // Skips error updates when the provider has already unmounted.
        setError(loadError instanceof Error ? loadError.message : 'The tasks table could not be loaded.'); // Preserves useful error details.
      } finally { // Always ends the visible loading state after the request settles.
        if (isMounted) setIsLoading(false); // Avoids state updates after unmount.
      } // Ends request handling.
    } // Ends the task loader.
    void loadTasks(); // Starts the asynchronous task request without blocking render.
    return () => { isMounted = false; }; // Cancels state updates when the provider unmounts.
  }, []); // Runs once for this app-level event provider.

  return (
    <TemporaryEventsContext.Provider
      value={{
        events,
        isLoading, // Makes the Supabase loading state available to consumers.
        error, // Makes the Supabase error available to consumers.
        addEvent: (event) => setEvents((currentEvents) => [event, ...currentEvents]),
        updateEvent: (event) =>
          setEvents((currentEvents) =>
            currentEvents.map((currentEvent) =>
              currentEvent.id === event.id ? event : currentEvent,
            ),
          ),
      }}>
      {children}
    </TemporaryEventsContext.Provider>
  );
}

export function useTemporaryEvents() {
  const context = useContext(TemporaryEventsContext);
  if (!context) {
    throw new Error('useTemporaryEvents must be used inside TemporaryEventsProvider.');
  }
  return context;
}
