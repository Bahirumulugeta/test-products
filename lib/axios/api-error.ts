import axios from "axios";

import type { ApiErrorResponse } from "@/types/api";

type ApiErrorOptions = {
  errors?: Record<string, string[]>;
  originalError?: unknown;
};

export class ApiError extends Error {
  readonly statusCode: number;
  readonly errors?: Record<string, string[]>;
  readonly originalError?: unknown;

  constructor(message: string, statusCode: number, options?: ApiErrorOptions) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = options?.errors;
    this.originalError = options?.originalError;
  }
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") {
    return fallback;
  }

  const payload = data as ApiErrorResponse;

  if (typeof payload.message === "string" && payload.message.trim()) {
    return payload.message;
  }

  return fallback;
}

export function parseApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new ApiError("Request was cancelled.", 0, { originalError: error });
  }

  if (axios.isAxiosError(error)) {
    const statusCode = error.response?.status ?? 0;
    const fallbackMessage =
      error.code === "ECONNABORTED"
        ? "The request timed out. Please try again."
        : error.message || "An unexpected network error occurred.";

    const message = extractErrorMessage(error.response?.data, fallbackMessage);
    const responseData = error.response?.data as ApiErrorResponse | undefined;

    return new ApiError(message, statusCode, {
      errors: responseData?.errors,
      originalError: error,
    });
  }

  if (error instanceof Error) {
    return new ApiError(error.message, 0, { originalError: error });
  }

  return new ApiError("An unexpected error occurred.", 0, {
    originalError: error,
  });
}

export function getApiErrorMessage(error: unknown, fallback?: string): string {
  return parseApiError(error).message || fallback || "Something went wrong.";
}
