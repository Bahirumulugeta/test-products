"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProductTableStore } from "@/features/products/store/product-ui-store";

export function ProductFilters() {
  const filters = useProductTableStore((state) => state.filters);
  const setFilters = useProductTableStore((state) => state.setFilters);

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="space-y-2">
        <Label htmlFor="category-filter">Category</Label>
        <Input
          id="category-filter"
          value={filters.category}
          onChange={(event) => setFilters({ category: event.target.value })}
          placeholder="Filter by category"
          className="w-40"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="brand-filter">Brand</Label>
        <Input
          id="brand-filter"
          value={filters.brand}
          onChange={(event) => setFilters({ brand: event.target.value })}
          placeholder="Filter by brand"
          className="w-40"
        />
      </div>
    </div>
  );
}
