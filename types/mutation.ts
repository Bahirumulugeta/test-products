import type { QueryKey, UseMutationOptions } from "@tanstack/react-query";

export type HttpMethod = "POST" | "PUT" | "PATCH" | "DELETE";

export type MutateUrlResolver<TVariables> = string | ((variables: TVariables) => string);

export type InvalidateKeysResolver<TData, TVariables> =
  | QueryKey
  | QueryKey[]
  | ((data: TData, variables: TVariables) => QueryKey | QueryKey[]);

export type UseMutateCallbacks<TData, TVariables> = {
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: unknown, variables: TVariables) => void;
  onSettled?: (
    data: TData | undefined,
    error: Error | null,
    variables: TVariables,
  ) => void;
};

export type UseMutateOptions<TData, TVariables> = UseMutateCallbacks<TData, TVariables> & {
  method: HttpMethod;
  url: MutateUrlResolver<TVariables>;
  invalidateKeys?: InvalidateKeysResolver<TData, TVariables>;
  getBody?: (variables: TVariables) => unknown;
  mutationKey?: QueryKey;
} & Omit<
  UseMutationOptions<TData, Error, TVariables>,
  "mutationFn" | "mutationKey" | "onSuccess" | "onError" | "onSettled"
>;

export type UseMutateReturn<TData, TVariables, TContext = unknown> = {
  mutate: (variables: TVariables) => void;
  mutateAsync: (variables: TVariables) => Promise<TData>;
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: Error | null;
  data: TData | undefined;
  reset: () => void;
  variables: TVariables | undefined;
  context: TContext | undefined;
};
