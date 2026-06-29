import * as Yup from "yup";

export const productValidationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters")
    .required("Title is required"),
  description: Yup.string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .required("Description is required"),
  price: Yup.number()
    .typeError("Price is required")
    .moreThan(0, "Price must be greater than 0")
    .required("Price is required"),
  brand: Yup.string().trim().optional(),
  category: Yup.string().trim().optional(),
});

export type ProductFormValues = Yup.InferType<typeof productValidationSchema>;
