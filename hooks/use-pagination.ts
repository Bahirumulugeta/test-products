import type { PaginationState } from "@tanstack/react-table";

export function getSkipFromPagination(pagination: PaginationState): number {
  return pagination.pageIndex * pagination.pageSize;
}

export function getServerPageCount(
  total: number,
  pageSize: number,
): number {
  return Math.max(1, Math.ceil(total / pageSize));
}

export function resetPaginationPage(
  pagination: PaginationState,
): PaginationState {
  return { ...pagination, pageIndex: 0 };
}
