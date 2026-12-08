"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";

import type React from "react";

export interface TimelineScrollRevealProps {
  isEven?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Scroll-triggered directional reveal wrapper for individual timeline nodes.
 * Even nodes slide in from the left; odd nodes slide in from the right.
 * Respects `prefers-reduced-motion`.
 */
export const TimelineScrollReveal = ({
  isEven = true,
  className,
  children,
}: TimelineScrollRevealProps): React.ReactNode => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      return;
    }

    // oxlint-disable-next-line react/set-state-in-effect
    setIsVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px", threshold: 0.05 },
    );

    observer.observe(element);
    // oxlint-disable-next-line typescript/consistent-return
    return () => {
      observer.disconnect();
    };
  }, []);

  const hiddenOffsetClass = isEven ? "-translate-x-12" : "translate-x-12";

  return (
    <div
      ref={ref}
      data-slot="timeline-scroll-reveal"
      className={cn(
        "w-full transition-[opacity,transform] duration-500 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        isVisible ? "translate-x-0 opacity-100" : cn("opacity-0", hiddenOffsetClass),
        className,
      )}
    >
      {children}
    </div>
  );
};
