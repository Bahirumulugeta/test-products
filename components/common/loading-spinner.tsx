import { Loader2Icon } from "lucide-react";

import { cn } from "@/lib/utils";

type LoadingSpinnerProps = {
  className?: string;
  label?: string;
};

export function LoadingSpinner({
  className,
  label = "Loading",
}: LoadingSpinnerProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <Loader2Icon className="size-4 animate-spin text-muted-foreground" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
