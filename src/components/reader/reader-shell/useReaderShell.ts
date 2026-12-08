import { createContext, useContext } from "react";
import type { ReaderShellContextValue } from "./types";

export const ReaderShellContext = createContext<ReaderShellContextValue | null>(null);

/** Returns the active ReaderShell context; throws outside `ReaderShell.Root`. */
export function useReaderShell(): ReaderShellContextValue {
  const context = useContext(ReaderShellContext);
  if (!context) {
    throw new Error("useReaderShell must be used within a ReaderShell.Root");
  }
  return context;
}

/** Returns the ReaderShell context, or `null` when rendered outside a provider. */
export function useOptionalReaderShell(): ReaderShellContextValue | null {
  return useContext(ReaderShellContext);
}
