import { Statement } from './Statement';
import type { Locale } from '@/content/types';

/**
 * The opening scene: the statement and the line under it, on the first
 * screen's paper. It stops 15svh short of the fold, so the next block shows
 * under it and says the page goes on.
 *
 * It is plain markup on purpose. The statement's own pen marks draw once on
 * arrival and stay; nothing here is pinned or scrubbed, so the first screen is
 * the same finished page with or without scripting and under reduced motion.
 */
export function HeroScene({
  locale,
  /** The line under the statement. */
  note,
}: {
  locale: Locale;
  note: React.ReactNode;
}) {
  return (
    <div className="hero-scene">
      <div className="canvas flex min-h-[calc(85svh-var(--masthead-h))] flex-col justify-center pt-8 pb-12">
        <div data-edge="canvas">
          <Statement locale={locale} />
          <div className="mt-8 sm:mt-10">{note}</div>
        </div>
      </div>
    </div>
  );
}
