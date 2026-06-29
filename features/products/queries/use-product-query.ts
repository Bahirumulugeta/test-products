"use client";

import { useQuery } from "@tanstack/react-query";

import { productKeys } from "@/lib/query";
import { productsApi } from "@/services/products-api";

export function useProductQuery(id: number | null | undefined) {
  return useQuery({
    queryKey: productKeys.detail(id ?? "unknown"),
    queryFn: () => productsApi.getById(id as number),
    enabled: typeof id === "number" && id > 0,
  });
}
