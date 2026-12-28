'use client';

import { useEffect, useRef } from 'react';
import { ChapterStage } from './ChapterStage';
import { PROJECTS } from '@/content/projects';
import type { L, Locale } from '@/content/types';
import { WORLD_FONTS } from '@/lib/fonts';
import { inline } from '@/lib/inline';
import { THREAD_LINE } from '@/lib/ink';
import { listingLine, natureAndRole } from '@/lib/project-meta';
import { worldOf } from '@/lib/worlds';

/** The three real beats of the home page's one scroll-driven scene, in order. */
const BEAT_SLUGS = ['papercraft', 'spokely', 'grounded-transcreation'] as const;

/** The rail's short display names; the stage's own chapter carries the full title. */
const BEAT_TITLES: Record<string, L> = {
  papercraft: { en: 'PaperCraft', zh: 'PaperCraft' },
  spokely: { en: 'Spokely', zh: 'Spokely' },
  'grounded-transcreation': { en: 'Grounded Transcreation', zh: '有据可依的影视剧片名译创' },
};

const COPY = {
  title: { en: 'The judgement thread', zh: '红墨判断线' },
  lede: {
    en: 'Three projects along the line: the model drafts, the person decides, and the code holds the edge.',
    zh: '三个项目各守一处，模型出初稿，人做决定，程序守住边界。',
  },
} satisfies Record<string, L>;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * How present a beat is at scroll progress `p`.
 *
 * Each beat holds through its reading window and gives way to the next over a
 * short gap:
 *   PaperCraft            p 0.00–0.32, leaves 0.32–0.36
 *   Spokely               p 0.36–0.64, leaves 0.64–0.68
 *   Grounded Transcreation p 0.68–1.00 (drawing the line to its end)
 */
function beatWeight(index: number, p: number): number {
  const entering = easeOutCubic(clamp01((p - 0.32) / 0.04));
  const leaving = easeOutCubic(clamp01((p - 0.64) / 0.04));
  if (index === 0) return 1 - entering;
  if (index === 1) return entering * (1 - leaving);
  return leaving;
}

/**
 * The home page's one scroll-driven moment: a continuous red-pen line drawn
 * down the left rail as the reader scrolls, lighting three real project
 * stages in turn on the right. The stages are the project's own components,
 * never a drawing of them.
 *
 * On a wide screen with motion allowed, the section is 340svh tall and its
 * inner stage sticks for one viewport: one passive scroll listener wakes a
 * single requestAnimationFrame, which writes `--thread-p` and each stage's
 * opacity and translate3d directly to the DOM (never React state). It stops
 * when the section leaves the viewport or the tab is hidden.
 *
 * Everywhere else, and without scripting, CSS lays the same markup out as a
 * compact vertical stack of three cards with the ink line complete. Nothing
 * is hidden behind a script.
 */
