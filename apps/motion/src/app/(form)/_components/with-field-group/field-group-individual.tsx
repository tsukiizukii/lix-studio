import { withFieldGroup } from "@/hooks/form";
import { FieldGroup } from "@workspace/ui/components/field";
import { Building } from "lucide-react";

export const FieldGroupIndividual = withFieldGroup({
  defaultValues: {
    businessName: "",
  },

  render: function Render({ group }) {
    return (
      <FieldGroup>
        <group.AppField name="businessName">
          {(field) => (
            <field.TextField
              icon={<Building size={20} strokeWidth={1.5} />}
              label="屋号"
              placeholder="太郎"
              required={false}
            />
          )}
        </group.AppField>
      </FieldGroup>
    );
  },
});
