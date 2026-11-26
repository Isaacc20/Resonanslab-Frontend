import { usePageMeta } from '../lib/meta';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { LogoFragment } from '../components/LogoFragment';
import { IllustrationSlot } from '../components/IllustrationSlot';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found — Resonans',
    description: 'The page you were looking for could not be found.',
  });

  return (
    <main>
      <Section variant="base" className="min-h-[72vh] flex items-center py-24 sm:py-28">
        <LogoFragment crop="not-found" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="text-sm font-semibold tracking-wide text-[var(--eyebrow-color)]">
              404
            </p>
            <h1 className="display-heading text-4xl sm:text-6xl font-bold">
              This page isn&apos;t here.
            </h1>
            <p className="text-lg sm:text-xl font-normal leading-relaxed text-[var(--text-muted)]">
              The link may be out of date, or the page may have moved. Head back to the home page to
              find what you need.
            </p>
            <div className="pt-2">
              <Button variant="primary" href="/">
                Go home
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <IllustrationSlot
              illustrationKey="not-found-scene"
              className="aspect-[16/11] w-full rounded-[20px] shadow-[0_24px_48px_-16px_rgba(15,0,26,0.16)]"
            />
            <IllustrationSlot
              illustrationKey="map-doors"
              decorative
              className="aspect-[3/2] w-2/3 ml-auto rounded-[16px]"
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
