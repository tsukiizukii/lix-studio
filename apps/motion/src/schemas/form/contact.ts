import * as z from "zod";
import { baseFormSchema, corporateSchema, individualSchema } from "./base";

const commonFields = {
  subject: z.string().meta({
    label: "内容",
    placeholder: "",
  }),
  message: z
    .string()
    .min(20, "20文字以上で記入して下さい")
    .max(300, "300文字以内で記入して下さい")
    .meta({
      label: "内容",
      placeholder: "",
    }),
};

export const corporateFormSchema = z.object({
  ...commonFields,
  ...baseFormSchema.shape,
  ...corporateSchema.shape,
});

export const individualFormSchema = z.object({
  ...commonFields,
  ...baseFormSchema.shape,
  ...individualSchema.shape,
});

// typeごとにスキーマを定義
const schemas = {
  corporate: corporateFormSchema,
  individual: individualFormSchema,
};

// union
export const contactFormSchema = z.discriminatedUnion("type", [
  schemas.corporate,
  schemas.individual,
]);

type ContactFormValues = z.infer<typeof contactFormSchema>;

// defaultも同じ構造で持つ
const defaultValuesMap: {
  [K in keyof typeof schemas]: z.infer<(typeof schemas)[K]>;
} = {
  corporate: {
    type: "corporate",
    companyName: "",
    divisionName: "",
    position: "",
    firstName: "",
    lastName: "",
    email: "",
    emailConfirm: "",
    subject: "",
    message: "",
  },
  individual: {
    type: "individual",
    businessName: "",
    firstName: "",
    lastName: "",
    email: "",
    emailConfirm: "",
    subject: "",
    message: "",
  },
};

// 関数はただのlookupにする
export const createContactFormDefaultValues = <T extends keyof typeof schemas>(
  type: T,
): (typeof defaultValuesMap)[T] => {
  return defaultValuesMap[type];
};
