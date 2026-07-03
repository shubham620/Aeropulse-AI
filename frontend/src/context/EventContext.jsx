import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";

import eventsData from "../mock/events";
import simulatedEvents from "../services/eventSimulator";
import { useNotifications } from "./NotificationContext";
import { useSearch } from "./SearchContext";

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState(eventsData);

  const [selectedEvent, setSelectedEvent] = useState(
    eventsData[0]
  );

  const [focusedCountry, setFocusedCountry] =
    useState(null);

  const { addNotification } =
    useNotifications();

  const { searchText } =
    useSearch();

  const indexRef = useRef(0);

  /* ---------------------------------- */
  /* Live Event Simulator               */
  /* ---------------------------------- */

  useEffect(() => {
    const timer = setInterval(() => {
      if (
        indexRef.current >=
        simulatedEvents.length
      ) {
        clearInterval(timer);
        return;
      }

      const newEvent =
        simulatedEvents[indexRef.current];

      setEvents((prev) => [
        newEvent,
        ...prev,
      ]);

      addNotification(newEvent);

      setSelectedEvent(newEvent);

      setFocusedCountry(
        newEvent.country
      );

      indexRef.current++;
    }, 7000);

    return () => clearInterval(timer);
  }, [addNotification]);

  /* ---------------------------------- */
  /* Search Filter                      */
  /* ---------------------------------- */

  const filteredEvents =
    searchText.trim() === ""
      ? events
      : events.filter((event) => {
          const query =
            searchText.toLowerCase();

          return (
            event.country
              .toLowerCase()
              .includes(query) ||

            event.title
              .toLowerCase()
              .includes(query) ||

            event.risk
              .toLowerCase()
              .includes(query) ||

            event.description
              .toLowerCase()
              .includes(query)
          );
        });

  /* ---------------------------------- */
  /* Auto Select First Search Result    */
  /* ---------------------------------- */

  useEffect(() => {
    if (
      searchText &&
      filteredEvents.length > 0
    ) {
      setSelectedEvent(
        filteredEvents[0]
      );

      setFocusedCountry(
        filteredEvents[0].country
      );
    }
  }, [searchText]);

  /* ---------------------------------- */
  /* CRUD                              */
  /* ---------------------------------- */

  const addEvent = (event) => {
    setEvents((prev) => [
      event,
      ...prev,
    ]);
  };

  const removeEvent = (id) => {
    setEvents((prev) =>
      prev.filter(
        (e) => e.id !== id
      )
    );
  };

  const updateEvent = (
    id,
    updated
  ) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              ...updated,
            }
          : e
      )
    );
  };

  return (
    <EventContext.Provider
      value={{
        events,

        filteredEvents,

        addEvent,

        removeEvent,

        updateEvent,

        selectedEvent,

        setSelectedEvent,

        focusedCountry,

        setFocusedCountry,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () =>
  useContext(EventContext);