import Image from 'next/image';
import { CountedChange } from './CountedChange';
import { EvidenceLedger } from './EvidenceLedger';
import { Exhibit } from './Exhibit';
import { Fold } from './Fold';
import { LoopDiagram } from './LoopDiagram';
import { Pipeline } from './Pipeline';
import { Reveal } from './Reveal';
import { SchemaCases } from './SchemaCases';
import { PaperCraftWalkthrough } from './worlds/PaperCraftWalkthrough';
import './stack.css';
import './case-type.css';
import { UI } from '@/content/site';
import { figureBox, WIDE_VIEWPORT, wideFigureWidth } from '@/lib/figure';
import { WORLD_FONTS } from '@/lib/fonts';
import { inline } from '@/lib/inline';
import { worldOf } from '@/lib/worlds';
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

function Heading({ text, id }: { text: string; id: string | null }) {
  return (
    <h2 id={id ?? undefined} className="mb-6 font-display text-xl leading-tight text-ink sm:text-2xl">
      {text}
    </h2>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="prose-body case-prose measure">
      {paragraphs.map((paragraph, i) => (
        <p key={i}>{inline(paragraph)}</p>
      ))}
    </div>
  );
}

/** A caption or a table note: one line of explanation where the figure needs it. */
function Note({ children }: { children: React.ReactNode }) {
  return <p className="case-caption measure mt-3 text-muted text-pretty">{children}</p>;
}

/**
 * The body of a data table, scrolling sideways in its own region on a phone.
 * Headings are ordinary text in the interface face: a table's column names are
 * content, not decoration, and do not need the small-caps treatment.
 */
