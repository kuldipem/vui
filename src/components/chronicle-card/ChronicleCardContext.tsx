import { createContext, useContext } from "react";
import type { ChronicleCardDensity, ChronicleCardLayout, ChronicleCardTone } from "./types";

export type ChronicleCardContextValue = {
  readonly tone: ChronicleCardTone;
  readonly density: ChronicleCardDensity;
  readonly layout: ChronicleCardLayout;
};

const ChronicleCardContext = createContext<ChronicleCardContextValue | null>(null);

export const ChronicleCardProvider = ChronicleCardContext.Provider;

/** Returns the enclosing `ChronicleCard.Root` context or `null` when used standalone. */
export function useOptionalChronicleCard(): ChronicleCardContextValue | null {
  return useContext(ChronicleCardContext);
}
