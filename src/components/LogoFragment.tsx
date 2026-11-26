import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export type FragmentCrop =
  | 'hero-right'
  | 'top-bleed'
  | 'left-edge'
  | 'bottom-right'
  | 'top-left'
  | 'not-found';

interface LogoFragmentProps {
  crop: FragmentCrop;
  onPurple?: boolean;
  parallax?: boolean;
  className?: string;
}

/**
 * Reusable CSS-cropped, blurred Resonans mark fragment.
 * Uses the exact uploaded mark asset cropped via container overflow and positioning.
 * Supports subtle compositor-only scroll glide when `parallax` is enabled.
 */
export function LogoFragment({
  crop,
  onPurple = false,
  parallax = false,
  className = '',
}: LogoFragmentProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const yShift = useTransform(scrollY, [0, 700], [0, 56]);

  const positionClasses: Record<FragmentCrop, string> = {
    'hero-right':
      'top-1/2 -translate-y-1/2 right-0 translate-x-[52%] max-[480px]:translate-x-[68%] h-[135vh] w-[135vh] max-[480px]:h-[85vh] max-[480px]:w-[85vh]',
    'top-bleed':
      'top-0 -translate-y-[58%] right-[8%] max-[480px]:-translate-y-[68%] max-[480px]:right-[-18%] h-[680px] w-[680px] max-[480px]:h-[420px] max-[480px]:w-[420px]',
    'left-edge':
      'top-1/2 -translate-y-1/2 left-0 -translate-x-[58%] max-[480px]:-translate-x-[72%] h-[780px] w-[780px] max-[480px]:h-[440px] max-[480px]:w-[440px]',
    'bottom-right':
      'bottom-0 translate-y-[48%] right-0 translate-x-[42%] max-[480px]:translate-x-[62%] h-[720px] w-[720px] max-[480px]:h-[420px] max-[480px]:w-[420px]',
    'top-left':
      'top-0 -translate-y-[45%] left-0 -translate-x-[45%] max-[480px]:-translate-x-[64%] h-[660px] w-[660px] max-[480px]:h-[380px] max-[480px]:w-[380px]',
    'not-found':
      'top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 h-[720px] w-[720px] max-[480px]:h-[420px] max-[480px]:w-[420px]',
  };

  const colorClasses = onPurple
    ? 'opacity-50 brightness-[0.55] saturate-[1.15]'
    : 'opacity-[0.09] dark:opacity-50';

  const imgEl = (
    <img
      src="/images/mark-purple.png"
      alt=""
      className={`h-full w-full object-contain blur-[16px] ${colorClasses}`}
      loading="lazy"
    />
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-0 overflow-hidden ${positionClasses[crop]} ${className}`}
    >
      {parallax && !prefersReduced ? (
        <motion.div style={{ y: yShift }} className="h-full w-full">
          {imgEl}
        </motion.div>
      ) : (
        imgEl
      )}
    </div>
  );
}
