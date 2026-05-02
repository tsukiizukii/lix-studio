import { useFormContext } from "@/hooks/form-context";
import { Button } from "@workspace/ui/components/button";

type CancelButtonProps = {
  label: string;
};

export function CancelButton({ label }: CancelButtonProps) {
  const form = useFormContext();
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={() => form.reset()}
        >
          {label}
        </Button>
      )}
    </form.Subscribe>
  );
}
