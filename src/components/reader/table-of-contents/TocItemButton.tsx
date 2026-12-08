import { cn } from "cn";
import { ChevronRight } from "lucide-react";
import type { TocItem } from "./types";

export type TocItemButtonProps = {
  readonly item: TocItem;
  readonly isActive: boolean;
  readonly onSelect: (id: string) => void;
};

/** Single heading entry shared by the sidebar and mobile table of contents. */
export const TocItemButton = ({ item, isActive, onSelect }: TocItemButtonProps) => {
  const isSubLevel = item.level === 3;

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={cn(
        "group flex w-full min-w-0 cursor-pointer items-center justify-between overflow-hidden rounded-xl px-2.5 py-1.5 text-left transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isSubLevel ? "ml-2 text-[0.6875rem]" : "text-xs",
        isActive
          ? "border-l-2 border-primary bg-primary/10 font-bold text-primary shadow-xs"
          : "border-l-2 border-transparent text-muted-foreground hover:border-border hover:bg-accent hover:text-accent-foreground",
      )}
      aria-current={isActive ? "location" : undefined}
      title={item.title}
    >
      <span className="flex min-w-0 items-center gap-1.5 overflow-hidden">
        {isSubLevel ? (
          <span
            aria-hidden="true"
            className={cn(
              "shrink-0 text-[0.6875rem]",
              isActive ? "text-primary" : "text-muted-foreground/60",
            )}
          >
            ↳
          </span>
        ) : null}
        <span className="truncate">{item.title}</span>
      </span>
      {isActive ? (
        <ChevronRight className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
      ) : null}
    </button>
  );
};
