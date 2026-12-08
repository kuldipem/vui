import { cn } from "cn";
import * as React from "react";

function Timeline({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline"
      className={cn("relative flex flex-col gap-6 pl-4 md:pl-0", className)}
      {...props}
    />
  );
}

function TimelineItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-item"
      className={cn("group/timeline-item relative flex gap-4 md:gap-6", className)}
      {...props}
    />
  );
}

function TimelineConnector({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-connector"
      aria-hidden="true"
      className={cn(
        "group-last/timeline-item:hidden absolute left-2.5 top-3.5 -bottom-6 w-px bg-border",
        className,
      )}
      {...props}
    />
  );
}

function TimelineMarker({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-marker"
      className={cn(
        "relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card ring-4 ring-background",
        className,
      )}
      {...props}
    />
  );
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline-content" className={cn("flex-1 pb-6", className)} {...props} />;
}

function TimelineTime({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="timeline-time"
      className={cn("text-xs font-mono uppercase tracking-wider text-muted-foreground", className)}
      {...props}
    />
  );
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="timeline-title"
      className={cn("text-base font-semibold text-foreground", className)}
      {...props}
    />
  );
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-description"
      className={cn("text-sm text-muted-foreground leading-relaxed", className)}
      {...props}
    />
  );
}

export {
  Timeline,
  TimelineItem,
  TimelineConnector,
  TimelineMarker,
  TimelineContent,
  TimelineTime,
  TimelineTitle,
  TimelineDescription,
};
