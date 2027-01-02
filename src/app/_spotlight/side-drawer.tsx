"use client";

import { XIcon } from "lucide-react";
import { Dialog } from "radix-ui";

import { Button } from "@/components/ui/button";

const SIDE_CLASS = {
  left: "left-0 border-r data-open:slide-in-from-left data-closed:slide-out-to-left",
  right: "right-0 border-l data-open:slide-in-from-right data-closed:slide-out-to-right",
} as const;

type SideDrawerProps = {
  side: keyof typeof SIDE_CLASS;
  label: string;
  title: React.ReactNode;
  description: React.ReactNode;
  trigger: React.ReactNode;
  children: React.ReactNode;
};

export function SideDrawer({
  side,
  label,
  title,
  description,
  trigger,
  children,
}: SideDrawerProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim/60" />
        <Dialog.Content
          className={`fixed inset-y-0 z-50 flex w-full max-w-[26rem] flex-col gap-5 overflow-y-auto overscroll-contain border-foreground bg-background pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] text-foreground outline-none motion-safe:duration-200 sm:gap-6 motion-safe:data-open:animate-in motion-safe:data-closed:animate-out ${SIDE_CLASS[side]}`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-foreground pb-5">
            <div className="min-w-0 wrap-anywhere">
              <p className="label-mono font-medium text-primary">{label}</p>
              <Dialog.Title className="mt-3 font-display text-4xl leading-[0.95] font-normal tracking-[-0.035em]">
                {title}
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-lg" aria-label="Close">
                <XIcon />
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="text-muted-foreground">{description}</Dialog.Description>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
