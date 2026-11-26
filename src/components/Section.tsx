import React, { createContext, useContext } from 'react';
import { ImageSlot } from './ImageSlot';
import type { ImageSlotKey } from '../config/images';

export type SectionVariant = 'base' | 'alt';

const SectionVariantContext = createContext<SectionVariant>('base');

export function useSectionVariant(): SectionVariant {
  return useContext(SectionVariantContext);
}

/**
 * Returns the solid card surface + soft shadow classes that always contrast
 * with the active section surface in both Light (#FFFFFF / #EFEFEF) and Dark (#1D0033 / #2C004D) themes.
 */
export function getCardSurfaceClasses(variant: SectionVariant): string {
  return variant === 'alt'
    ? 'bg-[var(--surface-card-alt)] card-shadow'
    : 'bg-[var(--surface-card)] card-shadow';
}

interface SectionProps {
  children: React.ReactNode;
  variant?: SectionVariant;
  backdropSlot?: ImageSlotKey;
  id?: string;
  className?: string;
}

/**
 * Full-width alternating surface section.
 * Note: `<section>` intentionally avoids `overflow: hidden` so `position: sticky` columns
 * work cleanly inside any section. Backdrop clipping happens inside `ImageSlot`.
 */
export function Section({
  children,
  variant = 'base',
  backdropSlot,
  id,
  className = '',
}: SectionProps) {
  const surfaceClass =
    variant === 'alt'
      ? 'bg-[var(--surface-alt)] text-[var(--text-primary)]'
      : 'bg-[var(--surface-base)] text-[var(--text-primary)]';

  return (
    <SectionVariantContext.Provider value={variant}>
      <section id={id} className={`relative py-20 sm:py-24 lg:py-32 ${surfaceClass} ${className}`}>
        {backdropSlot && (
          <ImageSlot slotKey={backdropSlot} treatment="backdrop" fadeTarget={variant} />
        )}
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">{children}</div>
      </section>
    </SectionVariantContext.Provider>
  );
}
