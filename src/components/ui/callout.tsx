import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Info, Lightbulb, NotebookPen, TriangleAlert } from "lucide-react";
import type * as React from "react";

const calloutVariants = cva("flex gap-3 rounded-lg border p-4 text-sm", {
  variants: {
    variant: {
      note: "border-primary/40 bg-primary/10 text-foreground",
      tip: "border-primary/40 bg-primary/15 text-foreground",
      warning: "border-primary/40 bg-primary/15 text-foreground",
      info: "border-border bg-muted text-foreground",
    },
  },
  defaultVariants: {
    variant: "note",
  },
});

const CALLOUT_ICONS = {
  note: NotebookPen,
  tip: Lightbulb,
  warning: TriangleAlert,
  info: Info,
} as const;

export type CalloutVariant = NonNullable<VariantProps<typeof calloutVariants>["variant"]>;

export type CalloutProps = React.ComponentProps<"div"> &
  VariantProps<typeof calloutVariants> & {
    title?: string;
  };

function Callout({ className, variant = "note", title, children, ...props }: CalloutProps) {
  const Icon = CALLOUT_ICONS[variant ?? "note"];

  return (
    <div
      data-slot="callout"
      data-variant={variant}
      role="note"
      className={cn(calloutVariants({ variant }), className)}
      {...props}
    >
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <p className="font-medium text-foreground">{title}</p> : null}
        {children ? (
          <div className="text-muted-foreground [&_a]:text-primary">{children}</div>
        ) : null}
      </div>
    </div>
  );
}

export { Callout, calloutVariants };
