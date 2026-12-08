import { cn } from "cn";

import { Watermark } from "@/components/sections/accessories/Watermark";
import { sectionVariants, widthVariants } from "@/components/sections/types";

import type {
  WatermarkPositionVariant,
  WatermarkSize,
} from "@/components/sections/accessories/Watermark";
import type { SectionVariantProps, WidthVariantProps } from "@/components/sections/types";
import type React from "react";

export type PageSectionProps = SectionVariantProps &
  WidthVariantProps & {
    id?: string;
    as?: "section" | "div" | "header" | "main" | "article";
    watermark?: string;
    watermarkPosition?: WatermarkPositionVariant;
    watermarkSize?: WatermarkSize;
    watermarkSticky?: boolean;
    ariaLabel?: string;
    ariaLabelledBy?: string;
    dataSlot?: string;
    className?: string;
    containerClassName?: string;
    children?: React.ReactNode;
  };

export const PageSection = ({
  id,
  as = "section",
  variant,
  width,
  padding,
  border,
  height,
  watermark,
  watermarkPosition,
  watermarkSize,
  watermarkSticky,
  ariaLabel,
  ariaLabelledBy,
  dataSlot = "page-section",
  className,
  containerClassName,
  children,
}: PageSectionProps) => {
  const Component = as;

  return (
    <Component
      id={id}
      data-slot={dataSlot}
      data-variant={variant}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "group/page-section",
        sectionVariants({ variant, border, padding, height }),
        className,
      )}
    >
      <div className={cn("flex flex-col gap-6", widthVariants({ width }), containerClassName)}>
        {children}
      </div>
      {watermark ? (
        <Watermark position={watermarkPosition} size={watermarkSize} sticky={watermarkSticky}>
          {watermark}
        </Watermark>
      ) : null}
    </Component>
  );
};
