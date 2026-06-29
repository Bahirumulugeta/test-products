export type ApiErrorResponse = {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
};

export type ApiRequestConfig = {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
  signal?: AbortSignal;
};

export type PaginatedResponse<TItem, TKey extends string = "data"> = {
  total: number;
  skip: number;
  limit: number;
} & Record<TKey, TItem[]>;

export type PaginationParams = {
  skip?: number;
  limit?: number;
};

export type SearchParams = {
  q?: string;
};

export type SortParams = {
  sortBy?: string;
  order?: "asc" | "desc";
};

export type ListQueryParams = PaginationParams & SearchParams & SortParams;
