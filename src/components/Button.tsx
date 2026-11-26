import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  buildHelpDeskUrl,
  buildOutboundUrl,
  isPlaceholder,
  track,
  type TrackEventName,
} from '../lib/track';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onPurple?: boolean;
  href?: string;
  isHelpDesk?: boolean;
  external?: boolean;
  trackEvent?: TrackEventName;
  pageName?: string;
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

/**
 * Resonans primary and secondary action button (weight 600).
 * - Primary: #E8CD00 fill, #0F001A semibold text, 12px radius, chunky 4px solid #0F001A offset shadow in light theme.
 * - Secondary: #4B0082 fill with #EFEFEF text (#1D0033 fill on purple panels). No outline buttons.
 * - Visible 4px focus ring on every interactive state.
 */
export function Button({
  children,
  variant = 'primary',
  onPurple = false,
  href,
  isHelpDesk = false,
  external = false,
  trackEvent,
  pageName = 'unknown',
  onClick,
  className = '',
  fullWidth = false,
}: ButtonProps) {
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  const baseStyles =
    'res-focus inline-flex items-center justify-center gap-2 rounded-[12px] px-7 py-3.5 text-base font-semibold leading-none whitespace-nowrap shrink-0 transition-transform duration-150 ease-out cursor-pointer min-h-[48px]';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#E8CD00] text-[#0F001A] shadow-[4px_4px_0_0_#0F001A] dark:shadow-none hover:-translate-y-0.5 active:translate-y-0'
      : onPurple
        ? 'bg-[#1D0033] text-[#EFEFEF] hover:bg-[#2C004D]'
        : 'bg-[#4B0082] text-[#EFEFEF] hover:bg-[#3B0066]';

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClass = `${baseStyles} ${variantStyles} ${widthClass} ${className}`.trim();

  if (isHelpDesk) {
    const targetUrl = buildHelpDeskUrl();
    return (
      <a
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.currentTarget.href = buildHelpDeskUrl();
          track(trackEvent ?? 'help_desk_click', pageName);
          onClick?.();
        }}
        className={combinedClass}
      >
        {children}
      </a>
    );
  }

  if (href && (external || href.startsWith('http') || isPlaceholder(href))) {
    const resolved = buildOutboundUrl(href);

    if (!resolved) {
      return (
        <div className={fullWidth ? 'w-full' : 'inline-block'}>
          <button
            type="button"
            onClick={() => {
              if (trackEvent) track(trackEvent, pageName);
              setPlaceholderNotice(`Link pending configuration: ${href}`);
              onClick?.();
            }}
            className={combinedClass}
          >
            {children}
          </button>
          {placeholderNotice && (
            <p className="mt-2.5 text-sm font-normal opacity-85" role="status">
              {placeholderNotice}
            </p>
          )}
        </div>
      );
    }

    return (
      <a
        href={resolved}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          if (trackEvent) track(trackEvent, pageName);
          onClick?.();
        }}
        className={combinedClass}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link to={href} onClick={onClick} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (trackEvent) track(trackEvent, pageName);
        onClick?.();
      }}
      className={combinedClass}
    >
      {children}
    </button>
  );
}
