import { SpecimenCardBody } from "./SpecimenCardBody";
import { SpecimenCardContent } from "./SpecimenCardContent";
import { SpecimenCardFooter } from "./SpecimenCardFooter";
import { SpecimenCardHeader } from "./SpecimenCardHeader";
import { SpecimenCardKicker } from "./SpecimenCardKicker";
import { SpecimenCardMedia } from "./SpecimenCardMedia";
import { SpecimenCardRoot } from "./SpecimenCardRoot";
import { SpecimenCardTitle } from "./SpecimenCardTitle";

export { SpecimenCardBody, type SpecimenCardBodyProps } from "./SpecimenCardBody";
export { SpecimenCardContent, type SpecimenCardContentProps } from "./SpecimenCardContent";
export { SpecimenCardFooter, type SpecimenCardFooterProps } from "./SpecimenCardFooter";
export { SpecimenCardHeader, type SpecimenCardHeaderProps } from "./SpecimenCardHeader";
export { SpecimenCardKicker, type SpecimenCardKickerProps } from "./SpecimenCardKicker";
export { SpecimenCardMedia, type SpecimenCardMediaProps } from "./SpecimenCardMedia";
export { SpecimenCardRoot, type SpecimenCardRootProps } from "./SpecimenCardRoot";
export { SpecimenCardTitle, type SpecimenCardTitleProps } from "./SpecimenCardTitle";
export {
  specimenCardContentVariants,
  specimenCardMediaVariants,
  specimenCardRootVariants,
  specimenCardTitleVariants,
  type SpecimenCardAspectRatio,
  type SpecimenCardContentVariantProps,
  type SpecimenCardMediaVariantProps,
  type SpecimenCardOrientation,
  type SpecimenCardPadding,
  type SpecimenCardRootVariantProps,
  type SpecimenCardRounded,
  type SpecimenCardTitleSize,
  type SpecimenCardTitleVariantProps,
  type SpecimenCardVariant,
} from "./types";

/**
 * Composable editorial specimen card for guides, case studies, and field dispatches.
 */
export const SpecimenCard = {
  Root: SpecimenCardRoot,
  Media: SpecimenCardMedia,
  Content: SpecimenCardContent,
  Header: SpecimenCardHeader,
  Kicker: SpecimenCardKicker,
  Title: SpecimenCardTitle,
  Body: SpecimenCardBody,
  Footer: SpecimenCardFooter,
};
