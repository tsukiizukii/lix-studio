"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import CorporateForm from "./_components/corporate-form";
import IndividualForm from "./_components/individual-form";

const TYPES = ["corporate", "individual"] as const;

export default function ContactFormPage() {
  const [type, setType] = useQueryState(
    "type",
    parseAsStringLiteral(TYPES).withDefault("corporate"),
  );

  return (
    <Tabs
      value={type}
      className="w-full gap-6"
      onValueChange={(value) => {
        const newType = value as (typeof TYPES)[number];
        setType(newType);
      }}
    >
      <div className="sticky top-0 z-10 w-full border-b bg-background px-4">
        <div className="mx-auto flex max-w-lg flex-col gap-6 pt-6">
          <FormTitle />

          <TabsList className="w-full max-w-lg gap-0 rounded-b-none border-none p-0">
            <TabsTrigger value="corporate" className="rounded-b-none">
              法人の方
            </TabsTrigger>
            <TabsTrigger value="individual" className="rounded-b-none">
              個人・個人事業主の方
            </TabsTrigger>
          </TabsList>
        </div>
      </div>

      <div className="px-6 pb-12">
        <TabsContent value="corporate" className="mx-auto w-full max-w-lg">
          <CorporateForm />
        </TabsContent>

        <TabsContent value="individual" className="mx-auto w-full max-w-lg">
          <IndividualForm />
        </TabsContent>
      </div>
    </Tabs>
  );
}

function FormTitle() {
  return (
    <hgroup>
      <h1 className="text-4xl font-semibold">Contact Form</h1>
      <p className="pl-1 text-sm text-muted-foreground">
        Please fill out the form below and we will get back to you as soon as
        possible.
      </p>
    </hgroup>
  );
}
