"use client";

import { useMemo } from "react";

import type { ProductListFilters } from "@/features/products/types/list-filters";
import { useProductTableStore } from "@/features/products/store/product-ui-store";
import type { ProductsListResponse } from "@/features/products/types";
import { PRODUCTS_ENDPOINTS } from "@/features/products/constants";
import { getSkipFromPagination } from "@/hooks/use-pagination";
import { useFetchQuery } from "@/hooks/use-fetch-query";
import { productKeys } from "@/lib/query";
import {
  filterByBrand,
  filterByCategory,
  sortCollection,
} from "@/utils/sort-data";

export function useProductsListQuery() {
  const debouncedSearch = useProductTableStore((state) => state.debouncedSearch);
  const filters = useProductTableStore((state) => state.filters);
  const pagination = useProductTableStore((state) => state.pagination);
  const sorting = useProductTableStore((state) => state.sorting);

  const queryFilters = useMemo<ProductListFilters>(() => {
    const sort = sorting[0];

    return {
      skip: getSkipFromPagination(pagination),
      limit: pagination.pageSize,
      q: debouncedSearch || undefined,
      category: filters.category || undefined,
      brand: filters.brand || undefined,
      sortBy: sort?.id,
      order: sort?.desc ? "desc" : "asc",
    };
  }, [debouncedSearch, filters, pagination, sorting]);

  const url = debouncedSearch ? PRODUCTS_ENDPOINTS.search : PRODUCTS_ENDPOINTS.base;

  const query = useFetchQuery<ProductsListResponse>(
    url,
    productKeys.list(queryFilters),
    {
      skip: queryFilters.skip,
      limit: queryFilters.limit,
      q: queryFilters.q,
    },
  );

  const data = useMemo<ProductsListResponse | undefined>(() => {
    if (!query.data) {
      return undefined;
    }

    let products = query.data.products;
    products = filterByCategory(products, filters.category);
    products = filterByBrand(products, filters.brand);
    products = sortCollection(products, queryFilters.sortBy, queryFilters.order);

    return {
      ...query.data,
      products,
    };
  }, [query.data, filters.category, filters.brand, queryFilters.sortBy, queryFilters.order]);

  return {
    ...query,
    data,
  };
}
