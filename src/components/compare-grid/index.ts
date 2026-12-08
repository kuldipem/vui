import { CompareGridCallout } from "./CompareGridCallout";
import { CompareGridColumn } from "./CompareGridColumn";
import { CompareGridColumnHeader } from "./CompareGridColumnHeader";
import { CompareGridColumns } from "./CompareGridColumns";
import { CompareGridGrid } from "./CompareGridGrid";
import { CompareGridHeader } from "./CompareGridHeader";
import { CompareGridItem } from "./CompareGridItem";
import { CompareGridItemList } from "./CompareGridItemList";
import { CompareGridRoot } from "./CompareGridRoot";

export {
  CompareGridCallout,
  CompareGridColumn,
  CompareGridColumnHeader,
  CompareGridColumns,
  CompareGridGrid,
  CompareGridHeader,
  CompareGridItem,
  CompareGridItemList,
  CompareGridRoot,
};

export {
  compareGridCalloutVariants,
  compareGridColumnVariants,
  compareGridColumnsVariants,
  compareGridItemIconVariants,
  compareGridItemLabelVariants,
  compareGridItemVariants,
  type CompareGridCalloutProps,
  type CompareGridColumnProps,
  type CompareGridColumnsProps,
  type CompareGridItemProps,
} from "./types";

/** Composable dual-column or single-grid comparison layout that adapts to `PageSection` variants. */
export const CompareGrid = {
  Root: CompareGridRoot,
  Header: CompareGridHeader,
  Columns: CompareGridColumns,
  Column: CompareGridColumn,
  ColumnHeader: CompareGridColumnHeader,
  ItemList: CompareGridItemList,
  Item: CompareGridItem,
  Grid: CompareGridGrid,
  Callout: CompareGridCallout,
};
