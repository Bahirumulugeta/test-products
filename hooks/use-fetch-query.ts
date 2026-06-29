"use client";

import { useQuery, type QueryKey, type UseQueryOptions } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { api } from "@/lib/api";
import type {
  FetchQueryParams,
  UseFetchQueryCallbacks,
  UseFetchQueryConfig,
} from "@/types/query";

const CALLBACK_KEYS = new Set<keyof UseFetchQueryCallbacks<unknown>>([
  "enabled",
  "onSuccess",
  "onError",
]);

const QUERY_OPTION_KEYS = new Set<string>([
  "staleTime",
  "gcTime",
  "refetchInterval",
  "refetchOnMount",
  "refetchOnReconnect",
  "refetchOnWindowFocus",
  "retry",
  "retryDelay",
  "select",
  "placeholderData",
  "initialData",
  "meta",
  "structuralSharing",
  "notifyOnChangeProps",
  "throwOnError",
]);

function splitFetchQueryConfig<TData>(
  config?: UseFetchQueryConfig<TData>,
): {
  callbacks: UseFetchQueryCallbacks<TData>;
  params: FetchQueryParams;
  queryOptions: Omit<
    UseQueryOptions<TData, Error, TData, QueryKey>,
    "queryKey" | "queryFn" | "enabled"
  >;
} {
  if (!config) {
    return {
      callbacks: {},
      params: {},
      queryOptions: {},
    };
  }

  const callbacks: UseFetchQueryCallbacks<TData> = {};
  const params: FetchQueryParams = {};
  const queryOptions: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(config)) {
    if (value === undefined) {
      continue;
    }

    if (CALLBACK_KEYS.has(key as keyof UseFetchQueryCallbacks<unknown>)) {
      Object.assign(callbacks, { [key]: value });
      continue;
    }

    if (QUERY_OPTION_KEYS.has(key)) {
      queryOptions[key] = value;
      continue;
    }

    params[key] = value;
  }

  return {
    callbacks,
    params,
    queryOptions: queryOptions as Omit<
      UseQueryOptions<TData, Error, TData, QueryKey>,
      "queryKey" | "queryFn" | "enabled"
    >,
  };
}

export function useFetchQuery<
  TData,
  TParams extends FetchQueryParams = FetchQueryParams,
>(
  url: string,
  queryKey: QueryKey,
  config?: UseFetchQueryConfig<TData, TParams>,
) {
  const { callbacks, params, queryOptions } = splitFetchQueryConfig<TData>(config);

  const onSuccessRef = useRef(callbacks.onSuccess);
  const onErrorRef = useRef(callbacks.onError);

  useEffect(() => {
    onSuccessRef.current = callbacks.onSuccess;
    onErrorRef.current = callbacks.onError;
  }, [callbacks.onError, callbacks.onSuccess]);

  return useQuery<TData, Error>({
    queryKey,
    enabled: callbacks.enabled ?? true,
    queryFn: async ({ signal }) => {
      try {
        const data = await api.get<TData>(url, { params, signal });
        onSuccessRef.current?.(data);
        return data;
      } catch (error) {
        onErrorRef.current?.(error);
        throw error;
      }
    },
    ...queryOptions,
  });
}
