import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { Deck } from './Deck';
import { LadderRise } from './LadderRise';
import { Poster } from './Poster';
import { Scan, type ScanRow } from './Scan';
import { STRINGS } from './strings';
import { Tiers } from './Tiers';
import './body.css';

/**
 * The transcreation case body: one film title's three fates.
 *
 * Every sentence comes from the project's own sections. This file only
 * decides how each section is set, and every section keeps the id the page's
 * contents list points at.
 */

/** The rows the scan reads, in sheet order. Titles are the sheet's own cells. */
const SCAN_ROWS: ScanRow[] = [
  {
    n: 1, year: '1971', source: '侠女', top: 430, bottom: 726,
    released: 'A Touch of Zen', deepseek: 'The Chivalrous Woman', gemini: 'The Swordswoman',
  },
  {
    n: 7, year: '1991', source: '黄飞鸿之壮志凌云', top: 2209, bottom: 2505,
    released: 'Once Upon a Time in China',
    deepseek: 'Wong Fei-hung’s Soaring Ambition', gemini: 'Wong Fei-hung: Soaring Ambition',
  },
  {
    n: 8, year: '1991', source: '大红灯笼高高挂', top: 2505, bottom: 2802,
    released: 'Raise the Red Lantern',
    deepseek: 'The Big Red Lanterns Hang High', gemini: 'Raise the Great Red Lantern High',
  },
];

export function Body({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <>
      {project.sections.map((section, i) => {
        const id = sectionId(section, i);
        if (section.kind === 'lede') return <LedeScan key={i} section={section} id={id} locale={locale} />;
        if (section.kind === 'prose' && section.heading?.en.startsWith('Overlap')) {
          return <Overlap key={i} section={section} id={id} locale={locale} />;
        }
        if (section.kind === 'prose' && section.heading?.en.startsWith('Strategy')) {
          return <TierSection key={i} section={section} id={id} locale={locale} />;
        }
        if (section.kind === 'schemas') return <LadderSection key={i} section={section} id={id} locale={locale} />;
        if (section.kind === 'table') return <Manual key={i} section={section} id={id} locale={locale} />;
        if (section.kind === 'figure') return <PosterSection key={i} section={section} id={id} locale={locale} />;
        return <ProseSection key={i} section={section} id={id} locale={locale} />;
      })}
    </>
  );
}

function LedeScan({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'lede' }>;
  id: string | null;
  locale: Locale;
}) {
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-wide">
          <Scan rows={SCAN_ROWS} locale={locale} lede={section.body[locale]} />
        </div>
      </div>
    </section>
  );
}

