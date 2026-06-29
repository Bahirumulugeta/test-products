"use client";

import { toast } from "sonner";

import { DeleteDialog } from "@/components/common/delete-dialog";
import { useDeleteProductMutation } from "@/features/products/mutations";
import { useProductPanelStore } from "@/features/products/store/product-ui-store";
import { getErrorMessage } from "@/utils/error-message";

export function ProductDeleteDialog() {
  const deleteProductId = useProductPanelStore((state) => state.deleteProductId);
  const closeDeleteDialog = useProductPanelStore((state) => state.closeDeleteDialog);

  const deleteMutation = useDeleteProductMutation();

  return (
    <DeleteDialog
      open={deleteProductId !== null}
      onOpenChange={(open) => {
        if (!open) {
          closeDeleteDialog();
        }
      }}
      title="Delete product"
      description="This will permanently remove the product. This action cannot be undone."
      isLoading={deleteMutation.isPending}
      onConfirm={async () => {
        if (!deleteProductId) {
          return;
        }

        try {
          await deleteMutation.mutateAsync(deleteProductId);
          toast.success("Product deleted successfully");
          closeDeleteDialog();
        } catch (error) {
          toast.error(getErrorMessage(error, "Failed to delete product"));
        }
      }}
    />
  );
}
