import { RecordCardBody } from "./RecordCardBody";
import { RecordCardContent } from "./RecordCardContent";
import { RecordCardFooter } from "./RecordCardFooter";
import { RecordCardHeader } from "./RecordCardHeader";
import { RecordCardRoot } from "./RecordCardRoot";
import { RecordCardSidebar } from "./RecordCardSidebar";
import { RecordCardSubtitle } from "./RecordCardSubtitle";
import { RecordCardTitle } from "./RecordCardTitle";

export {
  RecordCardBody,
  RecordCardContent,
  RecordCardFooter,
  RecordCardHeader,
  RecordCardRoot,
  RecordCardSidebar,
  RecordCardSubtitle,
  RecordCardTitle,
};

export {
  recordCardAccentTextVariants,
  recordCardBorderVariants,
  recordCardRootVariants,
  type RecordCardVariant,
} from "./types";

/** Composable two-column archival record row (`Root`, `Sidebar`, `Content`, `Header`, `Title`, `Subtitle`, `Body`, `Footer`). */
export const RecordCard = {
  Root: RecordCardRoot,
  Sidebar: RecordCardSidebar,
  Content: RecordCardContent,
  Header: RecordCardHeader,
  Title: RecordCardTitle,
  Subtitle: RecordCardSubtitle,
  Body: RecordCardBody,
  Footer: RecordCardFooter,
};
