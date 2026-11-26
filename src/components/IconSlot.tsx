export type StepIconKey = 'own-it' | 'defend-it' | 'take-it-further';

interface IconSlotProps {
  step?: 1 | 2 | 3;
  iconKey?: StepIconKey;
}

const STEP_IMAGES: Record<1 | 2 | 3, { src: string; alt: string }> = {
  1: { src: '/images/step-1.png', alt: 'Step 1: Own it' },
  2: { src: '/images/step-2.png', alt: 'Step 2: Defend it' },
  3: { src: '/images/step-3.png', alt: 'Step 3: Take it further' },
};

const KEY_TO_STEP: Record<StepIconKey, 1 | 2 | 3> = {
  'own-it': 1,
  'defend-it': 2,
  'take-it-further': 3,
};

/**
 * Displays the exact supplied pale Resonans step mark inside a solid purple vessel.
 * Step 3 carries a 4px #E8CD00 ring to highlight the newest step cleanly without touching magenta.
 */
export function IconSlot({ step, iconKey }: IconSlotProps) {
  const resolvedStep: 1 | 2 | 3 = step ?? (iconKey ? KEY_TO_STEP[iconKey] : 1);
  const { src, alt } = STEP_IMAGES[resolvedStep];
  const isNewest = resolvedStep === 3;

  return (
    <div
      className={`inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] bg-[#2C004D] p-3 ${
        isNewest ? 'ring-4 ring-[#E8CD00]' : ''
      }`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain select-none"
        loading="lazy"
      />
    </div>
  );
}
