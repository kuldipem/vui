import { ReaderShellLayout } from "./reader-shell/ReaderShellLayout";
import { ReaderShellRoot } from "./reader-shell/ReaderShellRoot";
import { ReaderShellToolbar } from "./reader-shell/ReaderShellToolbar";

/**
 * Compound component family for interactive reading experiences: root state,
 * dual-mode toolbar, and a responsive two-column table-of-contents layout.
 */
export const ReaderShell = {
  Root: ReaderShellRoot,
  Toolbar: ReaderShellToolbar,
  Layout: ReaderShellLayout,
};

export type { ReaderShellLayoutProps } from "./reader-shell/ReaderShellLayout";
export type { ReaderShellRootProps } from "./reader-shell/ReaderShellRoot";
export type { ReaderShellToolbarProps } from "./reader-shell/ReaderShellToolbar";
export type { ReaderShellContextValue } from "./reader-shell/types";
export { useOptionalReaderShell, useReaderShell } from "./reader-shell/useReaderShell";
