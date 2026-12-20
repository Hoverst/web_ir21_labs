import axios from "axios";

const DEFAULT_BASE_URL = "http://localhost:5000";

const baseURL = (import.meta.env.VITE_API_URL || DEFAULT_BASE_URL).replace(
  /\/+$/,
  "",
);

const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
  