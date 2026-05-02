import { useFieldContext } from "@/hooks/form-context";
import { Badge } from "@workspace/ui/components/badge";
import { Field, FieldError, FieldLabel } from "@workspace/ui/components/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import * as React from "react";

type Option = {
  label: string;
  value: string;
};

type OptionGroup = {
  label: string;
  items: Option[];
};

type SelectFieldProps = {
  icon?: React.ReactNode;
  label: string;
  placeholder?: string;
  required?: boolean;
  items?: Option[] | OptionGroup[];
};

function isOptionGroupArray(
  items: Option[] | OptionGroup[],
): items is OptionGroup[] {
  return items.length > 0 && "items" in items[0];
}

export function SelectField({
  icon,
  label,
  placeholder = "- 選択 -",
  required = false,
  items = [],
}: SelectFieldProps) {
  const field = useFieldContext<string>();

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  const renderItems = () => {
    if (items.length === 0) return null;

    if (isOptionGroupArray(items)) {
      return items.map((group, groupIndex) => (
        <React.Fragment key={group.label}>
          {groupIndex > 0 && <SelectSeparator />}

          <SelectGroup>
            <SelectLabel>{group.label}</SelectLabel>

            {group.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </React.Fragment>
      ));
    }

    return (
      <SelectGroup>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectGroup>
    );
  };

  return (
    <Field data-invalid={isInvalid} className="w-fit">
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

      <Select
        name={field.name}
        value={field.state.value}
        onValueChange={field.handleChange}
      >
        <SelectTrigger
          id={field.name}
          className="w-full min-w-48"
          onBlur={field.handleBlur}
          aria-invalid={isInvalid}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>{renderItems()}</SelectContent>
      </Select>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
