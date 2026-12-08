"use client";

import { cn } from "@/lib/utils";

import { MediaLightboxControls } from "./MediaLightboxControls";
import { MediaLightboxCounter } from "./MediaLightboxCounter";
import { mediaLightboxToolbarVariants } from "./types";

import type { MediaLightboxToolbarVariantProps } from "./types";
import type * as React from "react";

export type MediaLightboxToolbarProps = MediaLightboxToolbarVariantProps & {
  readonly children?: React.ReactNode;
  readonly className?: string;
};

export const MediaLightboxToolbar = ({
  density,
  className,
  children,
}: MediaLightboxToolbarProps): React.JSX.Element => (
  <div
    data-slot="media-lightbox-toolbar"
    className={cn(mediaLightboxToolbarVariants({ density }), className)}
  >
    {children ?? (
      <>
        <MediaLightboxCounter />
        <MediaLightboxControls />
      </>
    )}
  </div>
);
