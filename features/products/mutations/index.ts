"use client";

import type {
  CreateProductDto,
  DeleteProductResponse,
  Product,
  UpdateProductVariables,
} from "@/features/products/types";
import { PRODUCTS_ENDPOINTS } from "@/features/products/constants";
import { useMutate } from "@/hooks/use-mutate";
import { productKeys } from "@/lib/query";

export function useCreateProductMutation() {
  return useMutate<Product, CreateProductDto>({
    method: "POST",
    url: PRODUCTS_ENDPOINTS.add,
    invalidateKeys: productKeys.lists(),
  });
}

export function useUpdateProductMutation() {
  return useMutate<Product, UpdateProductVariables>({
    method: "PUT",
    url: ({ id }) => PRODUCTS_ENDPOINTS.byId(id),
    getBody: (variables) => {
      const body = { ...variables };
      delete (body as { id?: number }).id;
      return body;
    },
    invalidateKeys: (data) => [productKeys.lists(), productKeys.detail(data.id)],
  });
}

export function useDeleteProductMutation() {
  return useMutate<DeleteProductResponse, number>({
    method: "DELETE",
    url: (id) => PRODUCTS_ENDPOINTS.byId(id),
    invalidateKeys: [productKeys.lists()],
  });
}
