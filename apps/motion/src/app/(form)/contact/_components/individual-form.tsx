"use client";

import {
  FieldGroupEmail,
  FieldGroupFullName,
  FieldGroupIndividual,
  FieldGroupMessage,
} from "@/app/(form)/_components/with-field-group";
import { useAppForm } from "@/hooks/form";
import {
  createContactFormDefaultValues,
  individualFormSchema,
} from "@/schemas/form/contact";

import {
  Field,
  FieldGroup,
  FieldSeparator,
} from "@workspace/ui/components/field";
import { Gavel, RotateCcw, Send } from "lucide-react";

import * as React from "react";
import { toast } from "sonner";

export default function IndividualForm() {
  const form = useAppForm({
    defaultValues: createContactFormDefaultValues("individual"),
    validators: {
      onSubmit: individualFormSchema,
    },
    onSubmit: async ({ value }) => {
      toast("You submitted the following values:", {
        description: (
          <pre className="bg-code mt-2 w-[320px] overflow-x-auto rounded-md p-4 text-black">
            <code>{JSON.stringify(value, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "calc(var(--radius)  + 4px)",
        } as React.CSSProperties,
      });
    },
  });

  console.log(form.state.values);
  return (
    <form
      id="contact"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup className="mb-4">
        <FieldGroupIndividual
          form={form}
          fields={{
            businessName: "businessName",
          }}
        />
        <FieldSeparator />

        <FieldGroupFullName
          form={form}
          title="氏名"
          fields={{
            lastName: "lastName",
            firstName: "firstName",
          }}
        />
        <FieldSeparator />

        <FieldGroupEmail
          form={form}
          fields={{
            email: "email",
            emailConfirm: "emailConfirm",
          }}
        />
        <FieldSeparator />

        <FieldGroupMessage
          form={form}
          fields={{
            subject: "subject",
            message: "message",
          }}
        />
      </FieldGroup>

      <form.AppForm>
        <Field orientation="horizontal">
          <form.ResetButton
            icon={<RotateCcw size={20} strokeWidth={1.5} />}
            label="リセット"
          />
          <form.ConfirmDialog
            label="確認する"
            icon={<Gavel size={20} strokeWidth={1.5} />}
          >
            <form.SubmitButton
              label="送信する"
              id="contact"
              icon={<Send size={20} strokeWidth={1.5} />}
            />
          </form.ConfirmDialog>
        </Field>
      </form.AppForm>
    </form>
  );
}
