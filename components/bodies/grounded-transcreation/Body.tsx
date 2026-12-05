import { Fold } from '@/components/Fold';
import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { Fields } from './Fields';
import { Harness } from './Harness';
import { Probe } from './Probe';
import { Timeline } from './Timeline';
import { Well } from './Well';
import './body.css';

/**
 * The body of the Grounded Transcreation case, one screen per section, all on
 * the case grid (text in .col-body, plates in .col-wide or across the
 * canvas). The forms alternate: a pinned well with steps, a full-width
 * corpus field, a figure-and-text probe, the harness taken apart, a split
 * timeline, and the references folded. Every sentence is the project's own.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;
  const [lede, probe, corpus, harness, table, evidence, refs] = s;

  return (
    <div className="gt-body">
      {lede.kind === 'lede' && table.kind === 'table' ? (
        <Well id={sectionId(lede, 0)} intro={lede.body[locale].slice(1)} check={table.rows[2]} locale={locale} />
      ) : null}
      {corpus.kind === 'prose' ? <Fields section={corpus} id={sectionId(corpus, 2)} locale={locale} /> : null}
      {probe.kind === 'prose' ? <Probe section={probe} id={sectionId(probe, 1)} locale={locale} /> : null}
      {harness.kind === 'prose' && table.kind === 'table' ? (
        <Harness
          section={harness}
          id={sectionId(harness, 3)}
          table={table}
          tableId={sectionId(table, 4)}
          locale={locale}
        />
      ) : null}
      {evidence.kind === 'evidence' ? (
        <Timeline section={evidence} id={sectionId(evidence, 5)} locale={locale} />
      ) : null}
      <References section={refs} locale={locale} />
    </div>
  );
}

/** A section's heading and paragraphs, in the reading column. */
export function Reading({
  heading,
  id,
  paragraphs,
}: {
  heading?: string;
  id: string | null;
  paragraphs: string[];
}) {
  return (
    <>
      {heading ? (
        <h2 id={id ?? undefined} className="gt-h">
          {heading}
        </h2>
      ) : null}
      <div className="gt-prose">
        {paragraphs.map((p, i) => (
          <p key={i}>{inline(p)}</p>
        ))}
      </div>
    </>
  );
}

function References({ section, locale }: { section: Section; locale: Locale }) {
  if (section.kind !== 'refs') return null;

  return (
    <section className="gt-band gt-band-refs">
      <div className="canvas field">
        <div className="col-wide gt-refs-col">
          <Fold id={sectionId(section, 6)} heading={section.heading[locale]}>
            <ol className="gt-refs">
              {section.items.map((item) => (
                <li key={item.text}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.text}
                    </a>
                  ) : (
                    item.text
                  )}
                </li>
              ))}
            </ol>
            {section.note ? <p className="gt-caption">{inline(section.note[locale])}</p> : null}
          </Fold>
        </div>
      </div>
    </section>
  );
}
