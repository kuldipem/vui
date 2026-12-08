import { ChronicleCardBackdrop } from "./ChronicleCardBackdrop";
import { ChronicleCardBody } from "./ChronicleCardBody";
import { ChronicleCardHeader } from "./ChronicleCardHeader";
import { ChronicleCardPill } from "./ChronicleCardPill";
import { ChronicleCardRoot } from "./ChronicleCardRoot";
import { ChronicleCardTitle } from "./ChronicleCardTitle";

export { ChronicleCardBackdrop, type ChronicleCardBackdropProps } from "./ChronicleCardBackdrop";
export { ChronicleCardBody, type ChronicleCardBodyProps } from "./ChronicleCardBody";
export { useOptionalChronicleCard, type ChronicleCardContextValue } from "./ChronicleCardContext";
export { ChronicleCardHeader, type ChronicleCardHeaderProps } from "./ChronicleCardHeader";
export { ChronicleCardPill, type ChronicleCardPillProps } from "./ChronicleCardPill";
export { ChronicleCardRoot, type ChronicleCardRootProps } from "./ChronicleCardRoot";
export { ChronicleCardTitle, type ChronicleCardTitleProps } from "./ChronicleCardTitle";
export {
  chronicleCardAccentVariants,
  chronicleCardBackdropBlurVariants,
  chronicleCardBodyVariants,
  chronicleCardDividerVariants,
  chronicleCardGradientVariants,
  chronicleCardMediaBgVariants,
  chronicleCardMediaButtonVariants,
  chronicleCardMetaVariants,
  chronicleCardPillVariants,
  chronicleCardSubtextVariants,
  chronicleCardSurfaceVariants,
  chronicleCardTitleVariants,
  type ChronicleCardDensity,
  type ChronicleCardImageFit,
  type ChronicleCardLayout,
  type ChronicleCardPillShape,
  type ChronicleCardTone,
} from "./types";

/**
 * Composable chronicle and media-backdrop card family with CVA `tone`,
 * `density`, `imageFit`, and `layout` (timeline vs grid) variants.
 */
export const ChronicleCard = {
  Root: ChronicleCardRoot,
  Backdrop: ChronicleCardBackdrop,
  Header: ChronicleCardHeader,
  Body: ChronicleCardBody,
  Title: ChronicleCardTitle,
  Pill: ChronicleCardPill,
};
