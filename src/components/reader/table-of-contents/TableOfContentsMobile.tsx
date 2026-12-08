import { cn } from "cn";
import { ChevronDown, List } from "lucide-react";
import { useRef } from "react";
import { Badge } from "../../ui/badge";
import { DEFAULT_READER_TOC_LABELS } from "../labels";
import { scrollToHeadingElement } from "./scrollToHeadingElement";
import { TocItemButton } from "./TocItemButton";
import type { TableOfContentsProps } from "./types";

/** Collapsible table of contents (`<details>`) for mobile and tablet viewports. */
export const TableOfContentsMobile = (props: TableOfContentsProps) => {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const labels = { ...DEFAULT_READER_TOC_LABELS, ...props.labels };

  if (props.items.length === 0) {
    return null;
  }

  const handleSelect = props.onSelectHeading ?? scrollToHeadingElement;

  const handleItemClick = (id: string) => {
    detailsRef.current?.removeAttribute("open");
    handleSelect(id);
  };

  return (
    <details
      ref={detailsRef}
      aria-label={labels.navAria}
      className={cn(
        "group rounded-2xl border border-border bg-card/60 p-3.5 text-xs text-card-foreground shadow-xs backdrop-blur-xs",
        props.className,
      )}
    >
      <summary
        aria-label={labels.badge}
        className="flex cursor-pointer list-none items-center justify-between rounded-md font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
      >
        <Badge
          variant="outline"
          className="gap-1.5 bg-muted/80 px-2.5 py-1 text-[0.6875rem] uppercase"
        >
          <List className="size-3.5 text-primary" aria-hidden="true" />
          <span>{labels.badge}</span>
        </Badge>
        <div className="flex items-center gap-2">
          <Badge
            variant="secondary"
            className="border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[0.6875rem] font-bold text-primary"
          >
            {labels.pctRead(Math.round(props.scrollProgress))}
          </Badge>
          <ChevronDown
            className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </div>
      </summary>

      <div className="mt-3 flex max-h-[40vh] flex-col gap-1 overflow-x-hidden overflow-y-auto border-t border-border pt-3 pr-1">
        {props.items.map((item) => (
          <TocItemButton
            key={item.id}
            item={item}
            isActive={props.activeId === item.id}
            onSelect={handleItemClick}
          />
        ))}
      </div>

      {props.footer ? <div className="mt-3 border-t border-border pt-3">{props.footer}</div> : null}
    </details>
  );
};
