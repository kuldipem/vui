import { watermarkPositionOptions, watermarkSizeOptions } from "./accessories/Watermark";
import { border, height, padding, variantsValues, width } from "./types";

import type { FaqAccordionProps } from "../accordion";
import type { QuadrantGridProps } from "../quadrant";
import type { RecordCardRootProps } from "../record-card/RecordCardRoot";
import type { TelemetryGridProps } from "../telemetry";
import type { TimelineCardProps } from "../timeline-cards";
import type { PageHeroSectionStandardContentProps } from "./accessories/PageHeroSectionStandardContent";
import type { PageSectionHeaderProps } from "./accessories/PageSectionHeader";
import type { WatermarkProps } from "./accessories/Watermark";
import type { PageContainerProps } from "./PageContainer";
import type { PageCtaSectionProps } from "./PageCtaSection";
import type { PageHeroSectionProps } from "./PageHeroSection";
import type { PageQuoteSectionProps } from "./PageQuoteSection";
import type { PageSectionProps } from "./PageSection";
import type { ArgTypes } from "@storybook/react";

export { watermarkPositionOptions, watermarkSizeOptions };
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const sectionVariantOptions = Object.keys(variantsValues) as (keyof typeof variantsValues)[];
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const sectionWidthOptions = Object.keys(width) as (keyof typeof width)[];
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const sectionPaddingOptions = Object.keys(padding) as (keyof typeof padding)[];
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const sectionBorderOptions = Object.keys(border) as (keyof typeof border)[];
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
export const sectionHeightOptions = Object.keys(height) as (keyof typeof height)[];

export const sectionElementOptions = ["section", "div", "header", "main", "article"] as const;
export const containerElementOptions = ["main", "div"] as const;
export const headingLevelOptions = ["h1", "h2", "h3"] as const;
export const subtitleVariantOptions = ["text", "badge"] as const;

export const sectionVariantArgTypes = {
  variant: {
    control: "select",
    options: sectionVariantOptions,
  },
  width: {
    control: "select",
    options: sectionWidthOptions,
  },
  padding: {
    control: "select",
    options: sectionPaddingOptions,
  },
  border: {
    control: "select",
    options: sectionBorderOptions,
  },
  height: {
    control: "select",
    options: sectionHeightOptions,
  },
} satisfies Partial<ArgTypes<PageSectionProps>>;

export const sectionHeaderArgTypes = {
  subtitleVariant: {
    control: "select",
    options: subtitleVariantOptions,
  },
  titleHeadingLevel: {
    control: "select",
    options: headingLevelOptions,
  },
} satisfies Partial<ArgTypes<PageSectionHeaderProps>>;

export const watermarkArgTypes = {
  position: {
    control: "select",
    options: watermarkPositionOptions,
  },
  size: {
    control: "select",
    options: watermarkSizeOptions,
  },
  sticky: {
    control: "boolean",
  },
} satisfies Partial<ArgTypes<WatermarkProps>>;

export const sectionWatermarkArgTypes = {
  watermarkPosition: {
    control: "select",
    options: watermarkPositionOptions,
  },
  watermarkSize: {
    control: "select",
    options: watermarkSizeOptions,
  },
  watermarkSticky: {
    control: "boolean",
  },
} satisfies Partial<ArgTypes<PageSectionProps>>;

export const pageSectionArgTypes = {
  as: {
    control: "select",
    options: sectionElementOptions,
  },
  ...sectionVariantArgTypes,
  ...sectionHeaderArgTypes,
  ...sectionWatermarkArgTypes,
} satisfies Partial<ArgTypes<PageSectionProps>>;

export const pageHeroSectionArgTypes = {
  as: {
    control: "select",
    options: sectionElementOptions,
  },
  ...sectionVariantArgTypes,
  ...sectionWatermarkArgTypes,
  description: { control: false },
  statusBadge: { control: false },
  actions: { control: false },
  media: { control: false },
  children: { control: false },
} satisfies Partial<ArgTypes<PageHeroSectionProps>>;

export const pageCtaSectionArgTypes = {
  ...pageSectionArgTypes,
  actions: { control: false },
  children: { control: false },
  footer: { control: false },
} satisfies Partial<ArgTypes<PageCtaSectionProps>>;

export const pageContainerArgTypes = {
  as: {
    control: "select",
    options: containerElementOptions,
  },
  variant: {
    control: "select",
    options: sectionVariantOptions,
  },
  height: {
    control: "select",
    options: sectionHeightOptions,
  },
  children: { control: false },
} satisfies Partial<ArgTypes<PageContainerProps>>;

export const pageHeroStandardContentArgTypes = {
  description: { control: false },
  statusBadge: { control: false },
  actions: { control: false },
} satisfies Partial<ArgTypes<PageHeroSectionStandardContentProps>>;

export const pageQuoteSectionArgTypes = {
  ...pageSectionArgTypes,
  quote: { control: "text" },
  children: { control: false },
  className: { control: "text" },
} satisfies Partial<ArgTypes<PageQuoteSectionProps>>;

export const accordionVariantOptions = ["default", "card", "bordered", "surface"] as const;
export const accordionTypeOptions = ["single", "multiple"] as const;
export const quadrantRoundedOptions = ["lg", "xl", "2xl"] as const;
export const recordCardVariantOptions = ["primary", "secondary", "accent", "neutral"] as const;

export const timelineNodeCardArgTypes = {
  variant: {
    control: "select",
    options: sectionVariantOptions,
  },
  icon: { control: false },
  media: { control: false },
} satisfies Partial<ArgTypes<TimelineCardProps>>;

export const quadrantGridArgTypes = {
  rounded: {
    control: "select",
    options: quadrantRoundedOptions,
  },
  children: { control: false },
} satisfies Partial<ArgTypes<QuadrantGridProps>>;

export const faqAccordionArgTypes = {
  variant: {
    control: "select",
    options: accordionVariantOptions,
  },
  type: {
    control: "select",
    options: accordionTypeOptions,
  },
  items: { control: false },
} satisfies Partial<ArgTypes<FaqAccordionProps>>;

export const telemetryGridArgTypes = {
  variant: {
    control: "select",
    options: ["compact", "archival", "detail"],
  },
  columns: {
    control: "select",
    options: [2, 3, 4],
  },
  dividers: {
    control: "boolean",
  },
  items: { control: false },
} satisfies Partial<ArgTypes<TelemetryGridProps>>;

export const recordCardArgTypes = {
  variant: {
    control: "select",
    options: recordCardVariantOptions,
  },
  children: { control: false },
} satisfies Partial<ArgTypes<RecordCardRootProps>>;
