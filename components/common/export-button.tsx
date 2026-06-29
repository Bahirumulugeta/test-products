"use client";

import { DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type ExportButtonProps = {
  onExport: () => void;
  disabled?: boolean;
  label?: string;
};

export function ExportButton({
  onExport,
  disabled = false,
  label = "Export CSV",
}: ExportButtonProps) {
  return (
    <Button variant="outline" size="sm" onClick={onExport} disabled={disabled}>
      <DownloadIcon className="size-4" />
      {label}
    </Button>
  );
}
