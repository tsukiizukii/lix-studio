import { withFieldGroup } from "@/hooks/form";
import { FieldGroup } from "@workspace/ui/components/field";
import { ClipboardPenLine, ListCheck } from "lucide-react";

export const FieldGroupMessage = withFieldGroup({
  defaultValues: {
    subject: "",
    message: "",
  },

  render: function Render({ group }) {
    return (
      <FieldGroup>
        <group.AppField name="subject">
          {(field) => (
            <field.SelectField
              icon={<ListCheck size={20} strokeWidth={1.5} />}
              label="お問合せ種別"
              placeholder="選択"
              items={[
                {
                  label: "料金について",
                  value: "price",
                },
                {
                  label: "プランについて",
                  value: "plan",
                },
                {
                  label: "動画について",
                  value: "movie",
                },
              ]}
            />
          )}
        </group.AppField>

        <group.AppField name="message">
          {(field) => (
            <field.TextareaField
              icon={<ClipboardPenLine size={20} strokeWidth={1.5} />}
              label="お問合せ内容"
            />
          )}
        </group.AppField>
      </FieldGroup>
    );
  },
});
