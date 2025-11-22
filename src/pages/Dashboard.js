import React, { useState, useEffect, useContext } from "react";
import { usersAPI } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import EventCard from "../components/EventCard";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [likedEvents, setLikedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("registered");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [registered, liked] = await Promise.all([
        usersAPI.getRegisteredEvents(),
        usersAPI.getLikedEvents(),
      ]);
      setRegisteredEvents(registered.data.data);
      setLikedEvents(liked.data.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginBottom: "0.5rem", color: "#333" }}>
          Welcome back, {user?.name}! 👋
        </h1>
        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Manage your events and discover new ones tailored for you
        </p>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginBottom: "2rem",
            borderBottom: "2px solid #e0e0e0",
          }}
        >
          <button
            onClick={() => setActiveTab("registered")}
            style={{
              padding: "0.75rem 1.5rem",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontWeight: "500",
              borderBottom:
                activeTab === "registered" ? "2px solid #667eea" : "none",
              color: activeTab === "registered" ? "#667eea" : "#666",
            }}
          >
            Registered Events ({registeredEvents.length})
          </button>
          <button
            onClick={() => setActiveTab("liked")}
            style={{
              padding: "0.75rem 1.5rem",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontWeight: "500",
              borderBottom:
                activeTab === "liked" ? "2px solid #667eea" : "none",
              color: activeTab === "liked" ? "#667eea" : "#666",
            }}
          >
            Liked Events ({likedEvents.length})
          </button>
        </div>

        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && activeTab === "registered" && (
          <>
            {registeredEvents.length === 0 ? (
              <p style={{ textAlign: "center", color: "#666" }}>
                You haven't registered for any events yet. Check out our
                recommendations!
              </p>
            ) : (
              <div className="grid">
                {registeredEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            )}
          </>
        )}

        {!loading && activeTab === "liked" && (
          <>
            {likedEvents.length === 0 ? (
              <p style={{ textAlign: "center", color: "#666" }}>
                You haven't liked any events yet. Start exploring!
              </p>
            ) : (
              <div className="grid">
                {likedEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
