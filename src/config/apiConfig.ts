import { fetchAuthSession } from "@aws-amplify/auth";
import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { toast } from "sonner";

import { API_BASE_URL } from "./env.config";
import { getMessageFromError } from "@/utils";

const AxiosService: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    // 'ngrok-skip-browser-warning': '69420'
  },
  timeout: 50000, // Increased timeout for potentially slow connections
  // withCredentials: false // Don't send cookies with cross-origin requests
  paramsSerializer: {
    indexes: null,
  },
});

// Axios request interceptor
AxiosService.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      // Use the stored token instead of calling a hook
      const { tokens } = await fetchAuthSession();
      const currentAccessToken = tokens?.accessToken?.toString();

      if (currentAccessToken && config.headers) {
        // Use the .set method if available (AxiosHeaders instance)
        if (typeof config.headers.set === "function") {
          config.headers.set("Authorization", `Bearer ${currentAccessToken}`);
        } else {
          // Fallback if headers is just a plain object
          config.headers["Authorization"] = `Bearer ${currentAccessToken}`;
        }
      }
      return config;
    } catch (error) {
      console.error("Error setting auth token:", error);
      // Continue with the request even if token retrieval fails
      return config;
    }
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

AxiosService.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error: AxiosError) => {
    const status = error.response?.status;
    const message = getMessageFromError(error);

    // Log the error with more context
    console.error(`API Error (${status}):`, message);

    // Handle specific error codes
    if (status === 401) {
      console.warn("Authentication error - user may need to log in again");
    }

    if (status === 500) {
      console.warn("Internal Server Error");
    }

    // Only show global toast for server errors (5xx)
    // Client errors (4xx) should be handled locally by components
    if (status && status >= 500) {
      toast.error("Server Error", {
        description: message,
      });
    }

    return Promise.reject(error);
  }
);

export default AxiosService;
