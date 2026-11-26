// import { Link } from 'react-router-dom';

interface PrivacyNoteProps {
  onPurple?: boolean;
  className?: string;
}

/**
 * Required consent line placed near every form or payment button.
 */
export function PrivacyNote({ onPurple: _onPurple = false, className: _className = '' }: PrivacyNoteProps) {
  return null;
  /*
  return (
    <p
      className={`text-sm font-normal leading-relaxed ${
        onPurple ? 'text-[#EFEFEF]/85' : 'text-[var(--text-muted)]'
      } ${className}`}
    >
      By continuing you agree to our{' '}
      <Link
        to="/privacy"
        className={`res-focus font-semibold underline decoration-2 underline-offset-4 ${
          onPurple
            ? 'text-[#EFEFEF] hover:opacity-80'
            : 'text-[#9C0075] dark:text-[#EFEFEF] hover:opacity-80'
        }`}
      >
        Privacy policy
      </Link>
      .
    </p>
  );
  */
}
