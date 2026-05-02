import { useFieldContext } from "@/hooks/form-context";
import { Field, FieldError } from "@workspace/ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@workspace/ui/components/input-group";

type NameFieldProps = {
  label: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: React.InputHTMLAttributes<HTMLInputElement>["autoComplete"];
};

export function NameField({
  label,
  placeholder,
  required = true,
  autoComplete = "off",
}: NameFieldProps) {
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field data-invalid={isInvalid}>
      <InputGroup>
        <InputGroupInput
          type="text"
          autoComplete={autoComplete}
          id={field.name}
          name={field.name}
          value={field.state.value}
          placeholder={placeholder}
          aria-required={required}
          aria-invalid={isInvalid}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
        />
        <InputGroupAddon>{label}</InputGroupAddon>
      </InputGroup>

      {isInvalid && (
        <FieldError errors={field.state.meta.errors} className="text-xs" />
      )}
    </Field>
  );
}
