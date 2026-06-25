import { useEffect, useState } from "react";
import EventsList from "../components/EventsList";
import { getEvents } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        setError("Failed to fetch events.");
      } finally {
        setIsLoading(false);
      }
    }

    loadEvents();
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <h1>All Events</h1>

      <EventsList events={events} />
    </>
  );
}

export default EventsPage;