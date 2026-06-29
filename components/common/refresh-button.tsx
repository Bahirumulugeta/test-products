"use client";

import { RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type RefreshButtonProps = {
  onRefresh: () => void;
  isRefreshing?: boolean;
  label?: string;
};

export function RefreshButton({
  onRefresh,
  isRefreshing = false,
  label = "Refresh",
}: RefreshButtonProps) {
  return (
    <Button variant="outline" size="sm" onClick={onRefresh} disabled={isRefreshing}>
      <RefreshCwIcon className={cn("size-4", isRefreshing && "animate-spin")} />
      {label}
    </Button>
  );
}
