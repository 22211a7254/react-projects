import { Link } from "react-router-dom";

function EventsList({ events }) {
  return (
    <ul>
      {events.map((event) => (
        <li key={event.id}>
          <Link to={`/events/${event.id}`}>
            {event.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default EventsList;