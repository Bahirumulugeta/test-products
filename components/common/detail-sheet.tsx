"use client";

import type { ReactNode } from "react";

import { LoadingSpinner } from "@/components/common/loading-spinner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type DetailSheetProps = {
  open: boolean;
  title: string;
  description?: string;
  isLoading?: boolean;
  children: ReactNode;
  onOpenChange: (open: boolean) => void;
};

export function DetailSheet({
  open,
  title,
  description,
  isLoading = false,
  children,
  onOpenChange,
}: DetailSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description ? <SheetDescription>{description}</SheetDescription> : null}
        </SheetHeader>
        <div className="px-4 pb-6">
          {isLoading ? (
            <div className="flex min-h-40 items-center justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            children
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
