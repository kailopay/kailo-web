"use client";

import * as React from "react";
import {
  Sheet as SheetRoot,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/dashboard/ui/sheet";
import { cn } from "@/lib/dashboard/utils";

function DashboardSheet({
  open,
  onOpenChange,
  children,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <SheetRoot open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="h-full w-full gap-0 border-l border-[#e6e6e6] bg-white p-0 shadow-[0_12px_40px_rgba(15,15,20,0.12)] sm:max-w-[540px]"
      >
        {children}
      </SheetContent>
    </SheetRoot>
  );
}

function Title({ className, ...props }: React.ComponentProps<typeof SheetTitle>) {
  return (
    <SheetTitle
      className={cn("text-[15px] font-semibold tracking-[-0.01em] text-neutral-950", className)}
      {...props}
    />
  );
}

function Description({ className, ...props }: React.ComponentProps<typeof SheetDescription>) {
  return (
    <SheetDescription className={cn("text-[13px] leading-5 text-neutral-500", className)} {...props} />
  );
}

function Close({
  children,
}: {
  children: React.ReactNode;
  asChild?: boolean;
}) {
  if (React.isValidElement(children)) {
    return (
      <SheetClose nativeButton={false} render={<span className="inline-flex" />}>
        {children}
      </SheetClose>
    );
  }

  return <SheetClose>{children}</SheetClose>;
}

export const Sheet = Object.assign(DashboardSheet, {
  Title,
  Description,
  Close,
});
