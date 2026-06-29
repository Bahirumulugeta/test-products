import type {
  CreateProductDto,
  DeleteProductResponse,
  Product,
  ProductCategoriesResponse,
  ProductsListResponse,
  UpdateProductDto,
} from "@/features/products/types";
import { PRODUCTS_ENDPOINTS } from "@/features/products/constants";
import { api } from "@/lib/api";

export const productsApi = {
  getList(params: Record<string, unknown>): Promise<ProductsListResponse> {
    const url =
      typeof params.q === "string" && params.q.length > 0
        ? PRODUCTS_ENDPOINTS.search
        : PRODUCTS_ENDPOINTS.base;

    return api.get<ProductsListResponse>(url, { params });
  },

  getById(id: number): Promise<Product> {
    return api.get<Product>(PRODUCTS_ENDPOINTS.byId(id));
  },

  getCategories(): Promise<ProductCategoriesResponse> {
    return api.get<ProductCategoriesResponse>(PRODUCTS_ENDPOINTS.categories);
  },

  create(payload: CreateProductDto): Promise<Product> {
    return api.post<Product, CreateProductDto>(PRODUCTS_ENDPOINTS.add, payload);
  },

  update(id: number, payload: UpdateProductDto): Promise<Product> {
    return api.put<Product, UpdateProductDto>(PRODUCTS_ENDPOINTS.byId(id), payload);
  },

  delete(id: number): Promise<DeleteProductResponse> {
    return api.delete<DeleteProductResponse>(PRODUCTS_ENDPOINTS.byId(id));
  },
};
