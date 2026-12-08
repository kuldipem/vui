import { cn } from "cn";
import { Eye, List, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { CopyButton } from "../../ui/copy-button";
import { DEFAULT_READER_TOC_LABELS } from "../labels";
import { scrollToHeadingElement } from "./scrollToHeadingElement";
import { TocItemButton } from "./TocItemButton";
import type { TableOfContentsProps } from "./types";

const ACTION_BUTTON_CLASS =
  "cursor-pointer rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-xs active:translate-y-0";

/** Sticky desktop table of contents with scroll telemetry, active heading, and quick actions. */
export const TableOfContentsSidebar = (props: TableOfContentsProps) => {
  const labels = { ...DEFAULT_READER_TOC_LABELS, ...props.labels };
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [currentUrl, setCurrentUrl] = useState(props.shareUrl ?? "");

  useEffect(() => {
    setCanNativeShare("share" in navigator);
    setCurrentUrl(props.shareUrl ?? window.location.href);
  }, [props.shareUrl]);

  const handleSelect = props.onSelectHeading ?? scrollToHeadingElement;

  const handleNativeShare = async () => {
    try {
      await navigator.share({ url: currentUrl });
    } catch {
      // Dismissed by the user.
    }
  };

  return (
    <nav
      aria-label={labels.navAria}
      className={cn(
        "flex flex-col gap-4 overflow-x-hidden rounded-2xl border border-border bg-card/60 p-4 text-xs text-card-foreground shadow-xs backdrop-blur-xs",
        props.className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border pb-3">
        <Badge
          variant="outline"
          className="gap-1.5 bg-muted/80 px-2.5 py-1 text-[0.6875rem] uppercase"
        >
          <List className="size-3.5 text-primary" aria-hidden="true" />
          <span>{labels.badge}</span>
        </Badge>
        <Badge
          variant="secondary"
          className="border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[0.6875rem] font-bold text-primary"
        >
          {labels.pctRead(Math.round(props.scrollProgress))}
        </Badge>
      </div>

      <div className="flex flex-col gap-1 overflow-x-hidden">
        {props.items.length === 0 ? (
          <p className="py-2 text-[0.6875rem] text-muted-foreground italic">{labels.empty}</p>
        ) : (
          props.items.map((item) => (
            <TocItemButton
              key={item.id}
              item={item}
              isActive={props.activeId === item.id}
              onSelect={handleSelect}
            />
          ))
        )}
      </div>

      {props.showActions ? (
        <div className="border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <CopyButton
              value={currentUrl}
              label={labels.copyLink}
              copiedLabel={labels.copiedLink}
              variant="outline"
              size="sm"
              className={ACTION_BUTTON_CLASS}
            />
            {canNativeShare ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label={labels.share}
                onClick={handleNativeShare}
                className={ACTION_BUTTON_CLASS}
              >
                <Share2 aria-hidden="true" />
                <span>{labels.share}</span>
              </Button>
            ) : null}
            {props.onToggleZen ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label={labels.zenAria}
                onClick={props.onToggleZen}
                className={ACTION_BUTTON_CLASS}
              >
                <Eye aria-hidden="true" />
                <span>{labels.zen}</span>
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {props.footer ? <div className="border-t border-border pt-3">{props.footer}</div> : null}
    </nav>
  );
};
