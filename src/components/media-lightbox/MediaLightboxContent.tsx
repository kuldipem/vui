"use client";

import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

import { useMediaLightbox } from "./MediaLightboxContext";
import { mediaLightboxContentVariants } from "./types";

import type { MediaLightboxContentVariantProps } from "./types";
import type * as React from "react";

export type MediaLightboxContentProps = MediaLightboxContentVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};

export const MediaLightboxContent = ({
  backdrop,
  className,
  children,
}: MediaLightboxContentProps): React.JSX.Element => {
  const { activeItem, contentRef } = useMediaLightbox();

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-[100] bg-black/80" />
      <DialogPrimitive.Content
        ref={contentRef}
        aria-describedby={undefined}
        className={cn(mediaLightboxContentVariants({ backdrop }), className)}
      >
        <DialogPrimitive.Title className="sr-only">
          {activeItem?.title ?? "Media Lightbox"}
        </DialogPrimitive.Title>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
};
