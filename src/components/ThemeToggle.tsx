import { useTheme } from './ThemeProvider';

interface ThemeToggleProps {
  onPurple?: boolean;
}

/**
 * Solid sun/moon toggle for switching between light and dark themes.
 * Uses filled geometry (no thin hairlines) to match the Resonans visual language.
 */
export function ThemeToggle({ onPurple = false }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`res-focus inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] transition-transform duration-150 active:scale-95 cursor-pointer ${
        onPurple
          ? 'bg-[#1D0033] text-[#EFEFEF] hover:bg-[#2C004D]'
          : 'bg-[#FFFFFF] text-[#0F001A] dark:bg-[#1D0033] dark:text-[#EFEFEF] shadow-[3px_3px_0_0_#0F001A] dark:shadow-none hover:translate-y-[-1px]'
      }`}
    >
      {isDark ? (
        /* Solid Sun */
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
          <rect x="10.75" y="1.5" width="2.5" height="3.5" rx="1.25" />
          <rect x="10.75" y="19" width="2.5" height="3.5" rx="1.25" />
          <rect x="1.5" y="10.75" width="3.5" height="2.5" rx="1.25" />
          <rect x="19" y="10.75" width="3.5" height="2.5" rx="1.25" />
          <rect x="4.2" y="4.2" width="3.2" height="2.5" rx="1.25" transform="rotate(45 5.8 5.45)" />
          <rect x="16.6" y="16.6" width="3.2" height="2.5" rx="1.25" transform="rotate(45 18.2 17.85)" />
          <rect x="16.6" y="4.9" width="3.2" height="2.5" rx="1.25" transform="rotate(-45 18.2 6.15)" />
          <rect x="4.2" y="17.3" width="3.2" height="2.5" rx="1.25" transform="rotate(-45 5.8 18.55)" />
        </svg>
      ) : (
        /* Solid Moon */
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
        </svg>
      )}
    </button>
  );
}
