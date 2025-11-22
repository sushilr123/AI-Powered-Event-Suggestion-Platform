import React, { useState, useEffect } from "react";
import { recommendationsAPI } from "../services/api";
import EventCard from "../components/EventCard";

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await recommendationsAPI.get({ limit: 20 });
      setRecommendations(response.data.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch recommendations");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateNewRecommendations = async () => {
    try {
      setGenerating(true);
      setError("");
      await recommendationsAPI.generate();
      await fetchRecommendations();
    } catch (err) {
      setError("Failed to generate recommendations");
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h1 style={{ marginBottom: "0.5rem", color: "#333" }}>
              🤖 AI-Powered Recommendations
            </h1>
            <p style={{ color: "#666" }}>
              Events personalized just for you based on your preferences and
              history
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={generateNewRecommendations}
            disabled={generating}
          >
            {generating ? "Generating..." : "🔄 Generate New"}
          </button>
        </div>

        {loading && <div className="loading">Loading recommendations...</div>}
        {error && <div className="error">{error}</div>}

        {!loading && recommendations.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p style={{ color: "#666", marginBottom: "1rem" }}>
              No recommendations yet. Click the button above to generate
              personalized recommendations!
            </p>
          </div>
        )}

        {!loading && recommendations.length > 0 && (
          <div className="grid">
            {recommendations.map(
              (rec) =>
                rec.eventId && (
                  <EventCard
                    key={rec._id}
                    event={rec.eventId}
                    showScore={true}
                    recommendation={rec}
                  />
                )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Recommendations;
