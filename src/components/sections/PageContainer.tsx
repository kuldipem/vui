import { cn } from "cn";

import { heightVariants, variants } from "@/components/sections/types";

import type { HeightVariantProps, VariantProps } from "@/components/sections/types";
import type React from "react";

export type PageContainerProps = VariantProps &
  HeightVariantProps & {
    id?: string;
    as?: "main" | "div";
    className?: string;
    children: React.ReactNode;
  };

/**
 * This is a page wrapper. A page can have only once to wrap the page content.
 *
 */
export const PageContainer = ({
  id = "main-content",
  as = "main",
  height,
  variant,
  className,
  children,
}: PageContainerProps) => {
  const Component = as;

  return (
    <Component
      id={id}
      data-slot="page-container"
      data-variant={variant}
      className={cn(variants({ variant }), heightVariants({ height }), className)}
    >
      {children}
    </Component>
  );
};
