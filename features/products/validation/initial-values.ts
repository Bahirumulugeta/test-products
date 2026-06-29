import type { ProductFormValues } from "@/features/products/validation/validation";

export const productInitialValues: ProductFormValues = {
  title: "",
  description: "",
  price: 0,
  brand: "",
  category: "",
};

export function mapProductToFormValues(product: {
  title: string;
  description: string;
  price: number;
  brand?: string;
  category?: string;
}): ProductFormValues {
  return {
    title: product.title,
    description: product.description,
    price: product.price,
    brand: product.brand ?? "",
    category: product.category ?? "",
  };
}

export function mapFormValuesToPayload(values: ProductFormValues) {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    price: Number(values.price),
    brand: values.brand?.trim() || undefined,
    category: values.category?.trim() || undefined,
  };
}
