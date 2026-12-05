import { Fold } from '@/components/Fold';
import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { COPY, TITLES } from '@/components/worlds/grounded-transcreation/data';
import { Fields } from './Fields';
import { Harness } from './Harness';
import { Probe } from './Probe';
import { STRINGS } from './strings';
import { Timeline } from './Timeline';
import { Well } from './Well';
import { words } from './words';
import './body.css';

type Lede = Extract<Section, { kind: 'lede' }>;
type Table = Extract<Section, { kind: 'table' }>;

const FILM = TITLES[0];

/**
 * The body of the Grounded Transcreation case, one screen per section, all on
 * the case grid (text in .col-body, plates in .col-wide or across the
 * canvas). The forms alternate: a pinned well with steps, a full-width
 * corpus field, a figure-and-text probe, the harness taken apart, a split
 * timeline, and the references folded. Every sentence is the project's own.
 *
 * The text of the two interactive sections is set here, on the server, so
 * the Chinese in them is segmented into words once and the browser hydrates
 * what the server wrote.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;
  const [lede, probe, corpus, harness, table, evidence, refs] = s;

  return (
    <div className="gt-body">
      {lede.kind === 'lede' && table.kind === 'table' ? (
        <Well
          id={sectionId(lede, 0)}
          heading={words(firstSentence(lede.body[locale][0]))}
          steps={wellSteps(lede, table, locale)}
          locale={locale}
        />
      ) : null}
      {corpus.kind === 'prose' ? <Fields section={corpus} id={sectionId(corpus, 2)} locale={locale} /> : null}
      {probe.kind === 'prose' ? <Probe section={probe} id={sectionId(probe, 1)} locale={locale} /> : null}
      {harness.kind === 'prose' && table.kind === 'table' ? (
        <Harness
          tableId={sectionId(table, 4)}
          prose={
            <Reading heading={harness.heading?.[locale]} id={sectionId(harness, 3)} paragraphs={harness.body[locale]} />
          }
          copy={harnessCopy(table, locale)}
          modules={table.rows.map((row) => ({
            name: words(inline(row[0][locale])),
            role: words(inline(row[2][locale])),
            basis: words(inline(row[1][locale])),
          }))}
        />
      ) : null}
      {evidence.kind === 'evidence' ? (
        <Timeline section={evidence} id={sectionId(evidence, 5)} locale={locale} />
      ) : null}
      <References section={refs} locale={locale} />
    </div>
  );
}

/**
 * The well's heading: the first sentence of the section's own opening
 * paragraph, which the head shows in full. The sentence stands as the
 * heading without its full stop.
 */
function firstSentence(paragraph: string): string {
  const [sentence] = paragraph.match(/^[^.。]*[.。]/u) ?? [paragraph];
  return sentence.replace(/[.。]$/u, '');
}

/** The four step cards: the film's title, DeepL's literal rendering, the self-check, the release title. */
function wellSteps(lede: Lede, table: Table, locale: Locale) {
  const check = table.rows[2];
  return [
    { label: FILM.source, body: lede.body[locale].slice(1).map((p) => words(inline(p))) },
    { label: STRINGS.well.literal[locale], body: [<em key="t">{FILM.literal}</em>] },
    { label: words(inline(check[0][locale])), body: [words(inline(check[1][locale]))] },
    { label: COPY.released[locale], body: [<em key="t">{FILM.released}</em>] },
  ];
}

/** What the harness section says around its modules. */
function harnessCopy(table: Table, locale: Locale) {
  const h = STRINGS.harness;
  return {
    heading: words(table.heading?.[locale] ?? ''),
    hint: words(h.hint[locale]),
    input: words(h.input[locale]),
    output: words(h.output[locale]),
    remove: words(h.remove[locale]),
    restore: words(h.restore[locale]),
    kept: words(h.kept[locale]),
    lost: words(h.lost[locale]),
  };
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
        <h2 id={id ?? undefined} className="cb-h2">
          {words(heading)}
        </h2>
      ) : null}
      <div className="cb-prose gt-prose">
        {paragraphs.map((p, i) => (
          <p key={i}>{words(inline(p))}</p>
        ))}
      </div>
    </>
  );
}

/**
 * The references, folded. The heading names what is inside and nothing
 * else; the count it carries in the content, how many of how many the list
 * holds, is the first line once the fold is open.
 */
function References({ section, locale }: { section: Section; locale: Locale }) {
  if (section.kind !== 'refs') return null;
  const heading = section.heading[locale];
  const [, count] = heading.match(/[（(]([^）)]*)[）)]/u) ?? [];
  const title = heading.replace(/\s*[（(][^）)]*[）)]\s*$/u, '');

  return (
    <section className="cb-band gt-band-refs" data-tone="tint">
      <div className="canvas field">
        <div className="col-wide gt-refs-col">
          <Fold id={sectionId(section, 6)} heading={title}>
            {count ? <p className="cb-small gt-caption gt-refs-count">{words(count)}</p> : null}
            <ol className="cb-small gt-refs">
              {section.items.map((item) => (
                <li key={item.text}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {words(item.text)}
                    </a>
                  ) : (
                    words(item.text)
                  )}
                </li>
              ))}
            </ol>
            {section.note ? <p className="cb-small gt-caption">{words(inline(section.note[locale]))}</p> : null}
          </Fold>
        </div>
      </div>
    </section>
  );
}
