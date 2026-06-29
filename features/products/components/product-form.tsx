"use client";

import { FormikProvider, useFormik } from "formik";
import { memo } from "react";

import { FormField } from "@/components/forms/form-field";
import { LoadingButton } from "@/components/common/loading-button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ProductFormValues } from "@/features/products/validation/validation";
import { productValidationSchema } from "@/features/products/validation/validation";
import {
  mapFormValuesToPayload,
  productInitialValues,
} from "@/features/products/validation/initial-values";
import { useFetchQuery } from "@/hooks/use-fetch-query";
import type { ProductCategoriesResponse } from "@/features/products/types";
import { PRODUCTS_ENDPOINTS } from "@/features/products/constants";

type ProductFormProps = {
  mode: "create" | "edit";
  initialData?: ProductFormValues;
  isSubmitting?: boolean;
  onSubmit: (values: ReturnType<typeof mapFormValuesToPayload>) => Promise<void>;
};

function ProductFormComponent({
  mode,
  initialData,
  isSubmitting = false,
  onSubmit,
}: ProductFormProps) {
  const { data: categories } = useFetchQuery<ProductCategoriesResponse>(
    PRODUCTS_ENDPOINTS.categories,
    ["products", "categories"],
  );

  const formik = useFormik<ProductFormValues>({
    initialValues: initialData ?? productInitialValues,
    validationSchema: productValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values, helpers) => {
      try {
        await onSubmit(mapFormValuesToPayload(values));
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });

  return (
    <FormikProvider value={formik}>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <FormField
          label="Title"
          htmlFor="title"
          required
          error={formik.errors.title}
          touched={formik.touched.title}
        >
          <Input
            id="title"
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter product title"
          />
        </FormField>

        <FormField
          label="Description"
          htmlFor="description"
          required
          error={formik.errors.description}
          touched={formik.touched.description}
        >
          <Textarea
            id="description"
            name="description"
            rows={8}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Write the product description"
          />
        </FormField>

        <FormField
          label="Price"
          htmlFor="price"
          required
          error={formik.errors.price as string | undefined}
          touched={formik.touched.price}
        >
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={formik.values.price || ""}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="0.00"
          />
        </FormField>

        <FormField
          label="Brand"
          htmlFor="brand"
          error={formik.errors.brand}
          touched={formik.touched.brand}
        >
          <Input
            id="brand"
            name="brand"
            value={formik.values.brand ?? ""}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Product brand"
          />
        </FormField>

        <FormField
          label="Category"
          htmlFor="category"
          error={formik.errors.category}
          touched={formik.touched.category}
        >
          <Select
            value={formik.values.category || ""}
            onValueChange={(value) => {
              void formik.setFieldValue("category", value);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <div className="flex justify-end gap-2 pt-2">
          <LoadingButton
            type="submit"
            isLoading={isSubmitting || formik.isSubmitting}
            loadingText={mode === "create" ? "Creating..." : "Saving..."}
          >
            {mode === "create" ? "Create Product" : "Save Changes"}
          </LoadingButton>
        </div>
      </form>
    </FormikProvider>
  );
}

export const ProductForm = memo(ProductFormComponent);

export { mapProductToFormValues } from "@/features/products/validation/initial-values";
