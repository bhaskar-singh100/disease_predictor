import axios from "axios";

// Configure the base URL for your FastAPI backend
const API_BASE_URL = "http://127.0.0.1:8000"; // Change this to your FastAPI server URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor for logging (optional)
api.interceptors.request.use((config) => {
  console.log("Making API request:", config.method?.toUpperCase(), config.url);
  return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const diseaseAPI = {
  // Predict heart disease
  predictHeartDisease: async (data) => {
    try {
      const response = await api.post("/predict", data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail || "Failed to predict heart disease"
      );
    }
  },

  // Health check endpoint
  healthCheck: async () => {
    try {
      const response = await api.get("/health");
      return response.data;
    } catch (error) {
      console.error("Health check failed:", error);
      throw new Error("Backend server is not responding");
    }
  },

  // Future endpoints for other diseases
  predictSkinDisease: async (imageFile) => {
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("file", imageFile);

      const response = await api.post("/predict/skin", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail || "Failed to predict skin disease"
      );
    }
  },

  predictDiabetes: async (data) => {
    try {
      const response = await api.post("/predict/diabetes", data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail || "Failed to predict diabetes"
      );
    }
  },

  predictLungDisease: async (data) => {
    try {
      const response = await api.post("/predict/lung", data);
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.detail || "Failed to predict lung disease"
      );
    }
  },
};

export default api;
