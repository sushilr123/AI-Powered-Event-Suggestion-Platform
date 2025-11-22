import React from "react";
import { useNavigate } from "react-router-dom";

function EventCard({ event, showScore = false, recommendation = null }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/events/${event._id}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="event-card" onClick={handleClick}>
      {showScore && recommendation && (
        <div className="recommendation-score">
          <div className="score-bar">
            <div
              className="score-fill"
              style={{ width: `${recommendation.score}%` }}
            ></div>
          </div>
          <span className="score-text">{recommendation.score}%</span>
        </div>
      )}

      {recommendation && recommendation.reason && (
        <div className="recommendation-reason">💡 {recommendation.reason}</div>
      )}

      <h3 className="event-title">{event.title}</h3>

      <p className="event-description">
        {event.description.substring(0, 150)}
        {event.description.length > 150 ? "..." : ""}
      </p>

      <div className="event-meta">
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

      <div style={{ color: "#666", fontSize: "0.9rem" }}>
        <div>📅 {formatDate(event.date.start)}</div>
        {event.location && event.location.city && (
          <div>
            📍 {event.location.city}, {event.location.state}
          </div>
        )}
        <div style={{ marginTop: "0.5rem" }}>
          👁️ {event.metrics?.views || 0} views • ❤️ {event.metrics?.likes || 0}{" "}
          likes • ✅ {event.metrics?.registrations || 0} registered
        </div>
      </div>
    </div>
  );
}

export default EventCard;
