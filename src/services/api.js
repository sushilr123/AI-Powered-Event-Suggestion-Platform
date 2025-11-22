import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/update-profile", data),
};

// Events API
export const eventsAPI = {
  getAll: (params) => api.get("/events", { params }),
  getById: (id) => api.get(`/events/${id}`),
  create: (data) => api.post("/events", data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
  register: (id) => api.post(`/events/${id}/register`),
  like: (id) => api.post(`/events/${id}/like`),
  trackView: (id) => api.post(`/events/${id}/view`),
  search: (query) => api.get("/events/search", { params: { q: query } }),
};

// Users API
export const usersAPI = {
  getProfile: () => api.get("/users/profile"),
  updatePreferences: (data) => api.put("/users/preferences", data),
  getRegisteredEvents: () => api.get("/users/registered-events"),
  getLikedEvents: () => api.get("/users/liked-events"),
  getInteractionHistory: () => api.get("/users/interaction-history"),
};

// Recommendations API
export const recommendationsAPI = {
  get: (params) => api.get("/recommendations", { params }),
  generate: () => api.post("/recommendations/generate"),
  updateStatus: (id, status) =>
    api.put(`/recommendations/${id}/status`, { status }),
};

export default api;
