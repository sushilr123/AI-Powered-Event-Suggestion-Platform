import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { eventsAPI } from "../services/api";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [registering, setRegistering] = useState(false);
  const [liking, setLiking] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getById(id);
      setEvent(response.data.data);

      // Track view
      const token = localStorage.getItem("token");
      if (token) {
        await eventsAPI.trackView(id);
      }

      setError("");
    } catch (err) {
      setError("Failed to fetch event details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setRegistering(true);
      await eventsAPI.register(id);
      setIsRegistered(true);
      alert("Successfully registered for the event!");
      fetchEvent(); // Refresh event data
    } catch (err) {
      alert(err.response?.data?.message || "Failed to register");
    } finally {
      setRegistering(false);
    }
  };

  const handleLike = async () => {
    try {
      setLiking(true);
      const response = await eventsAPI.like(id);
      setIsLiked(response.data.data.liked);
      fetchEvent(); // Refresh event data
    } catch (err) {
      alert("Failed to like event");
    } finally {
      setLiking(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading event...</div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="container">
        <div className="error">{error || "Event not found"}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-secondary"
        style={{ marginBottom: "1rem" }}
      >
        ← Back
      </button>

      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            marginBottom: "1.5rem",
          }}
        >
          <h1 style={{ color: "#333", flex: 1 }}>{event.title}</h1>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              className="btn btn-secondary"
              onClick={handleLike}
              disabled={liking}
            >
              {isLiked ? "❤️" : "🤍"} {event.metrics?.likes || 0}
            </button>
            {!isRegistered && (
              <button
                className="btn btn-primary"
                onClick={handleRegister}
                disabled={registering}
              >
                {registering ? "Registering..." : "📝 Register"}
              </button>
            )}
            {isRegistered && (
              <button
                className="btn"
                style={{ background: "#10b981", color: "white" }}
                disabled
              >
                ✅ Registered
              </button>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
          <span className="badge badge-category">{event.category}</span>
          <span className="badge badge-type">{event.type}</span>
          {event.price.isFree ? (
            <span className="badge badge-free">Free</span>
          ) : (
            <span className="badge badge-price">
              {event.price.currency} {event.price.amount}
            </span>
          )}
        </div>

        <div style={{ marginBottom: "2rem", lineHeight: "1.8", color: "#444" }}>
          <h3 style={{ marginBottom: "1rem", color: "#333" }}>
            About This Event
          </h3>
          <p>{event.description}</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              📅 Date & Time
            </h3>
            <p style={{ color: "#666" }}>
              <strong>Start:</strong> {formatDate(event.date.start)}
              <br />
              <strong>End:</strong> {formatDate(event.date.end)}
            </p>
          </div>

          {event.location && (
            <div>
              <h3 style={{ marginBottom: "1rem", color: "#333" }}>
                📍 Location
              </h3>
              <p style={{ color: "#666" }}>
                {event.type === "Online" ? (
                  "Online Event"
                ) : (
                  <>
                    {event.location.venue && (
                      <>
                        {event.location.venue}
                        <br />
                      </>
                    )}
                    {event.location.city}, {event.location.state}
                    <br />
                    {event.location.country}
                  </>
                )}
              </p>
            </div>
          )}

          {event.organizer && (
            <div>
              <h3 style={{ marginBottom: "1rem", color: "#333" }}>
                👥 Organizer
              </h3>
              <p style={{ color: "#666" }}>
                <strong>{event.organizer.name}</strong>
                <br />
                {event.organizer.email && (
                  <>
                    {event.organizer.email}
                    <br />
                  </>
                )}
                {event.organizer.phone && (
                  <>
                    {event.organizer.phone}
                    <br />
                  </>
                )}
              </p>
            </div>
          )}
        </div>

        {event.capacity && (
          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              🎟️ Availability
            </h3>
            <p style={{ color: "#666" }}>
              {event.capacity.registered} / {event.capacity.total} spots filled
            </p>
            <div
              style={{
                background: "#e0e0e0",
                height: "10px",
                borderRadius: "5px",
                overflow: "hidden",
                marginTop: "0.5rem",
              }}
            >
              <div
                style={{
                  background:
                    "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                  height: "100%",
                  width: `${
                    (event.capacity.registered / event.capacity.total) * 100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        )}

        {event.tags && event.tags.length > 0 && (
          <div>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>🏷️ Tags</h3>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {event.tags.map((tag, index) => (
                <span
                  key={index}
                  className="badge"
                  style={{ background: "#f0f0f0", color: "#666" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#f8f9fa",
            borderRadius: "5px",
          }}
        >
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            👁️ {event.metrics?.views || 0} views • ❤️{" "}
            {event.metrics?.likes || 0} likes • ✅{" "}
            {event.metrics?.registrations || 0} registered • 🔗{" "}
            {event.metrics?.shares || 0} shares
          </p>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
