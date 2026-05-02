import { useFormContext } from "@/hooks/form-context";
import { Button } from "@workspace/ui/components/button";

type SubmitButtonProps = {
  icon?: React.ReactNode;
  label: string;
  id: string;
};

export function SubmitButton({ icon, label, id }: SubmitButtonProps) {
  const form = useFormContext();

  // disabled={!canSubmit || isPristine}
  return (
    <form.Subscribe
      selector={(state) => [
        state.canSubmit,
        state.isPristine,
        state.isSubmitting,
      ]}
      children={([canSubmit, isPristine, isSubmitting]) => (
        <Button type="submit" form={id} className="w-full flex-1">
          {icon} {isSubmitting ? "..." : label}
        </Button>
      )}
    />
  );
}
