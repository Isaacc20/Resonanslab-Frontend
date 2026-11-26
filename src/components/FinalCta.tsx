import { Panel } from './Panel';
import { Button } from './Button';
import { FadeUp } from './FadeUp';
import { PrivacyNote } from './PrivacyNote';
import { LogoFragment } from './LogoFragment';

interface FinalCtaProps {
  pageName: string;
}

/**
 * Purple panel final call to action appearing at the end of every page.
 * Displays the large, sharp full light logo and primary "Book a free check" CTA.
 */
export function FinalCta({ pageName }: FinalCtaProps) {
  return (
    <Panel className="py-24 sm:py-28 lg:py-32">
      <LogoFragment crop="bottom-right" onPurple />
      <FadeUp>
        <div className="relative z-10 max-w-3xl space-y-8">
          <img
            src="/images/logo-full-light.png"
            alt="Resonans"
            className="h-14 sm:h-16 lg:h-20 w-auto object-contain"
          />
          <h2 className="display-heading text-3xl sm:text-5xl font-bold text-[#EFEFEF]">
            See which doors your project could{' '}
            <span className="text-[#D94FB5]">open.</span>
          </h2>
          <div className="space-y-3 pt-2">
            <Button
              variant="primary"
              isHelpDesk
              trackEvent="help_desk_click"
              pageName={`${pageName}:final_cta`}
            >
              Book a free call
            </Button>
            <PrivacyNote onPurple />
          </div>
        </div>
      </FadeUp>
    </Panel>
  );
}
