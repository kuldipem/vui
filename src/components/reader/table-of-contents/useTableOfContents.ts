import { useEffect, useRef, useState, type RefObject } from "react";

import { getScrollBehavior } from "@vedhaslabs/hooks";

import type { TocItem } from "./types";

function slugifyHeading(text: string, fallbackIndex?: number): string {
  const slug = text
    .toLowerCase()
    .trim()
    .replaceAll(/[^\p{L}\p{N}\s-]/gu, "")
    .replaceAll(/[\s_-]+/gu, "-")
    .replaceAll(/^-+|-+$/gu, "");
  return slug || (typeof fallbackIndex === "number" ? `section-${fallbackIndex + 1}` : "");
}

const TOP_OFFSET = 140;

function computeScrollMetrics(container: HTMLElement) {
  const scrollParent = container.closest<HTMLElement>(".overflow-y-auto");
  const isCustomScroll = Boolean(
    scrollParent && scrollParent !== document.documentElement && scrollParent !== document.body,
  );

  const scrollTop = isCustomScroll && scrollParent ? scrollParent.scrollTop : window.scrollY;
  const scrollHeight =
    isCustomScroll && scrollParent
      ? scrollParent.scrollHeight
      : document.documentElement.scrollHeight;
  const clientHeight =
    isCustomScroll && scrollParent ? scrollParent.clientHeight : window.innerHeight;

  const totalScrollable = scrollHeight - clientHeight;
  const progress =
    totalScrollable > 0
      ? Math.min(100, Math.max(0, Math.round((scrollTop / totalScrollable) * 100)))
      : 0;

  return { scrollTop, totalScrollable, progress };
}

function resolveActiveHeadingId(
  container: HTMLElement,
  items: readonly TocItem[],
  scrollTop: number,
  totalScrollable: number,
): string {
  const lastItem = items.at(-1);
  if (totalScrollable > 0 && scrollTop >= totalScrollable - 50 && lastItem) {
    return lastItem.id;
  }

  if (scrollTop < 80 && items[0]) {
    return items[0].id;
  }

  const headings = container.querySelectorAll<HTMLElement>("h2, h3");
  let currentActiveId = items[0]?.id ?? "";

  for (const heading of headings) {
    const rect = heading.getBoundingClientRect();
    if (rect.top <= TOP_OFFSET) {
      currentActiveId = heading.id;
    } else {
      break;
    }
  }

  return currentActiveId;
}

/**
 * Reusable hook that dynamically scans a content container for h2 and h3 headings,
 * tracks active section visibility with a robust scrollspy, and monitors scroll progress.
 *
 * @param props - Content container ref and optional reactive dependency.
 * @returns Discovered TOC items, active section ID, scroll percentage, and scroll navigator.
 */
export const useTableOfContents = (props: {
  containerRef: RefObject<HTMLElement | null>;
  dependency?: unknown;
}) => {
  const [items, setItems] = useState<readonly TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scan container for h2 and h3 headings with MutationObserver fallback
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const container = props.containerRef.current;
    if (container) {
      const scanHeadings = () => {
        const headings = [...container.querySelectorAll("h2, h3")];
        const discovered: TocItem[] = [];
        const usedIds = new Set<string>();

        for (const [index, heading] of headings.entries()) {
          const title = heading.textContent?.replaceAll(/#\s*$/gu, "").trim() ?? "";
          if (!title) {
            continue;
          }
          const baseId = heading.id || slugifyHeading(title, index);
          let id = baseId;
          let suffix = 2;
          while (usedIds.has(id)) {
            id = `${baseId}-${suffix}`;
            suffix += 1;
          }
          usedIds.add(id);
          if (heading.id !== id) {
            heading.id = id;
          }
          const level = heading.tagName.toLowerCase() === "h2" ? 2 : 3;
          discovered.push({ id, title, level });
        }

        setItems((prev) => {
          const isSame =
            prev.length === discovered.length &&
            prev.every(
              (item, index) =>
                item.id === discovered[index]?.id &&
                item.title === discovered[index]?.title &&
                item.level === discovered[index]?.level,
            );
          return isSame ? prev : discovered;
        });

        setActiveId((prev) => {
          if (discovered.length === 0) {
            return "";
          }
          return discovered.some((item) => item.id === prev) ? prev : discovered[0].id;
        });
      };

      scanHeadings();

      const observer = new MutationObserver(() => {
        scanHeadings();
      });

      observer.observe(container, { childList: true, subtree: true });

      cleanup = () => {
        observer.disconnect();
      };
    }

    return cleanup;
  }, [props.containerRef, props.dependency]);

  // Robust scrollspy for active heading and scroll percentage
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const container = props.containerRef.current;
    if (container && items.length > 0) {
      let ticking = false;

      const updateScrollState = () => {
        if (isProgrammaticScrollRef.current) {
          return;
        }

        const { scrollTop, totalScrollable, progress } = computeScrollMetrics(container);
        setScrollProgress(progress);

        const nextActiveId = resolveActiveHeadingId(container, items, scrollTop, totalScrollable);
        if (nextActiveId) {
          setActiveId(nextActiveId);
        }
      };

      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateScrollState();
            ticking = false;
          });
          ticking = true;
        }
      };

      updateScrollState();

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("resize", handleScroll, { passive: true });

      const scrollParent = container.closest<HTMLElement>(".overflow-y-auto");
      if (scrollParent) {
        scrollParent.addEventListener("scroll", handleScroll, { passive: true });
      }

      cleanup = () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
        if (scrollParent) {
          scrollParent.removeEventListener("scroll", handleScroll);
        }
        if (scrollLockTimeoutRef.current) {
          clearTimeout(scrollLockTimeoutRef.current);
          scrollLockTimeoutRef.current = null;
        }
        isProgrammaticScrollRef.current = false;
      };
    }

    return cleanup;
  }, [props.containerRef, items]);

  const scrollToHeading = (id: string) => {
    setActiveId(id);
    isProgrammaticScrollRef.current = true;
    if (scrollLockTimeoutRef.current) {
      clearTimeout(scrollLockTimeoutRef.current);
    }
    scrollLockTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollLockTimeoutRef.current = null;
    }, 800);

    const escaped = `#${CSS.escape(id)}`;
    const el =
      props.containerRef.current?.querySelector<HTMLElement>(escaped) ??
      document.querySelector<HTMLElement>(escaped);
    if (el) {
      el.scrollIntoView({ behavior: getScrollBehavior() });
    }
  };

  return {
    items,
    activeId,
    scrollProgress,
    scrollToHeading,
    setActiveId,
  };
};
