export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

export type ProductsListResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type CreateProductDto = {
  title: string;
  description: string;
  price: number;
  brand?: string;
  category?: string;
};

export type UpdateProductDto = Partial<CreateProductDto>;

export type UpdateProductVariables = {
  id: number;
} & UpdateProductDto;

export type DeleteProductResponse = Product & {
  isDeleted?: boolean;
  deletedOn?: string;
};

export type ProductCategoriesResponse = string[];
