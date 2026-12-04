'use client';

import { useEffect, useRef, useState } from 'react';
import { Fold } from '@/components/Fold';
import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { COLS, ROWS, dots } from './field';
import { STRINGS } from './strings';
import './body.css';

const DOTS = dots();

/** What the study loses when one harness module is taken out. */
const LOST: Record<Locale, string[]> = {
  en: [
    'Study 2 no longer consults a coded precedent.',
    'Study 2 no longer applies the three-tier corpus rules.',
    'Study 2 no longer checks the candidate against the synopsis.',
    'The candidate keeps no justification that can be checked.',
  ],
  zh: [
    '研究二不再检索已编码先例。',
    '研究二不再套用语料三级规则。',
    '研究二不再拿候选译名对照简介。',
    '候选译名不再附带可核查的理据。',
  ],
};

/**
 * The body of the Grounded Transcreation case.
 *
 * Six plates, one per section, in the project's own words: a title pulled
 * out of a literal default, three corpus fields, a recall probe, a harness
 * that comes apart, a timeline of the proposal, and the references folded.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;

  return (
    <div className="gt-body">
      <Well section={s[0]} locale={locale} />
      <Fields section={s[2]} locale={locale} />
      <Probe section={s[1]} locale={locale} />
      <Harness section={s[3]} table={s[4]} locale={locale} />
      <Timeline section={s[5]} locale={locale} />
      <References section={s[6]} locale={locale} />
    </div>
  );
}

/* ------------------------------------------------------- shared reading */

