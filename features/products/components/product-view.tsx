"use client";

import { StatusBadge } from "@/components/common/status-badge";
import { Separator } from "@/components/ui/separator";
import type { Product } from "@/features/products/types";

type ProductViewProps = {
  product: Product;
};

export function ProductView({ product }: ProductViewProps) {
  return (
    <div className="space-y-6">
      {product.thumbnail ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-40 w-full rounded-lg object-cover"
        />
      ) : null}

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <StatusBadge label={product.brand} variant="outline" />
          <StatusBadge label={product.category} />
          <span>•</span>
          <span>${product.price.toFixed(2)}</span>
          <span>•</span>
          <span>{product.rating.toFixed(1)} rating</span>
          <span>•</span>
          <span>{product.stock} in stock</span>
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Description</h4>
        <p className="whitespace-pre-wrap text-sm leading-6">{product.description}</p>
      </div>

      {product.discountPercentage > 0 ? (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Discount</h4>
          <p className="text-sm">{product.discountPercentage}% off</p>
        </div>
      ) : null}
    </div>
  );
}
