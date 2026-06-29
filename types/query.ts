import type { QueryKey, UseQueryOptions } from "@tanstack/react-query";

export type FetchQueryParams = Record<string, unknown>;

export type UseFetchQueryCallbacks<TData> = {
  enabled?: boolean;
  onSuccess?: (data: TData) => void;
  onError?: (error: unknown) => void;
};

export type UseFetchQueryConfig<
  TData,
  TParams extends FetchQueryParams = FetchQueryParams,
> = TParams &
  UseFetchQueryCallbacks<TData> &
  Omit<
    UseQueryOptions<TData, Error, TData, QueryKey>,
    "queryKey" | "queryFn" | "enabled"
  >;

export type ExtractFetchQueryParams<TConfig> = Omit<
  TConfig,
  keyof UseFetchQueryCallbacks<unknown> | keyof UseQueryOptions<unknown>
>;
