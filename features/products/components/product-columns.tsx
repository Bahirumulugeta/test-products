"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useMemo } from "react";

import { DataTableColumnHeader } from "@/components/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/features/products/types";
import { useProductPanelStore } from "@/features/products/store/product-ui-store";

export function useProductColumns() {
  const openDetailSheet = useProductPanelStore((state) => state.openDetailSheet);
  const openEditDrawer = useProductPanelStore((state) => state.openEditDrawer);
  const openDeleteDialog = useProductPanelStore((state) => state.openDeleteDialog);

  return useMemo<ColumnDef<Product>[]>(
    () => [
      {
        accessorKey: "title",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Title" />
        ),
        cell: ({ row }) => (
          <div className="max-w-md truncate font-medium">{row.original.title}</div>
        ),
      },
      {
        accessorKey: "brand",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Brand" />
        ),
        cell: ({ row }) => (
          <StatusBadge label={row.original.brand || "—"} variant="outline" />
        ),
      },
      {
        accessorKey: "category",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Category" />
        ),
        cell: ({ row }) => (
          <StatusBadge label={row.original.category || "—"} />
        ),
      },
      {
        accessorKey: "price",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Price" />
        ),
        cell: ({ row }) => `$${row.original.price.toFixed(2)}`,
      },
      {
        accessorKey: "rating",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Rating" />
        ),
        cell: ({ row }) => row.original.rating.toFixed(1),
      },
      {
        accessorKey: "stock",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title="Stock" />
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        enableHiding: false,
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => openDetailSheet(row.original.id)}
              aria-label="View product"
            >
              <EyeIcon className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => openEditDrawer(row.original.id)}
              aria-label="Edit product"
            >
              <PencilIcon className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => openDeleteDialog(row.original.id)}
              aria-label="Delete product"
            >
              <Trash2Icon className="size-4 text-destructive" />
            </Button>
          </div>
        ),
      },
    ],
    [openDeleteDialog, openDetailSheet, openEditDrawer],
  );
}
