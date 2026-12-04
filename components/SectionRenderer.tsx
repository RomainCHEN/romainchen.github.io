import Image from 'next/image';
import { Exhibit } from './Exhibit';
import { Fold } from './Fold';
import { LoopDiagram } from './LoopDiagram';
import { SchemaCases } from './SchemaCases';
import { LedgerAxis } from './case/LedgerAxis';
import { RollingValue } from './case/RollingValue';
import { Scrolly } from './case/Scrolly';
import { planFor } from './case/plan';
import { PaperCraftWalkthrough } from './worlds/PaperCraftWalkthrough';
import './stack.css';
import './case-type.css';
import { UI } from '@/content/site';
import { figureBox, WIDE_VIEWPORT, wideFigureWidth } from '@/lib/figure';
import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';

/** Slug used for the in-page contents list in the margin. */
export function sectionId(section: Section, i: number): string | null {
  if ('heading' in section && section.heading) {
    return section.heading.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
  }
  return `section-${i}`;
}

/**
 * Every section of a case study sits on the world ground the page sets, and
 * reads the world's inks and faces from the --w-* variables it inherits. The
 * form a section takes comes from components/case/plan.ts, so the content
 * stays data and no two neighbours share a form.
 */

function Heading({ text, id }: { text: string; id: string | null }) {
  return (
    <h2 id={id ?? undefined} className="case-h">
      {text}
    </h2>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="case-prose">
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{inline(paragraph)}</p>
      ))}
    </div>
  );
}

/** A caption or a table note. */
function Note({ children }: { children: React.ReactNode }) {
  return <p className="case-caption">{children}</p>;
}

/**
 * A paragraph split at its first sentence, for the forms that set a title
 * phrase beside a description. No word is dropped or rewritten: the two parts
 * together are the paragraph. A split that would break an emphasis marker, or
 * leave nothing after it, is not made.
 */
