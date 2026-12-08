import { cva } from "class-variance-authority";
import { cn } from "cn";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

const watermarkWrapperVariants = cva("pointer-events-none absolute inset-0 select-none", {
  variants: {
    sticky: {
      false: "[container-type:size] overflow-hidden",
      true: "overflow-clip",
    },
  },
  defaultVariants: {
    sticky: false,
  },
});

const watermarkFrameVariants = cva("h-full w-full", {
  variants: {
    sticky: {
      false: "",
      true: "[container-type:size] sticky top-0 h-svh max-h-full",
    },
  },
  defaultVariants: {
    sticky: false,
  },
});

const watermarkTextVariants = cva(
  "absolute font-display leading-[0.82] font-semibold tracking-tight whitespace-nowrap text-current/5 uppercase [text-box:trim-both_cap_alphabetic]",
  {
    variants: {
      position: {
        "right-bottom": "right-0 bottom-0 -mr-[0.04em] text-right",
        "left-bottom": "bottom-0 left-0 -ml-[0.04em] text-left",
        right: "top-1/2 right-0 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl]",
        left: "top-1/2 left-0 -translate-y-1/2 [writing-mode:vertical-rl]",
      },
      size: {
        xs: "text-[clamp(1rem,10cqw,3rem)]",
        sm: "text-[clamp(2rem,8cqw,5rem)]",
        default: "text-[clamp(3rem,12cqw,8rem)]",
        lg: "text-[clamp(4rem,16cqw,11rem)]",
        xl: "text-[clamp(5rem,20cqw,14rem)]",
        fit: "",
      },
    },
    compoundVariants: [
      {
        position: ["right-bottom", "left-bottom"],
        size: "fit",
        className: "text-[clamp(1.5rem,min(14cqw,65cqh),12rem)]",
      },
      {
        position: ["left", "right"],
        size: "fit",
        className: "text-[clamp(1.5rem,min(18cqh,45cqw),10rem)]",
      },
    ],
    defaultVariants: {
      position: "right-bottom",
      size: "default",
    },
  },
);

export const watermarkPositionOptions = ["right-bottom", "left-bottom", "right", "left"] as const;
export const watermarkSizeOptions = ["xs", "sm", "default", "lg", "xl", "fit"] as const;

export type WatermarkPresetSize = (typeof watermarkSizeOptions)[number];
// oxlint-disable-next-line typescript/ban-types
export type WatermarkSize = WatermarkPresetSize | (string & {});

const isPresetSize = (size: WatermarkSize): size is WatermarkPresetSize =>
  (watermarkSizeOptions as readonly string[]).includes(size);

export interface WatermarkProps {
  children: React.ReactNode;
  position?: NonNullable<VariantProps<typeof watermarkTextVariants>["position"]>;
  size?: WatermarkSize;
  sticky?: boolean;
  className?: string;
}

export type WatermarkPositionVariant = NonNullable<WatermarkProps["position"]>;

export const Watermark = ({
  children,
  position = "right-bottom",
  size = "default",
  sticky = false,
  className,
}: WatermarkProps) => {
  const presetSize = isPresetSize(size) ? size : undefined;
  const customFontSize = presetSize ? undefined : size;

  return (
    <div
      aria-hidden="true"
      data-slot="watermark"
      data-position={position}
      data-size={presetSize ?? "custom"}
      data-sticky={sticky ? "true" : undefined}
      className={cn(watermarkWrapperVariants({ sticky }), className)}
    >
      <div className={watermarkFrameVariants({ sticky })}>
        <p
          className={watermarkTextVariants({ position, size: presetSize })}
          style={customFontSize ? { fontSize: customFontSize } : undefined}
        >
          {children}
        </p>
      </div>
    </div>
  );
};
