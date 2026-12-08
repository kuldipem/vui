import { PageSectionHeader } from "@/components/sections/accessories/PageSectionHeader";
import { PageSection } from "@/components/sections/PageSection";

import type { PageSectionHeaderProps } from "@/components/sections/accessories/PageSectionHeader";
import type { PageSectionProps } from "@/components/sections/PageSection";

export type PageSectionWithTitleProps = PageSectionHeaderProps & PageSectionProps;

export const PageSectionWithTitle = ({
  title,
  subtitle,
  subtitleVariant,
  badgeIcon,
  description,
  titleHeadingLevel,
  headerAccessory,
  children,
  ...pageSectionProps
}: PageSectionWithTitleProps) => {
  const hasHeader = Boolean(title || subtitle || description || headerAccessory);

  return (
    <PageSection {...pageSectionProps} dataSlot="page-section-with-title">
      {hasHeader ? (
        <PageSectionHeader
          {...{
            title,
            subtitle,
            subtitleVariant,
            badgeIcon,
            description,
            titleHeadingLevel,
            headerAccessory,
          }}
        />
      ) : null}
      {children}
    </PageSection>
  );
};
