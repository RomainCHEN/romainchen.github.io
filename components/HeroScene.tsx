'use client';

import { useEffect, useRef } from 'react';
import { Statement } from './Statement';
import type { Locale } from '@/content/types';

/** How far the statement recedes in the second half of the scene. */
const SCALE = 0.8;
const LIFT = 0.14;

/**
 * The opening scene, driven by scroll position rather than by time.
 *
 * The stage holds the statement and the line under it. Over roughly 85vh of
 * scrolling on a wide screen, while the first chapter comes up and covers it,
 * and over 80vh pinned on a phone, the scene plays frame by frame:
 *
 *   first half   nothing moves and the remaining marks are drawn, because a
 *                mark drawn on a sliding line is illegible;
 *   second half  the statement recedes to 0.8 and lifts, at full ink.
 *
 * Every value is a function of scroll position, so scrolling back up runs it
 * backwards exactly.
 *
 * The scene writes `--scene-p` onto the stage; the scrubbed marks read it in
 * CSS, so drawing them costs no render per frame.
 *
 * Under reduced motion none of this happens: nothing pins, nothing scales, the
 * marks are complete, and the page is an ordinary document. The same holds
 * with scripting off, which is why the markup is the finished layout and GSAP
 * only adjusts it.
 */
export function HeroScene({
  locale,
  /** The line under the statement, which stays with it while it is pinned. */
  note,
}: {
  locale: Locale;
  note: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const statement = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const pinned = stage.current;
    const words = statement.current;
    if (!host || !pinned || !words) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Until the scene is live the scrubbed marks wait undrawn, so they are
    // drawn by the reader's scroll rather than appearing complete and then
    // jumping back to nothing when the library arrives.
    pinned.style.setProperty('--scene-p', '0');

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    // Loaded on demand: the library is only needed once the scene is live, and
    // the home page should not pay for it before its first paint.
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      /**
       * Height the receding statement gives up. Scaled from its top-left corner
       * and lifted by a share of its own height, its visual bottom ends at
       * (SCALE - LIFT) of where it started.
       */
      const freed = () => words.offsetHeight * (1 - (SCALE - LIFT));

      const media = gsap.matchMedia();
      media.add(
        {
          desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
          phone: '(max-width: 899px) and (prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { desktop } = context.conditions as { desktop: boolean };

          const timeline = gsap
            .timeline({ paused: true })
            .to({}, { duration: 0.45 })
            .to(
              words,
              {
                // Receding is scale and lift only. The type stays at full
                // ink: the statement and the line under it are still being
                // read when the scene ends, and a faded end state leaves
                // them below contrast for as long as they are on screen.
                scale: SCALE,
                yPercent: -LIFT * 100,
                transformOrigin: 'left top',
                ease: 'none',
                duration: 0.55,
              },
              0.45,
            );

          const shared = {
            scrub: true,
            animation: timeline,
            invalidateOnRefresh: true,
            onUpdate: (self: ScrollTrigger) => pinned.style.setProperty('--scene-p', self.progress.toFixed(4)),
            // The masthead stays put while the scene plays: the scene is long,
            // and the home page is where a reader most often wants the nav.
            onToggle: (self: ScrollTrigger) =>
              document.documentElement.toggleAttribute('data-scene', self.isActive),
          };

          // On a wide screen the opening is the first page of the stack and
          // sticks in CSS (see "Pages" in worlds.css); the scene plays while
          // the first chapter comes up over it, so nothing pins here.
          // On a phone the pages are ordinary blocks, so the scene pins the
          // statement itself and gives back the height it frees by receding,
          // or a gap that size opens under it when the pin releases.
          const trigger = desktop
            ? ScrollTrigger.create({
                ...shared,
                trigger: pinned,
                start: 0,
                end: () => `+=${window.innerHeight * 0.85}`,
              })
            : ScrollTrigger.create({
                ...shared,
                trigger: pinned,
                start: 'top top',
                end: () => `+=${window.innerHeight * 0.8}`,
                pin: pinned,
                pinSpacing: true,
                onRefresh: () => {
                  host.style.marginBottom = `${-freed()}px`;
                },
              });

          // Fonts settle after the first layout and move every box; re-read the
          // trigger's geometry once they have.
          document.fonts.ready.then(() => ScrollTrigger.refresh());

          return () => {
            trigger.kill();
            timeline.kill();
            document.documentElement.removeAttribute('data-scene');
            host.style.marginBottom = '';
            gsap.set(words, { clearProps: 'all' });
          };
        },
      );

      cleanup = () => {
        media.revert();
        pinned.style.removeProperty('--scene-p');
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={root}>
      <div ref={stage}>
        {/* The first screen: the statement and the line under it. It stops
            15svh short of the fold, so the first chapter's ground and the
            top of its stage show under it and say the page goes on. */}
        <div className="canvas flex min-h-[calc(85svh-var(--masthead-h))] flex-col justify-center pt-8 pb-12">
          <div ref={statement} data-edge="canvas" className="will-change-transform">
            <Statement locale={locale} />
            <div className="mt-8 sm:mt-10">{note}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
