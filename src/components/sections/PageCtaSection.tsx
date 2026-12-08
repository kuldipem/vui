import { ActionsBar } from "@/components/sections/accessories/ActionsBar";
import { PageSectionWithTitle } from "@/components/sections/PageSectionWithTitle";

import type { ActionButtonProps } from "@/components/sections/accessories/ActionButton";
import type { PageSectionWithTitleProps } from "@/components/sections/PageSectionWithTitle";
import type React from "react";

export type PageCtaSectionProps = PageSectionWithTitleProps & {
  actions?: ActionButtonProps[];
  footer?: React.ReactNode;
};

export const PageCtaSection = ({
  actions,
  children,
  footer,
  variant = "primary-dark",
  padding = "spacious",
  watermarkPosition = "left",
  watermarkSize = "fit",
  ...pageSectionProps
}: PageCtaSectionProps) => (
  <PageSectionWithTitle
    variant={variant}
    padding={padding}
    watermarkPosition={watermarkPosition}
    watermarkSize={watermarkSize}
    {...pageSectionProps}
    dataSlot="page-cta-section"
  >
    <ActionsBar actions={actions} />
    {children}
    {footer ? <div className="mt-6">{footer}</div> : null}
  </PageSectionWithTitle>
);
