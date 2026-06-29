import type { DefaultOptions, QueryClientConfig } from "@tanstack/react-query";

import { ApiError } from "@/lib/axios";
/**
 * The time in milliseconds that a query result is considered stale.
 * Default: 60 seconds
 * TanStack Query won’t send another network request for the same data, even if the component remounts or a refetch is triggered
 */
export const QUERY_STALE_TIME = Number(
  process.env.NEXT_PUBLIC_QUERY_STALE_TIME ?? 60_000,
);

/**
 * The time in milliseconds that a query result is considered garbage collected.
 * Default: 5 minutes
 * TanStack Query will remove the data from the cache after this time.
 */
export const QUERY_GC_TIME = Number(
  process.env.NEXT_PUBLIC_QUERY_GC_TIME ?? 5 * 60_000,
);

export const QUERY_RETRY_COUNT = Number(
  process.env.NEXT_PUBLIC_QUERY_RETRY_COUNT ?? 1,
);

function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (failureCount >= QUERY_RETRY_COUNT) {
    return false;
  }

  if (error instanceof ApiError) {
    const isClientError = error.statusCode >= 400 && error.statusCode < 500;

    if (isClientError) {
      return false;
    }
  }

  return true;
}

export const defaultQueryClientOptions: QueryClientConfig = {
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      gcTime: QUERY_GC_TIME,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      refetchOnMount: true,
      retry: shouldRetryQuery,
    },
    mutations: {
      retry: 0,
    },
  } satisfies DefaultOptions,
};
