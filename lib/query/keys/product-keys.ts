import type { ProductListFilters } from "@/features/products/types/list-filters";
import { createQueryKeyFactory } from "@/lib/query/create-query-key-factory";

export const productKeys = createQueryKeyFactory<ProductListFilters>("products");
