import { withFieldGroup } from "@/hooks/form";
import { FieldGroup } from "@workspace/ui/components/field";
import { Mail, MailCheck } from "lucide-react";

export const FieldGroupEmail = withFieldGroup({
  defaultValues: {
    email: "",
    emailConfirm: "",
  },

  render: function Render({ group }) {
    return (
      <FieldGroup>
        <group.AppField name="email">
          {(field) => (
            <field.EmailField
              icon={<Mail size={20} strokeWidth={1.5} />}
              label="メールアドレス"
              placeholder="太郎"
            />
          )}
        </group.AppField>

        <group.AppField name="emailConfirm">
          {(field) => (
            <field.EmailConfirmField
              icon={<MailCheck size={20} strokeWidth={1.5} />}
              label="再確認メールアドレス"
              placeholder="山田"
            />
          )}
        </group.AppField>
      </FieldGroup>
    );
  },
});
