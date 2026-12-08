import { SplitTrackBadge } from "./SplitTrackBadge";
import { SplitTrackColumns } from "./SplitTrackColumns";
import { SplitTrackDescription } from "./SplitTrackDescription";
import { SplitTrackHeader } from "./SplitTrackHeader";
import { SplitTrackRoot } from "./SplitTrackRoot";
import { SplitTrackSpec } from "./SplitTrackSpec";
import { SplitTrackSpecList } from "./SplitTrackSpecList";
import { SplitTrackTitle } from "./SplitTrackTitle";
import { SplitTrackTrack } from "./SplitTrackTrack";

export {
  SplitTrackBadge,
  SplitTrackColumns,
  SplitTrackDescription,
  SplitTrackHeader,
  SplitTrackRoot,
  SplitTrackSpec,
  SplitTrackSpecList,
  SplitTrackTitle,
  SplitTrackTrack,
};

export {
  splitTrackColumnsVariants,
  splitTrackSpecVariants,
  type SplitTrackColumnsProps,
  type SplitTrackHeaderProps,
  type SplitTrackSpecProps,
} from "./types";

/** Composable dual- or single-track layout for operating specs and parallel feature tracks. */
export const SplitTrack = {
  Root: SplitTrackRoot,
  Header: SplitTrackHeader,
  Columns: SplitTrackColumns,
  Track: SplitTrackTrack,
  Badge: SplitTrackBadge,
  Title: SplitTrackTitle,
  Description: SplitTrackDescription,
  SpecList: SplitTrackSpecList,
  Spec: SplitTrackSpec,
};
