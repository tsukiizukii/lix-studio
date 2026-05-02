import { withFieldGroup } from "@/hooks/form";
import { Badge } from "@workspace/ui/components/badge";
import {
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@workspace/ui/components/field";
import { SquareUserRound } from "lucide-react";

export const FieldGroupFullName = withFieldGroup({
  defaultValues: {
    firstName: "",
    lastName: "",
  },

  props: {
    title: "",
  },

  render: function Render({ group, title }) {
    return (
      <FieldSet>
        <FieldLegend className="flex w-full items-center justify-between data-[variant=legend]:text-sm">
          <span className="flex items-center gap-1">
            <SquareUserRound size={20} strokeWidth={1.5} />
            {title}
          </span>

          <Badge variant="destructive" className="mr-1">
            必須
          </Badge>
          {/* {required ? (
          ) : (
            <Badge variant="secondary" className="mr-1 border-border">
              任意
            </Badge>
          )} */}
        </FieldLegend>
        <FieldGroup className="flex flex-row gap-4">
          <group.AppField name="lastName">
            {(field) => (
              <field.NameField
                label="姓"
                placeholder="山田"
                autoComplete="family-name"
              />
            )}
          </group.AppField>
          <group.AppField name="firstName">
            {(field) => (
              <field.NameField
                label="名"
                placeholder="太郎"
                autoComplete="given-name"
              />
            )}
          </group.AppField>
        </FieldGroup>
      </FieldSet>
    );
  },
});

// export default FiledGroupFullName;
