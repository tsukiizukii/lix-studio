import { useFieldContext } from "@/hooks/form-context";
import { Badge } from "@workspace/ui/components/badge";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";

type RadioFieldProps = {
  icon?: React.ReactNode;
  label: string;
  placeholder?: string;
  required?: boolean;
};

export function RadioField({
  icon,
  label,
  placeholder,
  required = true,
}: RadioFieldProps) {
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={field.name} className="justify-between">
        <span className="flex items-center gap-1">
          {icon}
          {label}
        </span>

        {required ? (
          <Badge variant="destructive" className="mr-1">
            必須
          </Badge>
        ) : (
          <Badge variant="secondary" className="mr-1 border-border">
            任意
          </Badge>
        )}
      </FieldLabel>

      <Input
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid}
        placeholder={placeholder}
        autoComplete="off"
      />

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
