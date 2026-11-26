import React from 'react';
import { getCardSurfaceClasses, useSectionVariant } from './Section';

interface NumberedBlockProps {
  number: string;
  title: string;
  description?: string;
  /** Large plain numeral treatment (e.g., 1, 2, 3 without circles/badges) */
  numeralTone?: 'magenta' | 'purple';
  /** Surface context: 'card' (on base) or 'alt' (on alt section) */
  surface?: 'card' | 'alt';
  /** Optional editorial visual (e.g., supplied step icon or illustration) */
  visual?: React.ReactNode;
  className?: string;
}

export function NumberedBlock({
  number,
  title,
  description,
  numeralTone = 'magenta',
  surface,
  visual,
  className = '',
}: NumberedBlockProps) {
  const sectionVariant = useSectionVariant();
  const effectiveVariant = surface ? (surface === 'alt' ? 'alt' : 'base') : sectionVariant;
  const bgClass = getCardSurfaceClasses(effectiveVariant);
  const numColor =
    numeralTone === 'magenta'
      ? 'text-[#9C0075] dark:text-[#D94FB5]'
      : 'text-[#4B0082] dark:text-[#EFEFEF]';

  return (
    <div
      className={`rounded-[20px] ${bgClass} p-8 sm:p-10 transition-transform duration-200 ease-out hover:-translate-y-0.5 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className={`block text-5xl sm:text-6xl font-semibold leading-none tracking-tight tabular-nums ${numColor}`}
        >
          {number}
        </span>
        {visual && <div className="shrink-0">{visual}</div>}
      </div>
      <h3 className="mt-6 text-xl sm:text-2xl font-semibold leading-snug text-[var(--text-primary)]">
        {title}
      </h3>
      {description && (
        <p className="mt-3 text-base sm:text-lg font-normal leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}