function Reading({
  section,
  id,
  locale,
  lede = false,
}: {
  section: Section;
  id: string | null;
  locale: Locale;
  lede?: boolean;
}) {
  const heading = 'heading' in section ? section.heading : undefined;
  const paragraphs: string[] =
    'body' in section && Array.isArray(section.body[locale]) ? section.body[locale] : [];

  return (
    <>
      {heading ? (
        <h2 id={id ?? undefined} className="gt-h">
          {heading[locale]}
        </h2>
      ) : (
        <span id={id ?? undefined} />
      )}
      <div className={lede ? 'gt-lede' : 'gt-prose'}>
        {paragraphs.map((p, i) => (
          <p key={i}>{inline(p)}</p>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------- 1. the gravity well */

function Well({ section, locale }: { section: Section; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pull, setPull] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const travelled = window.innerHeight * 0.85 - box.top;
      setPull(Math.min(1, Math.max(0, travelled / (window.innerHeight * 0.55))));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    if (reduced) requestAnimationFrame(() => setPull(1));
    else measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // The official title falls toward the literal default, then climbs back out.
  const toward = Math.min(1, pull / 0.45);
  const back = Math.max(0, Math.min(1, (pull - 0.55) / 0.4));
  const sunk = toward * (1 - back);

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-wide">
          <div ref={ref} className="gt-well" role="img" aria-label={STRINGS.well.aria[locale]}>
            <p className="gt-well-source">白日焰火</p>
            <div className="gt-well-stage">
              <p className="gt-well-title" style={{ transform: `translateY(${sunk * 100}%)` }}>
                Black Coal, Thin Ice
              </p>
              <p className="gt-well-literal" style={{ opacity: 0.25 + sunk * 0.75 }}>
                Fireworks in Broad Daylight
              </p>
            </div>
            <dl className="gt-well-key">
              <div>
                <dt>{STRINGS.well.literal[locale]}</dt>
                <dd>Fireworks in Broad Daylight</dd>
              </div>
              <div>
                <dt>{STRINGS.well.released[locale]}</dt>
                <dd>Black Coal, Thin Ice</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="col-body">
          <Reading section={section} id={sectionId(section, 0)} locale={locale} lede />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- 2. three corpus fields */

const LAYERS: Record<Locale, string[]> = {
  en: ['Films', 'Series', 'Micro-dramas'],
  zh: ['电影', '剧集', '微短剧'],
};

function Fields({ section, locale }: { section: Section; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLit(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-body">
          <Reading section={section} id={sectionId(section, 2)} locale={locale} />
        </div>
        <div className="col-wide">
          <div ref={ref} className="gt-layers" data-lit={lit} role="img" aria-label={STRINGS.field.aria[locale]}>
            {LAYERS[locale].map((name) => (
              <figure key={name} className="gt-layer">
                <figcaption>{name}</figcaption>
                <svg className="gt-dots" viewBox={`0 0 ${COLS * 12} ${ROWS * 12}`} aria-hidden="true">
                  {DOTS.map((tier, i) => (
                    <circle
                      key={i}
                      data-tier={tier}
                      cx={(i % COLS) * 12 + 6}
                      cy={Math.floor(i / COLS) * 12 + 6}
                      r="3.2"
                      style={{ '--k': i } as React.CSSProperties}
                    />
                  ))}
                </svg>
              </figure>
            ))}
          </div>
          <ul className="gt-legend">
            <li data-tier="none">
              <b>55.0%</b> {STRINGS.field.none[locale]}
            </li>
            <li data-tier="some">
              <b>30.4%</b> {STRINGS.field.some[locale]}
            </li>
            <li data-tier="all">
              <b>14.6%</b> {STRINGS.field.all[locale]}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- 3. the probe */

const BARS = [
  { key: 'films', hit: 8, of: 8 },
  { key: 'releases', hit: 5, of: 12 },
  { key: 'micros', hit: 0, of: 30 },
] as const;

function Probe({ section, locale }: { section: Section; locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setGrown(true);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paragraphs = section.kind === 'prose' ? section.body[locale] : [];

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-body">
          {section.kind === 'prose' && section.heading ? (
            <h2 id={sectionId(section, 1) ?? undefined} className="gt-h">
              {section.heading[locale]}
            </h2>
          ) : null}
          {paragraphs[0] ? <p className="gt-prose">{inline(paragraphs[0])}</p> : null}
        </div>
        <div className="col-wide">
          <div ref={ref} className="gt-bars" data-grown={grown}>
            {BARS.map((bar, i) => (
              <div key={bar.key} className="gt-bar" style={{ '--i': i } as React.CSSProperties}>
                <span className="gt-bar-name">{STRINGS.probe[bar.key][locale]}</span>
                <span className="gt-bar-track">
                  <span className="gt-bar-fill" style={{ '--w': bar.hit / bar.of } as React.CSSProperties} />
                </span>
                <span className="gt-bar-count">
                  <b>
                    {bar.hit}/{bar.of}
                  </b>
                  <span>{STRINGS.probe.recalled[locale]}</span>
                </span>
              </div>
            ))}
          </div>
          {paragraphs[1] ? <p className="gt-aside">{inline(paragraphs[1])}</p> : null}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- 4. the harness, in steps */

function Harness({ section, table, locale }: { section: Section; table: Section; locale: Locale }) {
  const rows = table.kind === 'table' ? table.rows : [];
  const [open, setOpen] = useState(0);

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-body">
          <Reading section={section} id={sectionId(section, 3)} locale={locale} />
          {table.kind === 'table' && table.heading ? (
            <h3 className="gt-sub">{table.heading[locale]}</h3>
          ) : null}
        </div>
        <div className="col-wide">
          <div className="gt-steps">
            <div className="gt-step-list" role="tablist" aria-label={STRINGS.harness.aria[locale]}>
              {rows.map((row, i) => (
                <button
                  key={row[0].en}
                  type="button"
                  role="tab"
                  aria-selected={open === i}
                  className="gt-step"
                  onClick={() => setOpen(i)}
                >
                  <span className="gt-step-n">0{i + 1}</span>
                  <span className="gt-step-name">{inline(row[0][locale])}</span>
                </button>
              ))}
            </div>
            {rows[open] ? (
              <div className="gt-step-view" role="tabpanel">
                <p className="gt-step-habit">{inline(rows[open][1][locale])}</p>
                <p className="gt-step-role">{inline(rows[open][2][locale])}</p>
                <p className="gt-step-lost">
                  <b>{STRINGS.harness.lost[locale]}</b> {LOST[locale][open]}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- 5. the timeline */

const MARKS = [
  { at: 0, when: { en: 'Oct 2026', zh: '2026 年 10 月' } },
  { at: 0.2, when: { en: 'Nov 2026', zh: '2026 年 11 月' } },
  { at: 0.5, when: { en: 'Jan 2027', zh: '2027 年 1 月' } },
  { at: 1, when: { en: 'Apr 2027', zh: '2027 年 4 月' } },
];

function Timeline({ section, locale }: { section: Section; locale: Locale }) {
  const items = section.kind === 'evidence' ? section.items : [];

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-body">
          {section.kind === 'evidence' ? (
            <>
              <h2 id={sectionId(section, 5) ?? undefined} className="gt-h">
                {section.heading[locale]}
              </h2>
              <div className="gt-prose">
                {section.intro[locale].map((p, i) => (
                  <p key={i}>{inline(p)}</p>
                ))}
              </div>
            </>
          ) : null}
        </div>
        <div className="col-wide">
          <ol className="gt-gantt" aria-label={STRINGS.timeline.aria[locale]}>
            <li className="gt-gantt-rail" aria-hidden="true">
              <span />
              {MARKS.map((mark) => (
                <b key={mark.at} style={{ '--at': mark.at } as React.CSSProperties}>
                  {mark.when[locale]}
                </b>
              ))}
            </li>
            {items.map((item) => (
              <li key={item.label.en} className="gt-gantt-row" data-state={item.state}>
                <span className="gt-gantt-bar">
                  <b>{item.label[locale]}</b>
                </span>
                <span className="gt-gantt-detail">{inline(item.detail[locale])}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- 6. references */

function References({ section, locale }: { section: Section; locale: Locale }) {
  if (section.kind !== 'refs') return null;

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-wide">
          <Fold id={sectionId(section, 6)} heading={section.heading[locale]}>
            <ol className="gt-refs">
              {section.items.map((item, i) => (
                <li key={item.text}>
                  <span className="gt-refs-n">{i + 1}</span>
                  <span>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ol>
            {section.note ? <p className="gt-note">{inline(section.note[locale])}</p> : null}
          </Fold>
        </div>
      </div>
    </section>
  );
}
