"use client";

import { toast } from "sonner";

import { DrawerForm } from "@/components/common/drawer-form";
import { ProductForm } from "@/features/products/components/product-form";
import { mapProductToFormValues } from "@/features/products/validation/initial-values";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "@/features/products/mutations";
import { useProductQuery } from "@/features/products/queries";
import { useProductPanelStore } from "@/features/products/store/product-ui-store";
import { getErrorMessage } from "@/utils/error-message";

export function ProductDrawer() {
  const drawerMode = useProductPanelStore((state) => state.drawerMode);
  const editingProductId = useProductPanelStore((state) => state.editingProductId);
  const closeDrawer = useProductPanelStore((state) => state.closeDrawer);

  const { data: product, isLoading } = useProductQuery(
    drawerMode === "edit" ? editingProductId : null,
  );

  const createMutation = useCreateProductMutation();
  const updateMutation = useUpdateProductMutation();

  const isOpen = drawerMode !== null;
  const isEdit = drawerMode === "edit";

  return (
    <DrawerForm
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeDrawer();
        }
      }}
      title={isEdit ? "Edit Product" : "Create Product"}
      description={
        isEdit
          ? "Update the product details and save your changes."
          : "Fill in the details below to create a new product."
      }
      isLoading={isEdit && isLoading}
    >
      {isOpen && (!isEdit || product) ? (
        <ProductForm
          mode={isEdit ? "edit" : "create"}
          initialData={isEdit && product ? mapProductToFormValues(product) : undefined}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={async (values) => {
            try {
              if (isEdit && editingProductId) {
                await updateMutation.mutateAsync({
                  id: editingProductId,
                  ...values,
                });
                toast.success("Product updated successfully");
              } else {
                await createMutation.mutateAsync(values);
                toast.success("Product created successfully");
              }
              closeDrawer();
            } catch (error) {
              toast.error(getErrorMessage(error, "Failed to save product"));
            }
          }}
        />
      ) : null}
    </DrawerForm>
  );
}
