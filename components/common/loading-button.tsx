import { Loader2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LoadingButtonProps = React.ComponentProps<typeof Button> & {
  isLoading?: boolean;
  loadingText?: string;
};

export function LoadingButton({
  isLoading = false,
  loadingText = "Saving...",
  disabled,
  children,
  className,
  ...props
}: LoadingButtonProps) {
  return (
    <Button disabled={disabled || isLoading} className={cn(className)} {...props}>
      {isLoading ? (
        <>
          <Loader2Icon className="size-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
