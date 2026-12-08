import { cn } from "cn";
import { Check, FileText } from "lucide-react";
import type React from "react";
import { Badge } from "../ui/badge";

export type ExecutiveSummaryCardProps = {
  readonly badge?: string;
  readonly content?: string;
  readonly paragraphs?: readonly string[];
  readonly badges?: readonly string[];
  readonly className?: string;
};

const DEFAULT_BADGE = "SUMMARY // AT A GLANCE";

function resolveParagraphs(content?: string, paragraphs?: readonly string[]): readonly string[] {
  if (paragraphs && paragraphs.length > 0) {
    return paragraphs.map((p) => p.trim()).filter(Boolean);
  }
  if (!content) {
    return [];
  }
  return content
    .split(/\n{2,}/u)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Editorial at-a-glance summary callout card with optional commitment badges
 * for reader-enabled documents.
 */
export const ExecutiveSummaryCard = ({
  badge = DEFAULT_BADGE,
  content,
  paragraphs,
  badges,
  className,
}: ExecutiveSummaryCardProps): React.JSX.Element | null => {
  const resolvedParagraphs = resolveParagraphs(content, paragraphs);
  const resolvedBadges = (badges ?? []).map((item) => item.trim()).filter(Boolean);

  if (resolvedParagraphs.length === 0 && resolvedBadges.length === 0) {
    return null;
  }

  return (
    <section
      data-slot="executive-summary-card"
      aria-label={badge}
      className={cn(
        "not-prose mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 text-card-foreground shadow-xs transition-colors hover:bg-card sm:p-8",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Badge
          variant="outline"
          className="gap-1.5 bg-muted/80 px-2.5 py-1 font-mono text-[0.6875rem] font-bold tracking-wider text-primary uppercase"
        >
          <FileText className="size-3.5 text-primary" aria-hidden="true" />
          <span>{badge}</span>
        </Badge>
      </div>

      {resolvedParagraphs.length > 0 ? (
        <div className="space-y-3 text-sm leading-relaxed text-foreground sm:text-base">
          {resolvedParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      {resolvedBadges.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {resolvedBadges.map((item) => (
            <Badge
              key={item}
              variant="secondary"
              className="gap-1 border-border bg-muted/80 px-2.5 py-1 font-mono text-[0.6875rem] font-medium text-muted-foreground"
            >
              <Check className="size-3 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </Badge>
          ))}
        </div>
      ) : null}
    </section>
  );
};
