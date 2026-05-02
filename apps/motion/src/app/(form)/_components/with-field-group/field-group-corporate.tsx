import { withFieldGroup } from "@/hooks/form";
import { FieldGroup } from "@workspace/ui/components/field";
import { Building } from "lucide-react";

export const FieldGroupCorporate = withFieldGroup({
  defaultValues: {
    companyName: "",
    divisionName: "",
    position: "",
  },

  render: function Render({ group }) {
    return (
      <FieldGroup>
        <group.AppField name="companyName">
          {(field) => (
            <field.TextField
              icon={<Building size={20} strokeWidth={1.5} />}
              label="会社名"
              placeholder="太郎"
              autoComplete="organization"
            />
          )}
        </group.AppField>

        <group.AppField name="divisionName">
          {(field) => (
            <field.TextField
              icon={<Building size={20} strokeWidth={1.5} />}
              label="部署名"
              required={false}
            />
          )}
        </group.AppField>

        <group.AppField name="position">
          {(field) => (
            <field.TextField
              icon={<Building size={20} strokeWidth={1.5} />}
              label="役職名"
              required={false}
              autoComplete="organization-title"
            />
          )}
        </group.AppField>
      </FieldGroup>
    );
  },
});
