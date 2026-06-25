import { useParams } from "react-router-dom";
import EventForm from "../components/EventForm";

function EditEventPage() {
  const { eventId } = useParams();

  return (
    <>
      <h1>Edit Event {eventId}</h1>

      <EventForm />
    </>
  );
}

export default EditEventPage;