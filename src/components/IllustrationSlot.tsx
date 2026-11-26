import { useState } from 'react';
import { ILLUSTRATIONS, type IllustrationKey } from '../config/illustrations';

interface IllustrationSlotProps {
  illustrationKey: IllustrationKey;
  alt?: string;
  decorative?: boolean;
  className?: string;
}

/**
 * Renders one of Resonans's coded SVG illustrations, or an optional supplied
 * asset (`src`) when `available` is flipped to true in `src/config/illustrations.ts`.
 */
export function IllustrationSlot({
  illustrationKey,
  alt,
  decorative = false,
  className = '',
}: IllustrationSlotProps) {
  const cfg = ILLUSTRATIONS[illustrationKey];
  const [hasError, setHasError] = useState(false);
  const Component = cfg.component;
  const resolvedAlt = alt ?? cfg.alt;
  const useCustomAsset = cfg.available && Boolean(cfg.src) && !hasError;

  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : resolvedAlt}
      aria-hidden={decorative ? 'true' : undefined}
      className={`relative overflow-hidden ${className}`.trim()}
    >
      {useCustomAsset ? (
        <img
          src={cfg.src}
          alt={decorative ? '' : resolvedAlt}
          loading="lazy"
          decoding="async"
          onError={() => setHasError(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <Component />
      )}
    </div>
  );
}
