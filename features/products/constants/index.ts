export const PRODUCTS_ENDPOINTS = {
  base: "/products",
  search: "/products/search",
  add: "/products/add",
  categories: "/products/categories",
  byId: (id: number) => `/products/${id}`,
} as const;

export const DEFAULT_PRODUCT_PAGE_SIZE = 10;

export const PRODUCT_SORTABLE_COLUMNS = [
  "title",
  "price",
  "rating",
  "stock",
] as const;

export type ProductSortableColumn = (typeof PRODUCT_SORTABLE_COLUMNS)[number];
