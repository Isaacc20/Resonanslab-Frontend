import React from 'react';
import { ImageSlot } from './ImageSlot';
import type { ImageSlotKey } from '../config/images';

interface PanelProps {
  children: React.ReactNode;
  backdropSlot?: ImageSlotKey;
  backdropPriority?: boolean;
  id?: string;
  className?: string;
}

/**
 * Solid #4B0082 purple structural panel with #EFEFEF typography.
 * Keep to 2–3 panels per page, never adjacent.
 */
export function Panel({
  children,
  backdropSlot,
  backdropPriority = true,
  id,
  className = '',
}: PanelProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-[#4B0082] py-20 text-[#EFEFEF] sm:py-24 lg:py-32 ${className}`}
    >
      {backdropSlot && (
        <ImageSlot
          slotKey={backdropSlot}
          treatment="backdrop"
          fadeTarget="purple"
          priority={backdropPriority}
        />
      )}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}