export function JudgementThread({ locale }: { locale: Locale }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const desktop = window.matchMedia('(min-width: 900px)');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const visuals = [...root.querySelectorAll<HTMLElement>('[data-thread-visual]')];
    const copies = [...root.querySelectorAll<HTMLElement>('[data-thread-copy]')];
    const fits = visuals.map((slot) => ({
      slot,
      inner: slot.querySelector<HTMLElement>('.thread-visual-fit'),
      zoom: 1,
    }));

    let active = false;
    let inView = false;
    let frame = 0;
    let fitFrame = 0;
    let lastP = Number.NaN;
    let top = 0;
    let range = 1;
    let resizeObserver: ResizeObserver | undefined;

    const apply = (p: number) => {
      const clamped = clamp01(p);
      root.style.setProperty('--thread-p', clamped.toFixed(4));
      visuals.forEach((visual, i) => {
        const weight = beatWeight(i, clamped);
        visual.style.opacity = weight.toFixed(3);
        visual.style.transform = `translate3d(0, ${((1 - weight) * 18).toFixed(2)}px, 0)`;
        visual.dataset.active = weight > 0.5 ? 'true' : 'false';
        if (weight > 0.5) visual.removeAttribute('aria-hidden');
        else visual.setAttribute('aria-hidden', 'true');
        copies[i]?.style.setProperty('--on', weight.toFixed(3));
      });
    };

    const readNow = () => {
      const p = (window.scrollY - top) / range;
      lastP = p;
      apply(p);
    };

    const measure = () => {
      const rect = root.getBoundingClientRect();
      top = rect.top + window.scrollY;
      range = Math.max(1, root.offsetHeight - window.innerHeight);
    };

    const fit = () => {
      if (!active) return;
      for (const item of fits) {
        if (!item.inner) continue;
        const { slot, inner } = item;
        inner.style.width = '720px';
        const naturalH = inner.offsetHeight / item.zoom;
        const slotW = slot.clientWidth;
        const slotH = slot.clientHeight;
        if (!naturalH || !slotW || !slotH) continue;
        const next = Math.max(0.35, Math.min(slotW / 720, (slotH - 8) / naturalH, 1.2));
        if (Math.abs(next - item.zoom) > 0.002) {
          item.zoom = next;
          inner.style.zoom = next.toFixed(4);
        }
      }
    };

    const tick = () => {
      frame = 0;
      if (!active || !inView || document.hidden) return;
      const p = (window.scrollY - top) / range;
      if (Number.isNaN(lastP) || Math.abs(p - lastP) > 0.0001) {
        lastP = p;
        apply(p);
      }
    };

    const wake = () => {
      if (!active || !inView || document.hidden || frame) return;
      frame = window.requestAnimationFrame(tick);
    };

    const onScroll = () => wake();
    const onVisibility = () => wake();
    const onResize = () => {
      if (!active) return;
      measure();
      fit();
      wake();
    };

    const io = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView && active) {
        measure();
        readNow();
        wake();
      }
    });
    io.observe(root);

    const enable = () => {
      if (active) return;
      active = true;
      top = 0;
      range = 1;
      fits.forEach((item) => {
        item.zoom = 1;
        if (item.inner) item.inner.style.zoom = '';
      });
      measure();
      fit();
      lastP = Number.NaN;
      readNow();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVisibility);
      resizeObserver = new ResizeObserver(() => {
        if (!active || fitFrame) return;
        fitFrame = window.requestAnimationFrame(() => {
          fitFrame = 0;
          if (!active) return;
          measure();
          fit();
          wake();
        });
      });
      fits.forEach((item) => resizeObserver?.observe(item.slot));
      wake();
    };

    const disable = () => {
      if (!active) return;
      active = false;
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      if (fitFrame) {
        window.cancelAnimationFrame(fitFrame);
        fitFrame = 0;
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver?.disconnect();
      resizeObserver = undefined;
      root.style.removeProperty('--thread-p');
      visuals.forEach((visual) => {
        visual.style.opacity = '';
        visual.style.transform = '';
        visual.dataset.active = visual.dataset.index === '0' ? 'true' : 'false';
        visual.removeAttribute('aria-hidden');
      });
      copies.forEach((copy) => copy.style.removeProperty('--on'));
      fits.forEach((item) => {
        item.zoom = 1;
        if (item.inner) {
          item.inner.style.width = '';
          item.inner.style.zoom = '';
        }
      });
      lastP = Number.NaN;
    };

    const sync = () => {
      if (desktop.matches && motion.matches) enable();
      else disable();
    };

    sync();
    desktop.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    const fonts = document.fonts?.ready;
    fonts?.then(() => {
      if (!active) return;
      measure();
      fit();
      lastP = Number.NaN;
      readNow();
    });

    return () => {
      disable();
      io.disconnect();
      desktop.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  const beats = BEAT_SLUGS.map((slug) => {
    const project = PROJECTS.find((item) => item.slug === slug);
    if (!project) throw new Error(`JudgementThread: no project "${slug}"`);
    return project;
  });

  return (
    <section ref={rootRef} className="thread" aria-labelledby="thread-title">
      <div className="thread-sticky">
        <div className="canvas thread-canvas">
          <header className="thread-head">
            <h2 id="thread-title" className="thread-title">
              {COPY.title[locale]}
            </h2>
            <p className="thread-lede">{COPY.lede[locale]}</p>
          </header>
          <div className="thread-deck">
            <svg
              className="thread-line"
              viewBox="0 0 32 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d={THREAD_LINE} pathLength={1} />
            </svg>
            {beats.map((project, index) => (
              <article
                key={project.slug}
                className="thread-beat"
                style={{ '--i': index } as React.CSSProperties}
              >
                <div className="thread-copy" data-thread-copy style={{ gridRow: index + 1 }}>
                  <span className="thread-no" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="thread-name">{BEAT_TITLES[project.slug]?.[locale] ?? project.title}</h3>
                  <p className="thread-line-text">{inline(listingLine(project, locale))}</p>
                  <p className="thread-role">{natureAndRole(project, locale)}</p>
                  <p className="thread-figure">
                    <b>{project.chapter.figure}</b>
                    <span>{project.chapter.stat[locale]}</span>
                  </p>
                </div>
                <div
                  className={`thread-visual ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
                  data-world={worldOf(project.slug)}
                  data-thread-visual
                  data-index={index}
                  data-active={index === 0 ? 'true' : 'false'}
                >
                  <div className="thread-visual-fit">
                    <ChapterStage project={project} locale={locale} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="thread-apron" aria-hidden="true" />
      </div>
    </section>
  );
}
