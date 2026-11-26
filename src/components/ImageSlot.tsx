import { useState } from 'react';
import { IMAGE_SLOTS, type ImageSlotKey } from '../config/images';
import { IllustrationSlot } from './IllustrationSlot';

interface ImageSlotProps {
  slotKey: ImageSlotKey;
  treatment: 'backdrop' | 'offset' | 'circle';
  fadeTarget?: 'base' | 'alt' | 'purple';
  priority?: boolean;
  className?: string;
}

/**
 * Renders one of the 16 curated photo slots in BACKDROP, OFFSET, or CIRCLE treatment.
 * When `available` is false (or if an image fails to load), renders the slot's
 * coded `fallbackIllustration` cleanly in the slot's footprint.
 */
export function ImageSlot({
  slotKey,
  treatment,
  fadeTarget = 'base',
  priority = false,
  className = '',
}: ImageSlotProps) {
  const slot = IMAGE_SLOTS[slotKey];
  const [hasError, setHasError] = useState(false);
  const showRealImage = slot.available && !hasError;

  if (treatment === 'backdrop') {
    const fadeColor =
      fadeTarget === 'purple'
        ? '#4B0082'
        : fadeTarget === 'alt'
          ? 'var(--surface-alt)'
          : 'var(--surface-base)';

    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        {showRealImage ? (
          <img
            src={slot.src}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            sizes="100vw"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover opacity-20 dark:opacity-35"
          />
        ) : (
          <div className="h-full w-full opacity-25 dark:opacity-35">
            <IllustrationSlot
              illustrationKey={slot.fallbackIllustration}
              decorative
              className="h-full w-full [&_svg]:h-full [&_svg]:w-full [&_svg]:object-cover"
            />
          </div>
        )}

        <div className="absolute inset-0 bg-[#4B0082]/30" />

        <div
          className="absolute inset-0"
          style={{
            background:
              fadeTarget === 'purple'
                ? 'linear-gradient(180deg, #4B0082 0%, rgba(15, 0, 26, 0.45) 50%, #4B0082 100%)'
                : `linear-gradient(180deg, ${fadeColor} 0%, transparent 28%, transparent 72%, ${fadeColor} 100%)`,
          }}
        />
        {fadeTarget !== 'purple' && (
          <div className="absolute inset-0 bg-[#EFEFEF]/55 dark:bg-[#0F001A]/50" />
        )}
      </div>
    );
  }

  if (treatment === 'circle') {
    return (
      <div
        className={`group relative aspect-square w-full overflow-hidden rounded-full shadow-[0_24px_48px_-16px_rgba(15,0,26,0.2)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] ${className}`}
      >
        {showRealImage ? (
          <img
            src={slot.src}
            alt={slot.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            sizes="(max-width: 1024px) 80vw, 380px"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <IllustrationSlot
            illustrationKey={slot.fallbackIllustration}
            alt={slot.alt}
            className="h-full w-full"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#4B0082]/15"
        />
      </div>
    );
  }

  /* OFFSET treatment: 20px radius, no border, no caption, light purple tint overlay */
  return (
    <div
      className={`group relative overflow-hidden rounded-[20px] aspect-[4/3] w-full shadow-[0_24px_48px_-16px_rgba(15,0,26,0.16)] dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] ${className}`}
    >
      {showRealImage ? (
        <img
          src={slot.src}
          alt={slot.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          sizes="(max-width: 1024px) 100vw, 480px"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <IllustrationSlot
          illustrationKey={slot.fallbackIllustration}
          alt={slot.alt}
          className="h-full w-full"
        />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#4B0082]/15" />
    </div>
  );
}
