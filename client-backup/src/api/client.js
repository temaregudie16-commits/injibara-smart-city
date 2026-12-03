import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("injibara_access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("injibara_access_token");
      sessionStorage.removeItem("injibara_user");
      window.dispatchEvent(new CustomEvent("injibara:session-expired"));
    }
    return Promise.reject(error);
  },
);

export function getApiMessage(error, fallback = "The request could not be completed.") {
  return error?.response?.data?.message || error?.message || fallback;
}
