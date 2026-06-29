export type QueryKeyFactory<TFilters extends Record<string, unknown>> = {
  all: readonly [string];
  lists: () => readonly [string, "list"];
  list: (filters?: TFilters) => readonly unknown[];
  details: () => readonly [string, "detail"];
  detail: (id: string | number) => readonly unknown[];
};

export function createQueryKeyFactory<
  TFilters extends Record<string, unknown> = Record<string, unknown>,
>(scope: string): QueryKeyFactory<TFilters> {
  const all = [scope] as const;

  return {
    all,
    lists: () => [...all, "list"] as const,
    list: (filters?: TFilters) => [...all, "list", filters ?? {}] as const,
    details: () => [...all, "detail"] as const,
    detail: (id: string | number) => [...all, "detail", id] as const,
  };
}
