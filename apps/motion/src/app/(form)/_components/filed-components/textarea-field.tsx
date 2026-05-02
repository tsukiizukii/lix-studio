import { useFieldContext } from "@/hooks/form-context";
import { Badge } from "@workspace/ui/components/badge";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@workspace/ui/components/input-group";

type TextareaFieldProps = {
  icon?: React.ReactNode;
  label: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  description?: string;
  maxLength?: number;
};

export function TextareaField({
  icon,
  label,
  placeholder,
  rows = 11,
  required = true,
  description,
  maxLength = 300,
}: TextareaFieldProps) {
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
      <InputGroup>
        <InputGroupTextarea
          id={field.name}
          name={field.name}
          value={field.state.value}
          placeholder={placeholder}
          rows={rows}
          maxLength={maxLength}
          aria-invalid={isInvalid}
          aria-required={required}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          className="min-h-none resize-none"
        />
        <InputGroupAddon align="block-end">
          <InputGroupText className="tabular-nums">
            {field.state.value.length}/{maxLength}
          </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>{description}</FieldDescription>
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
