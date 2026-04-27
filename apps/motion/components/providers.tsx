"use client";

import { Toaster } from "@workspace/ui/components/sonner";
import * as React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
