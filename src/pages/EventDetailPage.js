import { useParams, Link } from "react-router-dom";

function EventDetailPage() {
  const { eventId } = useParams();

  return (
    <>
      <h1>Event Details</h1>

      <p>Selected Event ID: {eventId}</p>

      <Link to="edit">Edit Event</Link>
    </>
  );
}

export default EventDetailPage;