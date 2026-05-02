import * as z from "zod";

export const baseFormSchema = z.object({
  firstName: z.string().trim().min(1, "名を入力してください").meta({
    label: "名",
    placeholder: "太郎",
  }),
  lastName: z.string().trim().min(1, "姓を入力してください").meta({
    label: "姓",
    placeholder: "山田",
  }),
  email: z.email("有効なメールアドレスを記入してください").meta({
    label: "メールアドレス",
    placeholder: "example@company.com",
  }),
  emailConfirm: z.email().meta({
    label: "再確認 メールアドレス",
  }),
});

export const corporateSchema = z.object({
  type: z.literal("corporate"),
  companyName: z.string().trim().min(1, "会社名を入力してください").meta({
    label: "会社名",
    placeholder: "株式会社 ○○",
  }),
  divisionName: z.string().trim().meta({
    label: "部署名",
    placeholder: "",
  }),
  position: z.string().trim().meta({
    label: "役職名",
    placeholder: "",
  }),
});

export const individualSchema = z.object({
  type: z.literal("individual"),
  businessName: z.string().trim().meta({
    label: "屋号",
    placeholder: "",
  }),
});
