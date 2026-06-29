import type { AxiosRequestConfig } from "axios";

import { axiosInstance } from "@/lib/axios";
import type { ApiRequestConfig } from "@/types/api";

function toAxiosConfig(config?: ApiRequestConfig): AxiosRequestConfig {
  if (!config) {
    return {};
  }

  return {
    params: config.params,
    headers: config.headers,
    signal: config.signal,
  };
}

async function get<TResponse>(
  url: string,
  config?: ApiRequestConfig,
): Promise<TResponse> {
  const response = await axiosInstance.get<TResponse>(
    url,
    toAxiosConfig(config),
  );

  return response.data;
}

async function post<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: ApiRequestConfig,
): Promise<TResponse> {
  const response = await axiosInstance.post<TResponse>(
    url,
    body,
    toAxiosConfig(config),
  );

  return response.data;
}

async function put<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: ApiRequestConfig,
): Promise<TResponse> {
  const response = await axiosInstance.put<TResponse>(
    url,
    body,
    toAxiosConfig(config),
  );

  return response.data;
}

async function patch<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: ApiRequestConfig,
): Promise<TResponse> {
  const response = await axiosInstance.patch<TResponse>(
    url,
    body,
    toAxiosConfig(config),
  );

  return response.data;
}

async function del<TResponse = void>(
  url: string,
  config?: ApiRequestConfig,
): Promise<TResponse> {
  const response = await axiosInstance.delete<TResponse>(
    url,
    toAxiosConfig(config),
  );

  return response.data;
}

export const api = {
  get,
  post,
  put,
  patch,
  delete: del,
};

export type ApiClient = typeof api;
