import { useFormContext } from "@/hooks/form-context";
import { Button } from "@workspace/ui/components/button";

type ResetButtonProps = {
  icon?: React.ReactNode;
  label: string;
};

export function ResetButton({ icon, label }: ResetButtonProps) {
  const form = useFormContext();
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          type="reset"
          variant="outline"
          disabled={isSubmitting}
          onClick={(e) => {
            e.preventDefault();
            form.reset();
          }}
        >
          {icon}
          {label}
        </Button>
      )}
    </form.Subscribe>
  );
}
