import { useEffect, useState } from "react";
import { api } from "./api.js";
import AuthForm from "./components/AuthForm.jsx";
import EventForm from "./components/EventForm.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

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

  useEffect(() => {                  // already logged in? ask the server
    api("/api/auth/me")
      .then((me) => setUser(me))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  function handleCreated(newEvent) {
    setEvents((prev) => [...prev, newEvent]);
  }

  // the server says we are not logged in (session gone): forget the user
  function handleUnauthorized() {
    setUser(null);
  }

  async function handleDelete(id) {
    setError("");
    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        if (res.status === 401) {
          setUser(null);
        }
        throw new Error(data.error.message);
      }
      setEvents((prev) => prev.filter((event) => event.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleLogout() {
    try {
      await api("/api/auth/logout", { method: "POST" });
      setUser(null);
    } catch (err) {
      setError(err.message);
    }
  }

  // an owner can delete their own events, an admin can delete all of them
  function canDelete(event) {
    return user !== null && (user.role === "admin" || event.ownerId === user.id);
  }

  return (
    <main>
      <h1>Campus Events</h1>

      {user && (
        <header>
          <span>{user.email} ({user.role})</span>
          <button onClick={handleLogout}>Log out</button>
        </header>
      )}
      {!checking && (user
        ? <EventForm onCreated={handleCreated} onUnauthorized={handleUnauthorized} />
        : <AuthForm onLogin={setUser} />)}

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
            {canDelete(event) && (
              <button onClick={() => handleDelete(event.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>

      {user?.role === "admin" && <AdminPanel />}
    </main>
  );
}

export default App;
