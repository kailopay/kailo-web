"use client";

import { cn } from "@/lib/dashboard/utils";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/dashboard/ui/dialog";
import type { ReactNode } from "react";

type AppModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
  preventDefaultClose?: boolean;
  onClose?: () => void;
};

export function AppModal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
  bodyClassName,
  preventDefaultClose,
  onClose,
}: AppModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && preventDefaultClose) {
          return;
        }

        onOpenChange(nextOpen);

        if (!nextOpen) {
          onClose?.();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className={cn("max-w-md gap-0 overflow-hidden p-0", className)}
      >
        <DialogHeader className="border-b border-[#e6e6e6] bg-white px-5 py-4">
          <DialogTitle className="text-[15px] font-semibold tracking-[-0.01em] text-neutral-950">
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription className="text-[13px] leading-5 text-neutral-500">
              {description}
            </DialogDescription>
          ) : (
            <DialogDescription className="sr-only">{title}</DialogDescription>
          )}
        </DialogHeader>

        {children ? (
          <div className={cn("space-y-4 bg-white px-5 py-5", bodyClassName)}>{children}</div>
        ) : null}

        {footer ? (
          <DialogFooter className="border-t border-[#e6e6e6] bg-white px-5 py-3">
            {footer}
          </DialogFooter>
        ) : null}
        <DialogClose className="sr-only">Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}
