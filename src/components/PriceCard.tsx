import { Button } from './Button';
import { PrivacyNote } from './PrivacyNote';
import { IllustrationSlot } from './IllustrationSlot';
import { getCardSurfaceClasses, useSectionVariant } from './Section';
import { isConfigured } from '../config/setup';
import type { IllustrationKey } from '../config/illustrations';
import type { TrackEventName } from '../lib/track';

interface PriceCardProps {
  title: string;
  price: string;
  struckPrice?: string;
  /** Optional magenta badge rendered cleanly away from the CTA button */
  cornerBadge?: string;
  /** Optional inline magenta badge next to struck price (e.g., "Free") */
  priceBadge?: string;
  note: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref?: string;
  isHelpDesk?: boolean;
  illustrationKey?: IllustrationKey;
  trackEvent?: TrackEventName;
  pageName: string;
  className?: string;
}

/**
 * Solid borderless 20px-radius pricing card with soft elevation shadow.
 * - Highlighted ("Pay once"): #4B0082 fill, #EFEFEF text.
 * - Standard ("Research Help Desk", "Pay weekly"): solid contrasting neutral card surface.
 * - Badges "Free" and "Save ₦2,750" use #9C0075 fill, #EFEFEF text, 12px radius.
 */
export function PriceCard({
  title,
  price,
  struckPrice,
  cornerBadge,
  priceBadge,
  note,
  highlighted = false,
  ctaLabel,
  ctaHref,
  isHelpDesk = false,
  illustrationKey,
  trackEvent,
  pageName,
  className = '',
}: PriceCardProps) {
  const sectionVariant = useSectionVariant();
  const cardSurface = highlighted
    ? 'bg-[#4B0082] text-[#EFEFEF] card-shadow'
    : `${getCardSurfaceClasses(sectionVariant)} text-[var(--text-primary)]`;

  const hasUnsetRequiredHref = Boolean(ctaHref && !isConfigured(ctaHref));

  return (
    <div
      className={`relative rounded-[20px] p-8 sm:p-10 flex flex-col justify-between gap-8 ${cardSurface} ${className}`}
    >
      {cornerBadge && (
        <span className="absolute -top-4 right-6 inline-flex items-center rounded-[12px] bg-[#9C0075] px-4 py-2 text-sm font-semibold text-[#EFEFEF]">
          {cornerBadge}
        </span>
      )}

      <div>
        {illustrationKey && (
          <IllustrationSlot
            illustrationKey={illustrationKey}
            decorative
            className="mb-6 aspect-[16/10] w-full rounded-[14px]"
          />
        )}

        <p
          className={`text-sm font-semibold tracking-wide ${
            highlighted ? 'text-[#E8CD00]' : 'text-[var(--eyebrow-color)]'
          }`}
        >
          {title}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          {struckPrice && (
            <span
              className={`strike-thick text-2xl sm:text-3xl font-semibold tabular-nums ${
                highlighted ? 'text-[#EFEFEF]/65' : 'text-[var(--text-muted)]'
              }`}
            >
              {struckPrice}
            </span>
          )}
          {priceBadge ? (
            <span className="inline-flex items-center rounded-[12px] bg-[#9C0075] px-4 py-2 text-2xl sm:text-3xl font-bold tabular-nums text-[#EFEFEF]">
              {priceBadge}
            </span>
          ) : (
            <span className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
              {price}
            </span>
          )}
        </div>

        <p
          className={`mt-5 text-base sm:text-lg font-normal leading-relaxed ${
            highlighted ? 'text-[#EFEFEF]/90' : 'text-[var(--text-muted)]'
          }`}
        >
          {note}
        </p>
      </div>

      <div className="space-y-3 pt-2">
        <Button
          variant={highlighted || isHelpDesk ? 'primary' : 'secondary'}
          href={ctaHref}
          isHelpDesk={isHelpDesk}
          external={!isHelpDesk}
          trackEvent={trackEvent}
          pageName={pageName}
          fullWidth
        >
          {ctaLabel}
        </Button>
        {hasUnsetRequiredHref && (
          <p
            className={`text-xs font-mono break-all ${
              highlighted ? 'text-[#EFEFEF]/75' : 'text-[var(--text-muted)]'
            }`}
          >
            {ctaHref}
          </p>
        )}
        <PrivacyNote onPurple={highlighted} />
      </div>
    </div>
  );
}
