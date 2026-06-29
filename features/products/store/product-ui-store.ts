import { create } from "zustand";

import { createTableUiStore } from "@/store/create-table-ui-store";

export type ProductDrawerMode = "create" | "edit" | null;

export type ProductTableFilters = {
  category: string;
  brand: string;
};

const defaultProductFilters: ProductTableFilters = {
  category: "",
  brand: "",
};

export const useProductTableStore = createTableUiStore<ProductTableFilters>({
  defaultFilters: defaultProductFilters,
  defaultPageSize: 10,
});

type ProductPanelState = {
  drawerMode: ProductDrawerMode;
  editingProductId: number | null;
  detailProductId: number | null;
  deleteProductId: number | null;
  openCreateDrawer: () => void;
  openEditDrawer: (id: number) => void;
  closeDrawer: () => void;
  openDetailSheet: (id: number) => void;
  closeDetailSheet: () => void;
  openDeleteDialog: (id: number) => void;
  closeDeleteDialog: () => void;
};

export const useProductPanelStore = create<ProductPanelState>((set) => ({
  drawerMode: null,
  editingProductId: null,
  detailProductId: null,
  deleteProductId: null,
  openCreateDrawer: () => set({ drawerMode: "create", editingProductId: null }),
  openEditDrawer: (id) => set({ drawerMode: "edit", editingProductId: id }),
  closeDrawer: () => set({ drawerMode: null, editingProductId: null }),
  openDetailSheet: (id) => set({ detailProductId: id }),
  closeDetailSheet: () => set({ detailProductId: null }),
  openDeleteDialog: (id) => set({ deleteProductId: id }),
  closeDeleteDialog: () => set({ deleteProductId: null }),
}));
