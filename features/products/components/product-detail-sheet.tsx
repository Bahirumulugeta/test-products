"use client";

import { DetailSheet } from "@/components/common/detail-sheet";
import { ProductView } from "@/features/products/components/product-view";
import { useProductQuery } from "@/features/products/queries";
import { useProductPanelStore } from "@/features/products/store/product-ui-store";

export function ProductDetailSheet() {
  const detailProductId = useProductPanelStore((state) => state.detailProductId);
  const closeDetailSheet = useProductPanelStore((state) => state.closeDetailSheet);

  const { data: product, isLoading } = useProductQuery(detailProductId);

  return (
    <DetailSheet
      open={detailProductId !== null}
      onOpenChange={(open) => {
        if (!open) {
          closeDetailSheet();
        }
      }}
      title={product?.title ?? "Product Details"}
      description="Review the full product information and metadata."
      isLoading={isLoading}
    >
      {product ? <ProductView product={product} /> : null}
    </DetailSheet>
  );
}
