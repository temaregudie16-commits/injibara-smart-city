import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach access token to protected API requests.
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("injibara_access_token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Handle expired authentication sessions.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || "";

    // Do not clear the session when login credentials are incorrect.
    const isLoginRequest = requestUrl.includes("/auth/login");

    if (status === 401 && !isLoginRequest) {
      sessionStorage.removeItem("injibara_access_token");
      sessionStorage.removeItem("injibara_user");

      window.dispatchEvent(new CustomEvent("injibara:session-expired"));
    }

    return Promise.reject(error);
  },
);

export function getApiMessage(
  error,
  fallback = "The request could not be completed.",
) {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  if (error?.code === "ECONNABORTED") {
    return "The server took too long to respond. Please try again.";
  }

  if (!error?.response) {
    return "Unable to connect to the server. Check your connection.";
  }

  return error?.message || fallback;
}
