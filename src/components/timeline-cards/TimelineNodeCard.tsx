import { TimelineCardBadge } from "./TimelineCardBadge";
import { TimelineCardContent } from "./TimelineCardContent";
import { TimelineCardMarker } from "./TimelineCardMarker";
import { TimelineCardMedia } from "./TimelineCardMedia";
import { TimelineCardRoot } from "./TimelineCardRoot";
import { resolveTimelineVariant } from "./types";

import type { TimelineCardProps } from "./types";
import type React from "react";

/**
 * Convenience timeline node card composing `TimelineCardRoot`, `TimelineCardMarker`,
 * `TimelineCardContent`, `TimelineCardBadge`, and optional `TimelineCardMedia`.
 */
export const TimelineNodeCard = ({
  variant,
  isEven = true,
  year,
  yearShort,
  icon,
  isPrimary,
  isSecondary,
  title,
  subtitle,
  description,
  tag,
  linkUrl,
  linkLabel,
  badgeLabel,
  badgeValue,
  media,
  mediaAlt,
  mediaCaption,
  hideMediaLabel,
  watchClipLabel,
  viewPhotoLabel,
  className,
}: TimelineCardProps): React.ReactNode => {
  const resolvedVariant = resolveTimelineVariant(variant ?? undefined, isPrimary, isSecondary);

  return (
    <TimelineCardRoot
      isEven={isEven}
      className={className}
      marker={
        <TimelineCardMarker
          variant={resolvedVariant}
          yearShort={icon ? undefined : yearShort}
          icon={icon}
        />
      }
      content={
        <TimelineCardContent
          year={year}
          title={title}
          subtitle={subtitle}
          description={description}
          tag={tag}
          linkUrl={linkUrl}
          linkLabel={linkLabel}
          align={isEven ? "right" : "left"}
        />
      }
      badge={
        <TimelineCardBadge variant={resolvedVariant} label={badgeLabel} value={badgeValue}>
          {media ? (
            <TimelineCardMedia
              media={media}
              mediaAlt={mediaAlt}
              mediaCaption={mediaCaption}
              hideMediaLabel={hideMediaLabel}
              watchClipLabel={watchClipLabel}
              viewPhotoLabel={viewPhotoLabel}
            />
          ) : null}
        </TimelineCardBadge>
      }
    />
  );
};
