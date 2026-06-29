export function sortCollection<T extends Record<string, unknown>>(
  items: T[],
  sortBy?: string,
  order: "asc" | "desc" = "asc",
): T[] {
  if (!sortBy) {
    return items;
  }

  return [...items].sort((left, right) => {
    const leftValue = left[sortBy];
    const rightValue = right[sortBy];

    if (leftValue === rightValue) {
      return 0;
    }

    if (leftValue === null || leftValue === undefined) {
      return 1;
    }

    if (rightValue === null || rightValue === undefined) {
      return -1;
    }

    const comparison =
      typeof leftValue === "number" && typeof rightValue === "number"
        ? leftValue - rightValue
        : String(leftValue).localeCompare(String(rightValue));

    return order === "asc" ? comparison : -comparison;
  });
}

export function filterByCategory<T extends { category?: string }>(
  items: T[],
  category?: string,
): T[] {
  if (!category?.trim()) {
    return items;
  }

  const normalizedCategory = category.trim().toLowerCase();
  return items.filter((item) =>
    item.category?.toLowerCase().includes(normalizedCategory),
  );
}

export function filterByBrand<T extends { brand?: string }>(
  items: T[],
  brand?: string,
): T[] {
  if (!brand?.trim()) {
    return items;
  }

  const normalizedBrand = brand.trim().toLowerCase();
  return items.filter((item) =>
    item.brand?.toLowerCase().includes(normalizedBrand),
  );
}
