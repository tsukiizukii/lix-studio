import {
  EmailConfirmField,
  EmailField,
  NameField,
  RadioField,
  SelectField,
  TextareaField,
  TextField,
} from "@/app/(form)/_components/filed-components";
import {
  CancelButton,
  ConfirmDialog,
  ResetButton,
  SubmitButton,
} from "@/app/(form)/_components/form-components";
import { fieldContext, formContext } from "@/hooks/form-context";
import { createFormHook } from "@tanstack/react-form";

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldComponents: {
    TextareaField,
    TextField,
    SelectField,
    RadioField,
    NameField,
    EmailField,
    EmailConfirmField,
  },
  formComponents: {
    CancelButton,
    ConfirmDialog,
    ResetButton,
    SubmitButton,
  },
  fieldContext,
  formContext,
});
