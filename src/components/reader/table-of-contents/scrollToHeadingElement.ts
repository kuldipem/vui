import { getScrollBehavior } from "@vedhaslabs/hooks";

/** Smooth-scrolls to the element with the given id, if present. */
export function scrollToHeadingElement(id: string): void {
  const el = document.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
  el?.scrollIntoView({ behavior: getScrollBehavior() });
}
