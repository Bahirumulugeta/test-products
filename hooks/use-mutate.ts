"use client";

import {
  useMutation,
  useQueryClient,
  type QueryKey,
} from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { api } from "@/lib/api";
import type {
  HttpMethod,
  InvalidateKeysResolver,
  MutateUrlResolver,
  UseMutateCallbacks,
  UseMutateOptions,
  UseMutateReturn,
} from "@/types/mutation";

function resolveUrl<TVariables>(
  url: MutateUrlResolver<TVariables>,
  variables: TVariables,
): string {
  return typeof url === "function" ? url(variables) : url;
}

function normalizeInvalidateKeys<TData, TVariables>(
  invalidateKeys: InvalidateKeysResolver<TData, TVariables> | undefined,
  data: TData,
  variables: TVariables,
): QueryKey[] {
  if (!invalidateKeys) {
    return [];
  }

  const resolved =
    typeof invalidateKeys === "function"
      ? invalidateKeys(data, variables)
      : invalidateKeys;

  return Array.isArray(resolved) && !Array.isArray(resolved[0])
    ? [resolved as QueryKey]
    : (resolved as QueryKey[]);
}

async function invalidateQueryKeys(
  queryClient: ReturnType<typeof useQueryClient>,
  keys: QueryKey[],
) {
  await Promise.all(
    keys.map((queryKey) =>
      queryClient.invalidateQueries({
        queryKey,
      }),
    ),
  );
}

async function executeMutation<TData, TVariables>(
  method: HttpMethod,
  url: MutateUrlResolver<TVariables>,
  variables: TVariables,
  getBody?: (variables: TVariables) => unknown,
): Promise<TData> {
  const resolvedUrl = resolveUrl(url, variables);

  switch (method) {
    case "POST":
      return api.post<TData>(resolvedUrl, getBody?.(variables) ?? variables);
    case "PUT":
      return api.put<TData>(resolvedUrl, getBody?.(variables) ?? variables);
    case "PATCH":
      return api.patch<TData>(resolvedUrl, getBody?.(variables) ?? variables);
    case "DELETE":
      return api.delete<TData>(resolvedUrl);
    default: {
      const exhaustiveCheck: never = method;
      throw new Error(`Unsupported HTTP method: ${exhaustiveCheck}`);
    }
  }
}

export function useMutate<TData = unknown, TVariables = unknown>(
  options: UseMutateOptions<TData, TVariables>,
): UseMutateReturn<TData, TVariables> {
  const queryClient = useQueryClient();

  const {
    method,
    url,
    invalidateKeys,
    getBody,
    mutationKey,
    onSuccess,
    onError,
    onSettled,
    ...mutationOptions
  } = options;

  const callbacksRef = useRef<UseMutateCallbacks<TData, TVariables>>({
    onSuccess,
    onError,
    onSettled,
  });

  useEffect(() => {
    callbacksRef.current = { onSuccess, onError, onSettled };
  }, [onError, onSettled, onSuccess]);

  const mutation = useMutation<TData, Error, TVariables>({
    mutationKey,
    mutationFn: (variables) =>
      executeMutation(method, url, variables, getBody),
    onSuccess: async (data, variables) => {
      const keysToInvalidate = normalizeInvalidateKeys(
        invalidateKeys,
        data,
        variables,
      );

      await invalidateQueryKeys(queryClient, keysToInvalidate);
      callbacksRef.current.onSuccess?.(data, variables);
    },
    onError: (error, variables) => {
      callbacksRef.current.onError?.(error, variables);
    },
    onSettled: (data, error, variables) => {
      callbacksRef.current.onSettled?.(data, error, variables);
    },
    ...mutationOptions,
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
    reset: mutation.reset,
    variables: mutation.variables,
    context: mutation.context,
  };
}
