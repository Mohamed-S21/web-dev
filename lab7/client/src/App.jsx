import { useEffect, useState } from "react";
import EventForm from "./components/EventForm.jsx";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/events");
        if (!res.ok) {
          throw new Error(`Server answered ${res.status}.`);
        }
        setEvents(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function handleCreated(newEvent) {
    setEvents((prev) => [...prev, newEvent]);
  }

  async function handleDelete(id) {
    setError("");
    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error.message);
      }
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleGoing(event) {
    setError("");
    try {
      const res = await fetch(`/api/events/${event.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ going: !event.going })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error.message);
      }
      setEvents((prev) => prev.map((e) => (e.id === data.id ? data : e)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Campus Events</h1>

      <EventForm onCreated={handleCreated} />

      {loading && <p>Loading events…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && events.length === 0 && <p>No events yet.</p>}

      <ul className="events">
        {events.map((event) => (
          <li key={event.id}>
            <span>
              <strong>{event.title}</strong>
              <br />
              <small>{event.date} · {event.place}</small>
            </span>
            <span>
              <button onClick={() => handleToggleGoing(event)}>
                {event.going ? "✓ Going" : "Going?"}
              </button>{" "}
              <button onClick={() => handleDelete(event.id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
