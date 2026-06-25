import { useNavigate } from "react-router-dom";

function EventForm() {
  const navigate = useNavigate();

  function submitHandler(event) {
    event.preventDefault();

    navigate("/events");
  }

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Enter event title"
        required
      />

      <button type="submit">
        Save Event
      </button>
    </form>
  );
}

export default EventForm;