function split(paragraph: string): { head: string; rest: string } {
  // A sentence ends at a full stop followed by a capital, a digit or a quote
  // (English), or at a Chinese full stop, so "et al." and "e.g." do not split.
  const m = paragraph.match(/^(.{16,}?(?:[.!?](?=\s+["“'(]?[A-Z0-9])|[。！？]))\s*(\S[\s\S]*)$/);
  if (!m) return { head: paragraph, rest: '' };
  const [, head, rest] = m;
  if ((head.match(/\*/g) ?? []).length % 2 === 1 || (head.match(/`/g) ?? []).length % 2 === 1) {
    return { head: paragraph, rest: '' };
  }
  return { head, rest };
}

/** One section's shell: the world's spacing and the entrance. */
function Band({
  children,
  form,
  className = '',
}: {
  children: React.ReactNode;
  form: string;
  className?: string;
}) {
  return (
    <section data-form={form} className={`case-band canvas ${className}`.trim()}>
      {children}
    </section>
  );
}

/** A table: first column sticky, rows lit on hover, cards on a phone. */
function Table({ section, locale }: { section: Extract<Section, { kind: 'table' }>; locale: Locale }) {
  const label = section.heading ? section.heading[locale] : UI.facts[locale];
  const head = section.head.map((cell) => cell[locale]);
  return (
    <>
      <div tabIndex={0} role="region" aria-label={label} className="case-table-wrap w-panel">
        <table className="case-table">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" data-label={head[j]}>
                      {inline(cell[locale])}
                    </th>
                  ) : (
                    <td key={j} data-label={head[j]}>
                      {inline(cell[locale])}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {section.caption ? <Note>{inline(section.caption[locale])}</Note> : null}
    </>
  );
}

type FigureSection = Extract<Section, { kind: 'figure' }>;

/** A figure that rises out of a mask as it enters, and may leave the column on a wide screen. */
function FigurePlate({
  figure,
  locale,
  caption = true,
}: {
  figure: FigureSection;
  locale: Locale;
  caption?: boolean;
}) {
  const box = figureBox(figure.w, figure.h);
  const wide = wideFigureWidth(figure.w, figure.h);
  const strip = figure.w && figure.h ? figure.w / figure.h > 3 : false;
  return (
    <figure className="case-figure" style={{ '--box': `${box.width}px`, '--wide': `${wide}px` } as React.CSSProperties}>
      <div
        tabIndex={strip ? 0 : undefined}
        role={strip ? 'region' : undefined}
        aria-label={strip ? figure.alt[locale] : undefined}
        className={`case-figure-frame w-panel ${strip ? 'overflow-x-auto sm:overflow-hidden' : ''}`}
      >
        <Image
          src={figure.src}
          alt={figure.alt[locale]}
          width={figure.w ?? 2400}
          height={figure.h ?? 1500}
          sizes={`(min-width: ${WIDE_VIEWPORT}px) ${wide}px, ${box.sizes}`}
          className={`case-figure-img ${strip ? 'min-w-[44rem] sm:min-w-0' : ''}`}
        />
      </div>
      {caption ? (
        <figcaption className="case-caption">
          {inline(figure.caption[locale])}
          {figure.full ? (
            <>
              {' '}
              <a href={figure.full} target="_blank" rel="noopener noreferrer" className="link-draw whitespace-nowrap">
                {UI.fullSize[locale]} ↗
              </a>
            </>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

type MetricItem = Extract<Section, { kind: 'metrics' }>['items'][number];

function Metric({ item, locale }: { item: MetricItem; locale: Locale }) {
  return (
    <div className="case-metric w-panel">
      <dt className="case-metric-label">{inline(item.label[locale])}</dt>
      <dd className="case-metric-value tnum">
        <RollingValue value={item.value} />
        {item.unit ? <span className="case-metric-unit">{item.unit[locale]}</span> : null}
      </dd>
      {item.note ? <dd className="case-metric-note">{inline(item.note[locale])}</dd> : null}
    </div>
  );
}

/** Paragraphs as stacked cards: number and title phrase left, the rest right. */
function Cards({ paragraphs }: { paragraphs: string[] }) {
  return (
    <ol className="stack">
      {paragraphs.map((paragraph, i) => {
        const { head, rest } = split(paragraph);
        return (
          <li key={i} className="stack-card w-panel" style={{ '--n': i } as React.CSSProperties}>
            <span className="stack-n tnum" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="stack-title">{inline(head)}</p>
            {rest ? <p className="stack-body">{inline(rest)}</p> : null}
          </li>
        );
      })}
    </ol>
  );
}

/** Steps from paragraphs: the first sentence is the step's head. */
function paragraphSteps(paragraphs: string[]) {
  return paragraphs.map((paragraph, i) => {
    const { head, rest } = split(paragraph);
    return { key: String(i), head: inline(head), body: rest ? <p>{inline(rest)}</p> : null };
  });
}

/**
 * The plate for steps with no figure of their own: the step numbers as a
 * column of large figures, the current one in the world's accent, with its
 * head beside it. It is the steps' map, drawn.
 */
function IndexPlate({ heads }: { heads: React.ReactNode[] }) {
  return (
    <div className="index-plate w-panel" aria-hidden="true">
      {heads.map((head, i) => (
        <div key={i} className="index-plate-row" data-step={i} data-on={i === 0 ? 'true' : 'false'}>
          <span className="index-plate-n tnum">{String(i + 1).padStart(2, '0')}</span>
          <span className="index-plate-head">{head}</span>
        </div>
      ))}
    </div>
  );
}

export function SectionRenderer({
  section,
  index,
  locale,
  project,
}: {
  section: Section;
  index: number;
  locale: Locale;
  /** The project's slug: the form plan is per project. */
  project: string;
}) {
  const id = sectionId(section, index);
  const planned = planFor(project)[index];
  const form = planned?.form ?? 'pull';

  if (form === 'none') {
    // A lede's first paragraph is set in the case head; any follow-on
    // paragraphs are set here at lede size.
    if (section.kind === 'lede' && section.body[locale].length > 1) {
      return (
        <Band form="lede">
          <div className="case-lede">
            {section.body[locale].slice(1).map((paragraph, i) => (
              <p key={i}>{inline(paragraph)}</p>
            ))}
          </div>
        </Band>
      );
    }
    return null;
  }

  switch (section.kind) {
    /* ------------------------------------------------------------------ */
    case 'prose': {
      const heading = section.heading ? <Heading text={section.heading[locale]} id={id} /> : null;
      const note = section.note ? (
        <aside className="case-aside w-panel">
          <p>{inline(section.note[locale])}</p>
        </aside>
      ) : null;
      const paragraphs = section.body[locale];

      if (form === 'cards') {
        return (
          <Band form="cards">
            <div className="stack-head">{heading}</div>
            <Cards paragraphs={paragraphs} />
            {note}
          </Band>
        );
      }

      if (form === 'scrolly') {
        const steps = paragraphSteps(paragraphs);
        const plate = planned.figure ? (
          <FigurePlate figure={planned.figure} locale={locale} />
        ) : (
          <IndexPlate heads={steps.map((s) => s.head)} />
        );
        return (
          <Band form="scrolly">
            {heading}
            <Scrolly plate={plate} steps={steps} label={section.heading?.[locale] ?? ''} />
            {note}
          </Band>
        );
      }

      // Pull: the strongest line, which the content puts first, set as a
      // display quote across the column; the rest follows at reading size.
      const { head, rest } = split(paragraphs[0]);
      return (
        <Band form="pull">
          {heading}
          <p className="case-pull">{inline(head)}</p>
          <div className="case-pull-rest">
            <Prose paragraphs={[rest, ...paragraphs.slice(1)].filter(Boolean)} />
            {note}
          </div>
        </Band>
      );
    }

    /* ------------------------------------------------------------------ */
    case 'figure':
      return (
        <Band form="figure">
          <FigurePlate figure={section} locale={locale} />
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'metrics':
      return (
        <Band form="numbers">
          {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
          <dl className="case-metrics" data-count={section.items.length}>
            {section.items.map((item) => (
              <Metric key={item.label.en} item={item} locale={locale} />
            ))}
          </dl>
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'pipeline': {
      const steps = section.stages.map((stage) => ({
        key: stage.id,
        head: stage.title[locale],
        body: (
          <dl className="scrolly-dl">
            <dt>{UI.what[locale]}</dt>
            <dd>{inline(stage.what[locale])}</dd>
            <dt>{UI.why[locale]}</dt>
            <dd>{inline(stage.why[locale])}</dd>
          </dl>
        ),
      }));
      return (
        <Band form={form}>
          <Heading text={section.heading[locale]} id={id} />
          <div className="case-intro">
            <Prose paragraphs={section.intro[locale]} />
          </div>
          {form === 'cards' ? (
            <ol className="stack">
              {steps.map((s, i) => (
                <li key={s.key} className="stack-card w-panel" style={{ '--n': i } as React.CSSProperties}>
                  <span className="stack-n tnum" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="stack-title">{s.head}</p>
                  <div className="stack-body">{s.body}</div>
                </li>
              ))}
            </ol>
          ) : (
            <Scrolly
              plate={<IndexPlate heads={steps.map((s) => s.head)} />}
              steps={steps}
              label={section.heading[locale]}
            />
          )}
        </Band>
      );
    }

    /* ------------------------------------------------------------------ */
    case 'schemas':
      return (
        <Band form="compare">
          <Heading text={section.heading[locale]} id={id} />
          <div className="case-intro">
            <Prose paragraphs={section.intro[locale]} />
          </div>
          <div className="case-compare w-panel">
            <SchemaCases cases={section.cases} label={section.heading[locale]} locale={locale} />
          </div>
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'loops':
      return (
        <Band form="diagram">
          <Heading text={section.heading[locale]} id={id} />
          <div className="case-intro">
            <Prose paragraphs={section.intro[locale]} />
          </div>
          <div className="case-diagram w-panel">
            <LoopDiagram
              alt={section.alt}
              online={section.online}
              offline={section.offline}
              bandLabels={section.bandLabels}
              edgeLabels={section.edgeLabels}
              locale={locale}
            />
          </div>
          <Note>{inline(section.caption[locale])}</Note>
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'walkthrough':
      // A deeper band of the same world ground, so its device has a stage.
      // Not animated as a whole: the device inside is sticky.
      return (
        <section data-form="walkthrough" className="case-band case-walk">
          <div className="canvas">
            <Heading text={section.heading[locale]} id={id} />
            <div className="case-intro">
              <Prose paragraphs={section.intro[locale]} />
            </div>
            <div className="mt-10">
              <PaperCraftWalkthrough steps={section.steps} locale={locale} label={UI.walkthroughSteps[locale]} />
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------------------------------ */
    case 'evidence':
      // Never folded: a study that has not been run is stated on the page.
      return (
        <Band form="ledger">
          <Heading text={section.heading[locale]} id={id} />
          <div className="case-intro">
            <Prose paragraphs={section.intro[locale]} />
          </div>
          <LedgerAxis items={section.items} locale={locale} />
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'exhibit': {
      const body = (
        <>
          {section.intro ? <Prose paragraphs={section.intro[locale]} /> : null}
          <div className="mt-6">
            <Exhibit blocks={section.blocks} locale={locale} />
          </div>
          {section.caption ? <Note>{inline(section.caption[locale])}</Note> : null}
        </>
      );
      return (
        <Band form="fold">
          {section.heading ? (
            <Fold id={id} heading={section.heading[locale]}>
              {body}
            </Fold>
          ) : (
            body
          )}
        </Band>
      );
    }

    /* ------------------------------------------------------------------ */
    case 'table':
      // Folded unless the content says the table is the argument itself.
      if (section.heading && section.collapsed !== false) {
        return (
          <Band form="table">
            <Fold id={id} heading={section.heading[locale]}>
              <Table section={section} locale={locale} />
            </Fold>
          </Band>
        );
      }
      return (
        <Band form="table">
          {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
          <Table section={section} locale={locale} />
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'quote':
      return (
        <Band form="quote">
          <blockquote className="case-quote">
            <p className="case-quote-text">{inline(section.body[locale])}</p>
            {section.cite ? <cite className="case-quote-cite">{section.cite[locale]}</cite> : null}
          </blockquote>
        </Band>
      );

    /* ------------------------------------------------------------------ */
    case 'refs':
      return (
        <Band form="fold">
          <Fold id={id} heading={section.heading[locale]}>
            <ol className="case-refs">
              {section.items.map((item, i) => (
                <li key={i}>
                  <span className="case-refs-n tnum">{i + 1}</span>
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
            {section.note ? <Note>{inline(section.note[locale])}</Note> : null}
          </Fold>
        </Band>
      );

    case 'lede':
      return null;
  }
}
