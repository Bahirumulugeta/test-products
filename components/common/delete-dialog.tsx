import { ConfirmDialog } from "@/components/common/confirm-dialog";

type DeleteDialogProps = {
  open: boolean;
  title?: string;
  description?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
};

export function DeleteDialog({
  open,
  title = "Delete item",
  description = "This action cannot be undone. Are you sure you want to continue?",
  isLoading = false,
  onConfirm,
  onOpenChange,
}: DeleteDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      title={title}
      description={description}
      confirmLabel="Delete"
      isLoading={isLoading}
      destructive
      onConfirm={onConfirm}
      onOpenChange={onOpenChange}
    />
  );
}
