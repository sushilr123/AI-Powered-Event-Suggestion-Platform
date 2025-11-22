import React, { useState, useEffect } from "react";
import { eventsAPI } from "../services/api";
import EventCard from "../components/EventCard";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    type: "",
    city: "",
  });

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getAll(filters);
      setEvents(response.data.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch events");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginBottom: "1rem", color: "#333" }}>
          Discover Amazing Events
        </h1>
        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Find events that match your interests with our AI-powered
          recommendations
        </p>

        {/* Filters */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            style={{
              padding: "0.75rem",
              borderRadius: "5px",
              border: "2px solid #e0e0e0",
            }}
          >
            <option value="">All Categories</option>
            <option value="Technology">Technology</option>
            <option value="Business">Business</option>
            <option value="Arts">Arts</option>
            <option value="Sports">Sports</option>
            <option value="Music">Music</option>
            <option value="Education">Education</option>
            <option value="Health">Health</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Other">Other</option>
          </select>

          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            style={{
              padding: "0.75rem",
              borderRadius: "5px",
              border: "2px solid #e0e0e0",
            }}
          >
            <option value="">All Types</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <input
            type="text"
            name="city"
            placeholder="Filter by city..."
            value={filters.city}
            onChange={handleFilterChange}
            style={{
              padding: "0.75rem",
              borderRadius: "5px",
              border: "2px solid #e0e0e0",
            }}
          />
        </div>

        {loading && <div className="loading">Loading events...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && events.length === 0 && (
          <p style={{ textAlign: "center", color: "#666" }}>
            No events found. Try adjusting your filters.
          </p>
        )}

        <div className="grid">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