function Overlap({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'prose' }>;
  id: string | null;
  locale: Locale;
}) {
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-wide">
          <h2 className="tb-h">{section.heading?.[locale]}</h2>
          <div className="tb-overlap">
            <article className="tb-plate">
              <p className="tb-kicker">{STRINGS.metric[locale]}</p>
              <p className="tb-score">{STRINGS.low[locale]}</p>
              <p className="tb-pair">
                <span>{STRINGS.literal[locale]}</span>
                <b lang="en">Ghost</b>
              </p>
            </article>
            <article className="tb-plate">
              <p className="tb-kicker">{STRINGS.human[locale]}</p>
              <p className="tb-pair">
                <span lang="en">Ghost</span>
                <b lang="zh-Hans">人鬼情未了</b>
              </p>
            </article>
          </div>
          <div className="tb-prose" style={{ marginTop: '1.75rem' }}>
            {section.body[locale].map((paragraph, i) => (
              <p key={i}>{inline(paragraph)}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TierSection({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'prose' }>;
  id: string | null;
  locale: Locale;
}) {
  const text = section.body[locale].join(' ');
  const sentences = text.split(/(?<=[。！？.])\s*/).filter(Boolean);
  const tiers = TIER_NAMES.map((name, i) => ({
    name: name[locale],
    text: sentences[Math.min(i, sentences.length - 1)],
    source: TIER_EXAMPLES[i].source,
    rendering: TIER_EXAMPLES[i].rendering,
  }));
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-body">
          <h2 className="tb-h">{section.heading?.[locale]}</h2>
          <Tiers tiers={tiers} locale={locale} />
        </div>
      </div>
    </section>
  );
}

const TIER_NAMES = [
  { en: 'Strategy', zh: '策略' },
  { en: 'Cognition', zh: '认知操作' },
  { en: 'Schema', zh: '文化图式' },
] as const;

const TIER_EXAMPLES = [
  { source: 'The Lion King', rendering: '狮子王' },
  { source: 'Ghost', rendering: '人鬼情未了' },
  { source: '江湖儿女', rendering: 'Ash Is Purest White' },
] as const;

function LadderSection({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'schemas' }>;
  id: string | null;
  locale: Locale;
}) {
  const steps = [...section.cases]
    .sort((a, b) => a.load - b.load)
    .map((c) => ({
      operation: c.operation[locale],
      load: c.load,
      source: c.source,
      human: c.human,
      machine: c.machine,
    }));
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-wide">
          <h2 className="tb-h">{section.heading[locale]}</h2>
          <LadderRise steps={steps} locale={locale} />
          <div className="tb-prose" style={{ marginTop: '1.75rem' }}>
            {section.intro[locale].map((paragraph, i) => (
              <p key={i}>{inline(paragraph)}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Manual({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'table' }>;
  id: string | null;
  locale: Locale;
}) {
  const cards = section.rows.map((row) => ({
    title: row[0][locale],
    load: row[1][locale],
    codes: row[2][locale],
  }));
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-body">
          <h2 className="tb-h">{section.heading?.[locale]}</h2>
          <Deck cards={cards} locale={locale} />
        </div>
      </div>
    </section>
  );
}

function PosterSection({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'figure' }>;
  id: string | null;
  locale: Locale;
}) {
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className="col-wide">
          <h2 className="tb-h">{section.caption[locale]}</h2>
          <Poster
            src={section.src}
            full={section.full ?? section.src}
            alt={section.alt[locale]}
            w={section.w ?? 1200}
            h={section.h ?? 1697}
            locale={locale}
          />
        </div>
      </div>
    </section>
  );
}

/** One title, three markets: the markets the literature section names. */
const MARKETS = [
  { market: { en: 'Mainland', zh: '大陆' }, title: '黑客帝国' },
  { market: { en: 'Hong Kong', zh: '香港' }, title: '二十二世纪杀人网络' },
  { market: { en: 'Taiwan', zh: '台湾' }, title: '骇客任务' },
] as const;

function Markets() {
  return (
    <div className="tb-markets">
      {MARKETS.map((m) => (
        <article key={m.market.en} className="tb-plate tb-market">
          <p className="tb-kicker">{m.market.en}</p>
          <b lang="zh-Hans">{m.title}</b>
        </article>
      ))}
    </div>
  );
}

function ProseSection({ section, id, locale }: { section: Section; id: string | null; locale: Locale }) {
  const heading = 'heading' in section ? section.heading : undefined;
  const raw = 'body' in section ? section.body[locale] : 'intro' in section && section.intro ? section.intro[locale] : [];
  const paragraphs: string[] = Array.isArray(raw) ? raw : [raw];
  const threeMarkets = heading?.en.startsWith('Transcreation opens');
  return (
    <section id={id ?? undefined} className="tb canvas">
      <div className="field">
        <div className={threeMarkets ? 'col-wide' : 'col-body'}>
          {heading ? <h2 className="tb-h">{heading[locale]}</h2> : null}
          {threeMarkets ? <Markets /> : null}
          {paragraphs.length > 0 ? (
            <div className="tb-prose" style={threeMarkets ? { marginTop: '1.75rem' } : undefined}>
              {paragraphs.map((paragraph, i) => (
                <p key={i}>{inline(paragraph)}</p>
              ))}
            </div>
          ) : null}
          {section.kind === 'evidence'
            ? section.items.map((item, i) => (
                <p key={i} className="tb-prose" style={{ marginTop: '0.9em' }}>
                  <strong>{item.label[locale]}</strong> {item.detail[locale]}
                </p>
              ))
            : null}
          {section.kind === 'refs'
            ? section.items.map((item, i) => (
                <p key={i} className="tb-prose" style={{ marginTop: '0.9em' }}>
                  {item.href ? <a href={item.href}>{item.text}</a> : item.text}
                </p>
              ))
            : null}
          {'note' in section && section.note ? (
            <p className="tb-prose" style={{ marginTop: '0.9em' }}>
              {section.note[locale]}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
