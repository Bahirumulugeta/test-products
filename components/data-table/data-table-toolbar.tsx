"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DataTableToolbarProps = {
  toolbarLeft?: ReactNode;
  toolbarRight?: ReactNode;
  className?: string;
};

export function DataTableToolbar({
  toolbarLeft,
  toolbarRight,
  className,
}: DataTableToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-1 flex-wrap items-center gap-2">{toolbarLeft}</div>
      <div className="flex flex-wrap items-center gap-2">{toolbarRight}</div>
    </div>
  );
}
