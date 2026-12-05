import { sectionId } from '@/components/SectionRenderer';
import type { L, Locale, Project, Section } from '@/content/types';
import { WORLD_FONTS } from '@/lib/fonts';
import { inline } from '@/lib/inline';
import { Compare } from './Compare';
import { Figure } from './Figure';
import { Flips } from './Flips';
import { LedeScore } from './LedeScore';
import { Marks } from './Marks';
import { Meters } from './Meters';
import { Pipeline } from './Pipeline';
import { Rehearsal } from './Rehearsal';
import { Staff } from './Staff';
import { STRINGS } from './strings';
import './body.css';
import './parts.css';
import './stage.css';

/**
 * Spokely's case body: the page read as a score.
 *
 * The content's order is the page's order, and each section takes a spread
 * form that its neighbour does not (COMPOSITION.md): the scored lede that the
 * scroll draws, the meters, a text and slider split, the cover, a figure and
 * legend split, the pipeline pinned against scrolling stages, a text and
 * stage split, the teleprompter, counter-findings as text and then as cards,
 * the research page, the evidence staff and the references. One protagonist
 * a screen, and the left edge is the body column's throughout.
 *
 * Every band is a .cb-band on one of the case body's two grounds
 * (app/case-body.css). The band after the page head stands on the neutral
 * ground and the bands alternate from there, so the ground under a section
 * is written next to the section itself.
 *
 * The content's shape is asserted, not assumed: a section that moves or
 * changes kind fails the build here rather than drawing the wrong spread.
 */
type Of<K extends Section['kind']> = Extract<Section, { kind: K }>;

function at<K extends Section['kind']>(sections: Section[], i: number, kind: K): Of<K> {
  const section = sections[i];
  if (!section || section.kind !== kind) {
    throw new Error(`spokely body: section ${i} is ${section?.kind ?? 'missing'}, expected ${kind}`);
  }
  return section as Of<K>;
}

function Band({
  id,
  form,
  tone,
  children,
}: {
  id: string | null;
  form: string;
  /** The world's own ground; left off, the band is on the neutral ground. */
  tone?: 'tint';
  children: React.ReactNode;
}) {
  return (
    <section id={id ?? undefined} data-form={form} data-tone={tone} className="spb-band cb-band">
      <div className="canvas">
        <div className="field">{children}</div>
      </div>
    </section>
  );
}

function Head({ text }: { text: string }) {
  return <h2 className="spb-head cb-h2">{inline(text)}</h2>;
}

function Prose({ lines, id }: { lines: string[]; id?: string }) {
  return (
    <div className="spb-prose cb-prose" id={id}>
      {lines.map((line, i) => (
        <p key={i}>{inline(line)}</p>
      ))}
    </div>
  );
}

/**
 * The score panel's six layer toggles, in the source's own pixels
 * (score-notation.webp). The toggles are what the figure's caption talks
 * about, so they are shown large enough to read.
 */
const TOGGLE_ROW = { x: 27, y: 288, w: 1080, h: 100 };

/** The first counter-finding card, in the source's own pixels (research-counter.webp). */
const COUNTER_CARD = { x: 173, y: 270, w: 1033, h: 494 };

export function SpokelyBody({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;
  const lede = at(s, 0, 'lede');
  const metrics = at(s, 1, 'metrics');
  const cues = at(s, 2, 'prose');
  const notation = at(s, 3, 'figure');
  const marks = at(s, 4, 'table');
  const pipe = at(s, 5, 'pipeline');
  const audio = at(s, 6, 'prose');
  const prompter = at(s, 7, 'figure');
  const counter = at(s, 8, 'prose');
  const counterTable = at(s, 9, 'table');
  const research = at(s, 10, 'figure');
  const evidence = at(s, 11, 'evidence');
  const refs = at(s, 12, 'refs');
  if (!project.hero) throw new Error('spokely body: no hero figure');

  const id = (i: number) => sectionId(s[i], i);
  const text = (value: L | undefined) => (value ? value[locale] : '');
  // The two views are cut from their sources in source pixels, so a source
  // that is recaptured must be measured again rather than cropped blind.
  if (notation.w !== 1614 || notation.h !== 1800) throw new Error('spokely body: score-notation.webp changed size');
  if (research.w !== 2400 || research.h !== 1955) throw new Error('spokely body: research-counter.webp changed size');

  return (
    <div className={`spb ${WORLD_FONTS.spokely}`} lang={locale}>
      {lede.body[locale].length > 1 ? (
        <Band id={id(0)} form="lede">
          <LedeScore locale={locale} />
        </Band>
      ) : null}

      <Band id={id(1)} form="meters" tone="tint">
        <Head text={text(metrics.heading)} />
        <Meters items={metrics.items} locale={locale} />
      </Band>

      <Band id={id(2)} form="split">
        <Head text={text(cues.heading)} />
        <div className="spb-prose cb-prose spb-split-text">
          {cues.body[locale].map((line, i) => (
            <p key={i}>{inline(line)}</p>
          ))}
        </div>
        <div className="spb-split-plate">
          <Compare locale={locale} />
        </div>
      </Band>

      <Band id={null} form="figure" tone="tint">
        <Figure figure={{ ...project.hero, title: STRINGS.studio, caption: project.subtitle }} locale={locale} />
      </Band>

      <Band id={id(4)} form="marks">
        <Head text={text(marks.heading)} />
        <Figure figure={notation} locale={locale} className="spb-marks-strip" view={TOGGLE_ROW} decorative />
        <Marks head={marks.head} rows={marks.rows} locale={locale} />
        <Figure figure={notation} locale={locale} className="spb-marks-panel" />
      </Band>

      <Band id={id(5)} form="steps" tone="tint">
        <Head text={text(pipe.heading)} />
        <Prose lines={pipe.intro[locale]} />
        <Pipeline stages={pipe.stages} locale={locale} />
      </Band>

      <Band id={id(6)} form="split">
        <Head text={text(audio.heading)} />
        <div className="spb-prose cb-prose spb-split-text">
          {audio.body[locale].map((line, i) => (
            <p key={i}>{inline(line)}</p>
          ))}
        </div>
        <div className="spb-split-plate">
          <Rehearsal locale={locale} />
        </div>
      </Band>

      <Band id={id(7)} form="figure" tone="tint">
        <Figure figure={prompter} locale={locale} />
      </Band>

      {/* One section: the two paragraphs introduce the five cards. The
          introduction keeps the id the prose section had, so the contents
          capsule's link to it still lands. */}
      <Band id={id(9)} form="cards">
        <Head text={text(counterTable.heading)} />
        <Prose lines={counter.body[locale]} id={id(8) ?? undefined} />
        <Flips rows={counterTable.rows} locale={locale} />
      </Band>

      <Band id={id(10)} form="figure" tone="tint">
        <Figure figure={research} locale={locale} view={COUNTER_CARD} />
      </Band>

      <Band id={id(11)} form="staff">
        <Head text={text(evidence.heading)} />
        <Prose lines={evidence.intro[locale]} />
        <Staff items={evidence.items} locale={locale} />
      </Band>

      <Band id={id(12)} form="refs" tone="tint">
        <details className="spb-refs">
          <summary className="spb-head cb-h2 spb-summary">{text(refs.heading)}</summary>
          <ol>
            {refs.items.map((item) => (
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
          {refs.note ? <p className="spb-caption cb-small">{inline(refs.note[locale])}</p> : null}
        </details>
      </Band>
    </div>
  );
}
