import { TableOfContentsMobile } from "./TableOfContentsMobile";
import { TableOfContentsSidebar } from "./TableOfContentsSidebar";

export type { TableOfContentsProps, TocItem } from "./types";
export { TableOfContentsMobile } from "./TableOfContentsMobile";
export { TableOfContentsSidebar } from "./TableOfContentsSidebar";
export { useTableOfContents } from "./useTableOfContents";

export const TableOfContents = {
  Sidebar: TableOfContentsSidebar,
  Mobile: TableOfContentsMobile,
};
