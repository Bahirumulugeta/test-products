"use client";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type OnChangeFn,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { Columns3Icon } from "lucide-react";
import { memo, useMemo } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { LoadingTable } from "@/components/common/loading-table";
import { DataTablePagination } from "@/components/data-table/data-table-pagination";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type DataTableProps<TData, TValue> = {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  isLoading?: boolean;
  toolbarLeft?: React.ReactNode;
  toolbarRight?: React.ReactNode;
  paginationState: PaginationState;
  serverPageCount: number;
  totalItems?: number;
  sorting?: SortingState;
  columnVisibility?: VisibilityState;
  rowSelection?: RowSelectionState;
  enableRowSelection?: boolean;
  onPaginationChange: OnChangeFn<PaginationState>;
  onSortingChange?: OnChangeFn<SortingState>;
  onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  onRefresh?: () => void;
  onReset?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
};

function DataTableComponent<TData, TValue>({
  data,
  columns,
  isLoading = false,
  toolbarLeft,
  toolbarRight,
  paginationState,
  serverPageCount,
  totalItems,
  sorting = [],
  columnVisibility = {},
  rowSelection = {},
  enableRowSelection = true,
  onPaginationChange,
  onSortingChange,
  onColumnVisibilityChange,
  onRowSelectionChange,
  onReset,
  emptyTitle,
  emptyDescription,
  className,
}: DataTableProps<TData, TValue>) {
  const selectionColumn = useMemo<ColumnDef<TData, unknown>>(
    () => ({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all rows"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
      size: 40,
    }),
    [],
  );

  const resolvedColumns = useMemo(
    () => (enableRowSelection ? [selectionColumn, ...columns] : columns),
    [columns, enableRowSelection, selectionColumn],
  );

  const table = useReactTable({
    data,
    columns: resolvedColumns,
    pageCount: serverPageCount,
    state: {
      pagination: paginationState,
      sorting,
      columnVisibility,
      rowSelection,
    },
    enableRowSelection,
    manualPagination: true,
    manualSorting: true,
    onPaginationChange,
    onSortingChange,
    onColumnVisibilityChange,
    onRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
  });

  const columnToggle = (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        <Columns3Icon className="size-4" />
        Columns
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {table
          .getAllColumns()
          .filter((column) => column.getCanHide())
          .map((column) => (
            <DropdownMenuCheckboxItem
              key={column.id}
              checked={column.getIsVisible()}
              onCheckedChange={(value) => column.toggleVisibility(!!value)}
            >
              {column.id}
            </DropdownMenuCheckboxItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const toolbar = (
    <DataTableToolbar
      toolbarLeft={toolbarLeft}
      toolbarRight={
        <>
          {toolbarRight}
          {columnToggle}
          {onReset ? (
            <Button variant="outline" size="sm" onClick={onReset}>
              Reset
            </Button>
          ) : null}
        </>
      }
    />
  );

  if (isLoading) {
    return (
      <div className={cn("space-y-4", className)}>
        {toolbar}
        <LoadingTable columns={resolvedColumns.length} />
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {toolbar}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      header.column.id === "actions" &&
                        "sticky right-0 z-10 bg-card shadow-[-8px_0_12px_-8px_rgba(0,0,0,0.25)]",
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        cell.column.id === "actions" &&
                          "sticky right-0 z-10 bg-card shadow-[-8px_0_12px_-8px_rgba(0,0,0,0.25)]",
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={resolvedColumns.length} className="p-0">
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination
        table={table}
        serverPageCount={serverPageCount}
        totalItems={totalItems}
      />
    </div>
  );
}

export const DataTable = memo(DataTableComponent) as typeof DataTableComponent;
