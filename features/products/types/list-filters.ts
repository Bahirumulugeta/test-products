import type { ListQueryParams } from "@/types/api";

export type ProductListFilters = ListQueryParams & {
  category?: string;
  brand?: string;
};
