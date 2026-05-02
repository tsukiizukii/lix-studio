import { useFormContext } from "@/hooks/form-context";
import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";

type ConfirmButtonProps = {
  icon?: React.ReactNode;
  label: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
};

export function ConfirmDialog({
  icon,
  label,
  title,
  description,
  children,
}: ConfirmButtonProps) {
  const form = useFormContext();
  return (
    <Dialog>
      <form.Subscribe
        selector={(state) => [
          state.canSubmit,
          state.isPristine,
          state.isSubmitting,
        ]}
      >
        {([canSubmit, isSubmitting]) => (
          <DialogTrigger asChild>
            <Button>
              {icon}
              {label}
            </Button>
          </DialogTrigger>
        )}
      </form.Subscribe>

      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{title || "入力確認"}</DialogTitle>
          <DialogDescription>
            {description || "入力内容を確認して下さい。"}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button type="button" variant="outline" className="flex-1">
              修正する
            </Button>
          </DialogClose>
          {children}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
