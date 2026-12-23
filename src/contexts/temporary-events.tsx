import { createContext, useContext, useState, type ReactNode } from 'react';

import { EVENTS, type PocketShareEvent } from '@/constants/events';

type TemporaryEventsContextValue = {
  events: PocketShareEvent[];
  addEvent: (event: PocketShareEvent) => void;
  updateEvent: (event: PocketShareEvent) => void;
};

const TemporaryEventsContext = createContext<TemporaryEventsContextValue | null>(null);

export function TemporaryEventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState(EVENTS);

  return (
    <TemporaryEventsContext.Provider
      value={{
        events,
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