function Table({ section, locale }: { section: Extract<Section, { kind: 'table' }>; locale: Locale }) {
  const label = section.heading ? section.heading[locale] : UI.facts[locale];
  return (
    <>
      <div tabIndex={0} role="region" aria-label={label} className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              {section.head.map((cell) => (
                <th
                  key={cell.en}
                  scope="col"
                  className="border-b border-rule-strong py-2.5 pr-6 align-bottom text-aux font-medium text-ink-soft"
                >
                  {cell[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="border-b border-rule py-3 pr-6 align-top text-base leading-relaxed text-ink-soft"
                  >
                    {inline(cell[locale])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {section.caption ? <Note>{inline(section.caption[locale])}</Note> : null}
    </>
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
  /** The project's slug, for sections drawn in its own world. */
  project: string;
}) {
  const id = sectionId(section, index);

  switch (section.kind) {
    /* ------------------------------------------------------------------ */
    case 'lede':
      // The lede is set large in the case-study header itself; here it has
      // nothing left to say, so a lede section renders only its follow-on
      // paragraphs, at reading size.
      return section.body[locale].length > 1 ? (
        <section className="canvas field pb-6">
          <div className="col-body">
            <div className="case-lede measure">
              {section.body[locale].slice(1).map((paragraph, i) => (
                <p key={i}>{inline(paragraph)}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null;

    /* ------------------------------------------------------------------ */
    case 'prose':
      if (section.stack) {
        // Stacked cards: each paragraph a card that sticks a little lower
        // than the last, so they pile up as the reader scrolls; the heading
        // stays with them. Not wrapped in Reveal, whose transform would break
        // the sticky positioning; the cards enter on their own (stack.css).
        return (
          <section className="canvas field py-10">
            <div className="col-body">
              <div className="stack-head">
                {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
              </div>
              <ol className="stack">
                {section.body[locale].map((paragraph, i) => (
                  <li key={i} className="stack-card" style={{ '--n': i } as React.CSSProperties}>
                    <span className="stack-n tnum" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="prose-body">{inline(paragraph)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      }
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
            <Prose paragraphs={section.body[locale]} />
            {section.note ? (
              <aside className="measure mt-6 border-l-2 border-rule-strong pl-4">
                <p className="text-aux leading-relaxed text-ink-soft text-pretty">
                  {inline(section.note[locale])}
                </p>
              </aside>
            ) : null}
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'figure': {
      const box = figureBox(section.w, section.h);
      const wide = wideFigureWidth(section.w, section.h);
      // A strip much wider than it is tall shrinks to an unreadable sliver on
      // a phone. Below sm it keeps a readable width and scrolls sideways
      // inside its frame instead.
      const strip = section.w && section.h ? section.w / section.h > 3 : false;

      return (
        <Reveal as="section" className="canvas field py-10">
          <figure className="col-body case-figure" style={{ '--wide': `${wide}px` } as React.CSSProperties}>
            <div
              tabIndex={strip ? 0 : undefined}
              role={strip ? 'region' : undefined}
              aria-label={strip ? section.alt[locale] : undefined}
              className={`case-figure-frame relative border border-rule bg-raise ${
                strip ? 'overflow-x-auto sm:overflow-hidden' : 'overflow-hidden'
              }`}
              style={{ maxWidth: `${box.width}px` }}
            >
              <Image
                src={section.src}
                alt={section.alt[locale]}
                width={section.w ?? 2400}
                height={section.h ?? 1500}
                sizes={`(min-width: ${WIDE_VIEWPORT}px) ${wide}px, ${box.sizes}`}
                className={`h-auto w-full ${strip ? 'min-w-[44rem] sm:min-w-0' : ''}`}
              />
            </div>
            <figcaption className="case-caption measure mt-3 text-muted text-pretty">
              {inline(section.caption[locale])}
              {section.full ? (
                <>
                  {' '}
                  <a
                    href={section.full}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw whitespace-nowrap text-ink"
                  >
                    {UI.fullSize[locale]} ↗
                  </a>
                </>
              ) : null}
            </figcaption>
          </figure>
        </Reveal>
      );
    }

    /* ------------------------------------------------------------------ */
    case 'metrics':
      // Each figure is drawn as a quantity, a bar filled to its share, with the
      // number beside it as text. Pairs written "a → b" draw both, the before
      // as a hairline and the after as ink, so a change reads as a length.
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
          </div>
          <div className="col-wide">
            <dl className="case-metrics">
              {section.items.map((item) => (
                <Metric key={item.label.en} item={item} locale={locale} />
              ))}
            </dl>
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'pipeline':
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            <Heading text={section.heading[locale]} id={id} />
            <Prose paragraphs={section.intro[locale]} />
            <Pipeline stages={section.stages} label={section.heading[locale]} locale={locale} />
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'schemas':
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            <Heading text={section.heading[locale]} id={id} />
            <Prose paragraphs={section.intro[locale]} />
            <SchemaCases cases={section.cases} label={section.heading[locale]} locale={locale} />
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'loops':
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            <Heading text={section.heading[locale]} id={id} />
            <Prose paragraphs={section.intro[locale]} />
          </div>
          <div className="col-wide mt-8">
            <LoopDiagram
              alt={section.alt}
              online={section.online}
              offline={section.offline}
              bandLabels={section.bandLabels}
              edgeLabels={section.edgeLabels}
              locale={locale}
            />
          </div>
          <div className="col-body">
            <Note>{inline(section.caption[locale])}</Note>
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'walkthrough':
      // A band of the project's own world, so its device sits on its own
      // ground. Not wrapped in Reveal: the device inside is sticky, and an
      // entrance transform on an ancestor would make it scroll away.
      return (
        <section
          data-world={worldOf(project)}
          className={`case-world-band py-16 sm:py-20 ${WORLD_FONTS[project] ?? ''}`.trim()}
        >
          <div className="canvas">
            <div className="field">
              <div className="col-body">
                <Heading text={section.heading[locale]} id={id} />
                <Prose paragraphs={section.intro[locale]} />
              </div>
            </div>
            <div className="mt-10">
              <PaperCraftWalkthrough steps={section.steps} locale={locale} label={UI.walkthroughSteps[locale]} />
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------------------------------ */
    case 'evidence':
      // Never folded: a study that has not been run is stated on the page,
      // where a reader skimming for evidence sees it.
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            <Heading text={section.heading[locale]} id={id} />
            <Prose paragraphs={section.intro[locale]} />
            <EvidenceLedger items={section.items} locale={locale} />
          </div>
        </Reveal>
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
        <section className="canvas field py-6">
          <div className="col-body">
            {section.heading ? (
              <Fold id={id} heading={section.heading[locale]}>
                {body}
              </Fold>
            ) : (
              body
            )}
          </div>
        </section>
      );
    }

    /* ------------------------------------------------------------------ */
    case 'table':
      // Folded unless the content says the table is the argument itself.
      // A table with no heading has nothing to fold behind, so it stays open.
      if (section.heading && section.collapsed !== false) {
        return (
          <section className="canvas field py-6">
            <div className="col-body">
              <Fold id={id} heading={section.heading[locale]}>
                <Table section={section} locale={locale} />
              </Fold>
            </div>
          </section>
        );
      }
      return (
        <Reveal as="section" className="canvas field py-10">
          <div className="col-body">
            {section.heading ? <Heading text={section.heading[locale]} id={id} /> : null}
          </div>
          <div className="col-body case-table">
            <Table section={section} locale={locale} />
          </div>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'quote':
      return (
        <Reveal as="section" className="canvas field py-14">
          <blockquote className="col-body case-quote">
            <p className="case-quote-text text-pretty">{inline(section.body[locale])}</p>
            {section.cite ? (
              <cite className="mt-5 block text-base not-italic text-muted">{section.cite[locale]}</cite>
            ) : null}
          </blockquote>
        </Reveal>
      );

    /* ------------------------------------------------------------------ */
    case 'refs':
      return (
        <section className="canvas field py-6">
          <div className="col-body">
            <Fold id={id} heading={section.heading[locale]}>
              <ol className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="measure flex gap-4 text-aux leading-relaxed text-ink-soft">
                    <span className="w-6 shrink-0 font-mono text-data text-muted tnum">{i + 1}</span>
                    <span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tint underline decoration-rule-strong underline-offset-2 hover:text-ink"
                        >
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
          </div>
        </section>
      );
  }
}

type MetricItem = Extract<Section, { kind: 'metrics' }>['items'][number];

/**
 * Parse "a / b", "a → b", "a → b" with a unit "of n", into drawable parts. A
 * value that is not a share of something, a latency or a count, is returned
 * as null and set as text only: inventing a denominator to draw it would put a
 * number on the page the content does not state.
 */
function share(item: MetricItem): { from?: number; to: number; of: number } | null {
  const value = item.value.replace(/,/g, '');
  const unitOf = item.unit?.en.match(/^of\s+(\d+)/)?.[1];
  const arrow = value.match(/^(\d+)\s*→\s*(\d+)$/);
  if (arrow && unitOf) return { from: Number(arrow[1]), to: Number(arrow[2]), of: Number(unitOf) };
  const slash = value.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (slash && Number(slash[1]) <= Number(slash[2])) return { to: Number(slash[1]), of: Number(slash[2]) };
  return null;
}

function Metric({ item, locale }: { item: MetricItem; locale: Locale }) {
  const s = share(item);
  return (
    <div className="flex flex-col border-t border-rule-strong pt-5">
      <dt className="order-3 mt-3 text-body leading-snug text-ink-soft text-pretty">
        {inline(item.label[locale])}
      </dt>
      <dd className="case-metric-value order-1 font-display font-light text-ink tnum">
        {s?.from !== undefined ? (
          <CountedChange from={s.from} to={s.to} />
        ) : (
          <span className="whitespace-nowrap">{item.value}</span>
        )}
        {/* A Chinese unit ("/ 40") reads as part of the number, so it takes
            the number's size and ink; an English one ("of 40") is a gloss. */}
        {item.unit ? (
          <span
            className={`case-metric-unit ml-2 whitespace-nowrap ${locale === 'zh' ? 'text-ink' : 'text-muted'}`}
            data-zh={locale === 'zh' ? 'true' : undefined}
          >
            {item.unit[locale]}
          </span>
        ) : null}
      </dd>
      {s ? (
        <dd className="order-2 mt-4" aria-hidden="true">
          {/* The track is the denominator. The earlier value, where there is
              one, is a hatched length under the new one, so a fall reads as
              ink giving way to the length it used to be. */}
          <span className="relative block h-2 w-full bg-rule">
            {s.from !== undefined ? (
              <span
                className="metric-before absolute inset-y-0 left-0"
                style={{ width: `${(s.from / s.of) * 100}%` }}
              />
            ) : null}
            <span
              className="absolute inset-y-0 left-0 bg-ink"
              style={{ width: `${(s.to / s.of) * 100}%` }}
            />
          </span>
        </dd>
      ) : null}
      {item.note ? (
        <dd className="case-caption order-4 mt-1.5 text-muted">{inline(item.note[locale])}</dd>
      ) : null}
    </div>
  );
}
