import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { parseApiError } from "@/lib/axios/api-error";
import { API_BASE_URL, API_TIMEOUT } from "@/lib/axios/constants";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (process.env.NODE_ENV === "development") {
      const method = config.method?.toUpperCase() ?? "GET";
      const url = config.url ?? "";

      console.debug(`[API Request] ${method} ${url}`);
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(parseApiError(error)),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(parseApiError(error)),
);
