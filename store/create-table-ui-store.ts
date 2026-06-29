import type {
  PaginationState,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import { create } from "zustand";

export type TableUiState<TFilters extends Record<string, unknown>> = {
  search: string;
  debouncedSearch: string;
  filters: TFilters;
  pagination: PaginationState;
  sorting: SortingState;
  columnVisibility: VisibilityState;
  rowSelection: RowSelectionState;
  setSearch: (search: string) => void;
  setDebouncedSearch: (search: string) => void;
  setFilters: (filters: Partial<TFilters>) => void;
  setPagination: (
    updater: PaginationState | ((prev: PaginationState) => PaginationState),
  ) => void;
  setSorting: (
    updater: SortingState | ((prev: SortingState) => SortingState),
  ) => void;
  setColumnVisibility: (
    updater: VisibilityState | ((prev: VisibilityState) => VisibilityState),
  ) => void;
  setRowSelection: (
    updater:
      | RowSelectionState
      | ((prev: RowSelectionState) => RowSelectionState),
  ) => void;
  resetTableState: () => void;
};

type CreateTableUiStoreOptions<TFilters extends Record<string, unknown>> = {
  defaultFilters: TFilters;
  defaultPageSize?: number;
};

export function createTableUiStore<TFilters extends Record<string, unknown>>({
  defaultFilters,
  defaultPageSize = 10,
}: CreateTableUiStoreOptions<TFilters>) {
  const initialPagination: PaginationState = {
    pageIndex: 0,
    pageSize: defaultPageSize,
  };

  return create<TableUiState<TFilters>>((set, get) => ({
    search: "",
    debouncedSearch: "",
    filters: defaultFilters,
    pagination: initialPagination,
    sorting: [],
    columnVisibility: {},
    rowSelection: {},

    setSearch: (search) =>
      set({
        search,
        pagination: { ...get().pagination, pageIndex: 0 },
      }),

    setDebouncedSearch: (debouncedSearch) =>
      set({
        debouncedSearch,
        pagination: { ...get().pagination, pageIndex: 0 },
      }),

    setFilters: (filters) =>
      set((state) => ({
        filters: { ...state.filters, ...filters },
        pagination: { ...state.pagination, pageIndex: 0 },
      })),

    setPagination: (updater) =>
      set((state) => ({
        pagination:
          typeof updater === "function" ? updater(state.pagination) : updater,
      })),

    setSorting: (updater) =>
      set((state) => ({
        sorting: typeof updater === "function" ? updater(state.sorting) : updater,
      })),

    setColumnVisibility: (updater) =>
      set((state) => ({
        columnVisibility:
          typeof updater === "function"
            ? updater(state.columnVisibility)
            : updater,
      })),

    setRowSelection: (updater) =>
      set((state) => ({
        rowSelection:
          typeof updater === "function" ? updater(state.rowSelection) : updater,
      })),

    resetTableState: () =>
      set({
        search: "",
        debouncedSearch: "",
        filters: defaultFilters,
        pagination: initialPagination,
        sorting: [],
        rowSelection: {},
      }),
  }));
}
