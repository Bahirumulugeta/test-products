"use client";

import { PlusIcon } from "lucide-react";
import { useCallback, useEffect, useMemo } from "react";

import { ExportButton } from "@/components/common/export-button";
import { PageContainer } from "@/components/common/page-container";
import { PageHeader } from "@/components/common/page-header";
import { RefreshButton } from "@/components/common/refresh-button";
import { SearchInput } from "@/components/common/search-input";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { ProductDeleteDialog } from "@/features/products/components/product-delete-dialog";
import { ProductDetailSheet } from "@/features/products/components/product-detail-sheet";
import { ProductDrawer } from "@/features/products/components/product-drawer";
import { useProductColumns } from "@/features/products/components/product-columns";
import { ProductFilters } from "@/features/products/components/product-filters";
import { useProductsListQuery } from "@/features/products/queries";
import {
  useProductPanelStore,
  useProductTableStore,
} from "@/features/products/store/product-ui-store";
import { useDebounce } from "@/hooks/use-debounce";
import { getServerPageCount } from "@/hooks/use-pagination";
import { exportToCsv } from "@/utils/export-csv";

export function ProductsPageContent() {
  const columns = useProductColumns();
  const openCreateDrawer = useProductPanelStore((state) => state.openCreateDrawer);

  const search = useProductTableStore((state) => state.search);
  const setSearch = useProductTableStore((state) => state.setSearch);
  const setDebouncedSearch = useProductTableStore((state) => state.setDebouncedSearch);
  const pagination = useProductTableStore((state) => state.pagination);
  const sorting = useProductTableStore((state) => state.sorting);
  const columnVisibility = useProductTableStore((state) => state.columnVisibility);
  const rowSelection = useProductTableStore((state) => state.rowSelection);
  const setPagination = useProductTableStore((state) => state.setPagination);
  const setSorting = useProductTableStore((state) => state.setSorting);
  const setColumnVisibility = useProductTableStore((state) => state.setColumnVisibility);
  const setRowSelection = useProductTableStore((state) => state.setRowSelection);
  const resetTableState = useProductTableStore((state) => state.resetTableState);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    setDebouncedSearch(debouncedSearch);
  }, [debouncedSearch, setDebouncedSearch]);

  const { data, isLoading, isFetching, refetch } = useProductsListQuery();

  const products = useMemo(() => data?.products ?? [], [data?.products]);
  const total = data?.total ?? 0;
  const serverPageCount = getServerPageCount(total, pagination.pageSize);

  const handleExport = useCallback(() => {
    exportToCsv(products, "products.csv", [
      { key: "id", label: "ID" },
      { key: "title", label: "Title" },
      { key: "brand", label: "Brand" },
      { key: "category", label: "Category" },
      { key: "price", label: "Price" },
      { key: "rating", label: "Rating" },
      { key: "stock", label: "Stock" },
      { key: "description", label: "Description" },
    ]);
  }, [products]);

  return (
    <PageContainer>
      <PageHeader
        title="Products"
        description="List and filter products with server pagination, search, sorting, and CRUD operations via DummyJSON."
        actions={
          <Button onClick={openCreateDrawer}>
            <PlusIcon className="size-4" />
            Create Product
          </Button>
        }
      />

      <DataTable
        data={products}
        columns={columns}
        isLoading={isLoading}
        paginationState={pagination}
        serverPageCount={serverPageCount}
        totalItems={total}
        sorting={sorting}
        columnVisibility={columnVisibility}
        rowSelection={rowSelection}
        onPaginationChange={setPagination}
        onSortingChange={setSorting}
        onColumnVisibilityChange={setColumnVisibility}
        onRowSelectionChange={setRowSelection}
        onRefresh={() => void refetch()}
        onReset={resetTableState}
        toolbarLeft={
          <>
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search products..."
            />
            <ProductFilters />
          </>
        }
        toolbarRight={
          <>
            <RefreshButton
              onRefresh={() => void refetch()}
              isRefreshing={isFetching}
            />
            <ExportButton
              onExport={handleExport}
              disabled={!products.length}
              label="Export Excel"
            />
          </>
        }
        emptyTitle="No products found"
        emptyDescription="Create a new product or adjust your search and filters."
      />

      <ProductDrawer />
      <ProductDetailSheet />
      <ProductDeleteDialog />
    </PageContainer>
  );
}
