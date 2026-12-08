import { createElement } from 'react';
import { chaptersOf, nextOf, of } from './adapt';
import { FigureVideo } from './FigureVideo';
import { SpokelyCounterCards } from './spokely-counter';
import { SpokelyLegend } from './spokely-legend';
import { SpokelyPipeline } from './spokely-device';
import type { Card, Figure, ReplicaCase, Section } from './types';
import { SpokelyStage } from '@/components/worlds/spokely/SpokelyStage';

/** The teleprompter at work, recorded from the app itself, and its first frame. */
const TELEPROMPTER_RECORDING = '/work/spokely/teleprompter.mp4';
const TELEPROMPTER_POSTER = '/work/spokely/teleprompter-poster.jpg';
import { UI, path } from '@/content/site';
import type { L, Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;
type FigureSection = Extract<Any, { kind: 'figure' }>;

/** The pill's names for this page's chapters. */
const CHAPTERS = {
  problem: { en: 'Problem', zh: '问题' },
  notation: { en: 'Notation', zh: '记谱' },
  checks: { en: 'Checks', zh: '核验' },
  pipeline: { en: 'Pipeline', zh: '流程' },
  audio: { en: 'Audio', zh: '示范音' },
  counter: { en: 'Limits', zh: '反证' },
  status: { en: 'Status', zh: '进度' },
  refs: { en: 'References', zh: '参考文献' },
} satisfies Record<string, L>;

function figureOf(section: FigureSection, locale: Locale): Figure {
  return {
    src: section.src,
    alt: section.alt[locale],
    w: section.w ?? 2400,
    h: section.h ?? 1500,
    caption: section.caption[locale],
  };
}

/**
 * Spokely in the replica layout. The hero is the studio's own score card,
 * operable, in place of a screenshot; the pipeline is a device of its own.
 * Every word, figure and number is the project's, from
 * `content/projects/spokely.ts`; this only decides which section holds what.
 */
export function spokelyCase(project: Project, locale: Locale): ReplicaCase {
  const content = project.sections;
  const lede = of(content, 'lede');
  const metrics = of(content, 'metrics');
  const pipeline = of(content, 'pipeline');
  const evidence = of(content, 'evidence');
  const refs = of(content, 'refs');
  const notation = of(content, 'prose', 0);
  const audio = of(content, 'prose', 1);
  const counter = of(content, 'prose', 2);
  const marks = of(content, 'table', 0);
  const findings = of(content, 'table', 1);
  // The first figure is the score panel, which the hero already shows live.
  const teleprompter = of(content, 'figure', 1);
  const panel = of(content, 'figure', 2);

  const metricCards: Card[] = metrics.items.map((item, i) => ({
    hue: (['a', 'b', 'c'] as const)[i % 3],
    value: item.value,
    unit: item.unit?.[locale],
    title: item.label[locale],
    rows: item.note ? [{ text: item.note[locale] }] : undefined,
  }));

  const sections: Section[] = [
    {
      id: 'problem',
      chapter: 'problem',
      label: CHAPTERS.problem[locale],
      statement: project.chapter.line[locale],
      body: lede.body[locale],
      bodyCols: 2,
      blocks: [],
    },
    {
      id: 'notation',
      chapter: 'notation',
      tone: 'warm',
      label: CHAPTERS.notation[locale],
      title: notation.heading![locale],
      body: notation.body[locale],
      blocks: [
        {
          kind: 'custom',
          node: createElement(SpokelyLegend, {
            title: marks.heading?.[locale],
            head: marks.head.map((cell) => cell[locale]),
            rows: marks.rows.map((row) => row.map((cell) => cell[locale])),
          }),
        },
      ],
    },
    {
      id: 'checks',
      chapter: 'checks',
      label: CHAPTERS.checks[locale],
      title: metrics.heading![locale],
      blocks: [{ kind: 'cards', cards: metricCards }],
    },
    {
      id: 'pipeline',
      chapter: 'pipeline',
      tone: 'warm',
      label: CHAPTERS.pipeline[locale],
      title: pipeline.heading[locale],
      lede: pipeline.intro[locale][0],
      blocks: [
        {
          kind: 'custom',
          node: createElement(SpokelyPipeline, {
            locale,
            stages: pipeline.stages.map((stage) => ({
              id: stage.id,
              title: stage.title[locale],
              what: stage.what[locale],
              why: stage.why[locale],
            })),
          }),
        },
      ],
    },
    {
      id: 'audio',
      chapter: 'audio',
      label: CHAPTERS.audio[locale],
      title: audio.heading![locale],
      body: audio.body[locale],
      aside: {
        figure: figureOf(teleprompter, locale),
        node: createElement(FigureVideo, {
          src: TELEPROMPTER_RECORDING,
          poster: TELEPROMPTER_POSTER,
          label: teleprompter.alt[locale],
        }),
        hue: 'c',
        flip: true,
      },
      blocks: [],
    },
    {
      id: 'counter',
      chapter: 'counter',
      tone: 'warm',
      label: CHAPTERS.counter[locale],
      title: counter.heading![locale],
      body: counter.body[locale],
      blocks: [
        {
          kind: 'custom',
          node: createElement(SpokelyCounterCards, {
            title: findings.heading?.[locale],
            head: [findings.head[0][locale], findings.head[1][locale]],
            rows: findings.rows.map((row) => ({
              finding: row[0][locale],
              change: row[1][locale],
            })),
          }),
        },
        { kind: 'visual', figure: figureOf(panel, locale) },
      ],
    },
    {
      id: 'status',
      chapter: 'status',
      label: CHAPTERS.status[locale],
      title: evidence.heading[locale],
      lede: evidence.intro[locale][0],
      blocks: [
        {
          kind: 'expand',
          items: evidence.items.map((item) => ({
            label: item.label[locale],
            state: item.state,
            stateWord: UI.evidenceStates[item.state][locale],
            detail: item.detail[locale],
          })),
        },
      ],
    },
    {
      id: 'refs',
      chapter: 'refs',
      tone: 'warm',
      label: CHAPTERS.refs[locale],
      title: refs.heading[locale],
      body: refs.note ? [refs.note[locale]] : [],
      blocks: [{ kind: 'refs', items: refs.items }],
    },
  ];

  return {
    slug: project.slug,
    title: locale === 'zh' && project.titleZh ? project.titleZh : project.title,
    lede: project.blurb[locale],
    chips: [project.role[locale], project.period[locale], ...project.discipline[locale].split(' · ')],
    heroNode: createElement(SpokelyStage, { locale, operable: true, flush: true }),
    back: { href: path(locale, 'work'), label: `← ${UI.allWork[locale]}` },
    did: { label: UI.whatIDid[locale], items: project.did[locale] },
    sections,
    chapters: chaptersOf(sections, CHAPTERS, locale),
    links: project.links.map((link) => ({
      label: link.label[locale],
      href: link.href,
      primary: link.primary,
    })),
    next: nextOf(project, locale),
  };
}
