import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { usersAPI } from "../services/api";

function Profile() {
  const { user } = useContext(AuthContext);
  const [preferences, setPreferences] = useState({
    categories: [],
    location: { city: "", state: "", country: "" },
    priceRange: { min: 0, max: 10000 },
    eventType: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.preferences) {
      setPreferences(user.preferences);
    }
  }, [user]);

  const handleCategoryChange = (category) => {
    const updatedCategories = preferences.categories.includes(category)
      ? preferences.categories.filter((c) => c !== category)
      : [...preferences.categories, category];

    setPreferences({
      ...preferences,
      categories: updatedCategories,
    });
  };

  const handleEventTypeChange = (type) => {
    const updatedTypes = preferences.eventType.includes(type)
      ? preferences.eventType.filter((t) => t !== type)
      : [...preferences.eventType, type];

    setPreferences({
      ...preferences,
      eventType: updatedTypes,
    });
  };

  const handleLocationChange = (e) => {
    setPreferences({
      ...preferences,
      location: {
        ...preferences.location,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handlePriceChange = (e) => {
    setPreferences({
      ...preferences,
      priceRange: {
        ...preferences.priceRange,
        [e.target.name]: parseInt(e.target.value),
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await usersAPI.updatePreferences(preferences);
      setMessage("Preferences updated successfully! 🎉");
    } catch (err) {
      setMessage("Failed to update preferences");
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Technology",
    "Business",
    "Arts",
    "Sports",
    "Music",
    "Education",
    "Health",
    "Food",
    "Travel",
    "Other",
  ];
  const eventTypes = ["Online", "Offline", "Hybrid"];

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ marginBottom: "0.5rem", color: "#333" }}>Your Profile</h1>
        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Customize your preferences to get better event recommendations
        </p>

        {message && (
          <div className={message.includes("success") ? "success" : "error"}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              👤 Basic Information
            </h3>
            <div className="form-group">
              <label>Name</label>
              <input type="text" value={user?.name || ""} disabled />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={user?.email || ""} disabled />
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              🎯 Preferred Categories
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "0.5rem",
              }}
            >
              {categories.map((category) => (
                <label
                  key={category}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "0.5rem",
                    background: preferences.categories.includes(category)
                      ? "#667eea"
                      : "#f0f0f0",
                    color: preferences.categories.includes(category)
                      ? "white"
                      : "#333",
                    borderRadius: "5px",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={preferences.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    style={{ marginRight: "0.5rem" }}
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              📍 Location Preferences
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "1rem",
              }}
            >
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={preferences.location.city}
                  onChange={handleLocationChange}
                  placeholder="e.g., Mumbai"
                />
              </div>
              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={preferences.location.state}
                  onChange={handleLocationChange}
                  placeholder="e.g., Maharashtra"
                />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  name="country"
                  value={preferences.location.country}
                  onChange={handleLocationChange}
                  placeholder="e.g., India"
                />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              💰 Price Range (₹)
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <div className="form-group">
                <label>Minimum Price</label>
                <input
                  type="number"
                  name="min"
                  value={preferences.priceRange.min}
                  onChange={handlePriceChange}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Maximum Price</label>
                <input
                  type="number"
                  name="max"
                  value={preferences.priceRange.max}
                  onChange={handlePriceChange}
                  min="0"
                />
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <h3 style={{ marginBottom: "1rem", color: "#333" }}>
              🎪 Event Type Preferences
            </h3>
            <div style={{ display: "flex", gap: "1rem" }}>
              {eventTypes.map((type) => (
                <label
                  key={type}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1rem",
                    background: preferences.eventType.includes(type)
                      ? "#764ba2"
                      : "#f0f0f0",
                    color: preferences.eventType.includes(type)
                      ? "white"
                      : "#333",
                    borderRadius: "5px",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={preferences.eventType.includes(type)}
                    onChange={() => handleEventTypeChange(type)}
                    style={{ marginRight: "0.5rem" }}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Preferences"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
