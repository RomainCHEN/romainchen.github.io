import { createElement } from 'react';
import { chaptersOf, nextOf, of } from './adapt';
import { TranscreationAxis } from './transcreation-device';
import { TranscreationManual } from './transcreation-manual';
import type { Figure, ReplicaCase, Section } from './types';
import { UI, path } from '@/content/site';
import { projectTitle } from '@/lib/locale';
import type { L, Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;

/** The pill's short names, one word a chapter. */
const CHAPTERS: Record<string, L> = {
  problem: { en: 'Problem', zh: '问题' },
  metrics: { en: 'Metrics', zh: '指标' },
  framework: { en: 'Framework', zh: '框架' },
  transcreation: { en: 'Transcreation', zh: '译创' },
  status: { en: 'Status', zh: '进度' },
  thesis: { en: 'Thesis', zh: '毕业论文' },
  refs: { en: 'References', zh: '参考文献' },
};

function figureOf(section: Extract<Any, { kind: 'figure' }>, locale: Locale): Figure {
  return {
    src: section.src,
    alt: section.alt[locale],
    w: section.w ?? 2400,
    h: section.h ?? 1500,
    caption: section.caption[locale],
  };
}

/**
 * Transcreation in the replica layout.
 *
 * The page's own piece is the load axis: the four schema operations as four
 * stations on one line, in the order of the cognitive load the content gives
 * them, and the case of the chosen station under it. Everything else is the
 * project's own words in the section type that suits them.
 */
export function transcreationCase(project: Project, locale: Locale): ReplicaCase {
  const content = project.sections;
  const lede = of(content, 'lede');
  const overlap = of(content, 'prose', 0);
  const tiers = of(content, 'prose', 1);
  const blackBox = of(content, 'prose', 2);
  const thesis = of(content, 'prose', 3);
  const schemas = of(content, 'schemas');
  const manual = of(content, 'table', 0);
  const poster = of(content, 'figure', 0);
  const evidence = of(content, 'evidence');
  const refs = of(content, 'refs');

  const hero = project.hero;
  if (!hero) throw new Error('case replica: Transcreation has lost its corpus sheet');

  // The axis runs from the lowest load to the highest, so the stations are the
  // content's cases in load order. The content must give each its own load.
  const stations = [...schemas.cases].sort((a, b) => a.load - b.load);
  if (stations.length !== 4 || new Set(stations.map((item) => item.load)).size !== stations.length) {
    throw new Error('case replica: the load axis needs four operations with four different loads');
  }

  const label = (key: keyof typeof CHAPTERS) => CHAPTERS[key][locale];

  const sections: Section[] = [
    {
      id: 'problem',
      chapter: 'problem',
      label: label('problem'),
      statement: project.chapter.line[locale],
      body: lede.body[locale],
      bodyCols: 2,
      blocks: [],
    },
    {
      id: 'metrics',
      chapter: 'metrics',
      tone: 'warm',
      label: label('metrics'),
      statement: overlap.heading![locale],
      body: overlap.body[locale],
      bodyCols: 2,
      blocks: [],
    },
    {
      id: 'framework',
      chapter: 'framework',
      label: label('framework'),
      title: tiers.heading![locale],
      body: tiers.body[locale],
      blocks: [
        {
          kind: 'custom',
          node: createElement(TranscreationAxis, {
            heading: schemas.heading[locale],
            intro: schemas.intro[locale][0],
            cases: stations.map((item) => ({
              operation: item.operation[locale],
              load: item.load,
              source: item.source,
              human: item.human,
              machine: item.machine,
              reading: item.reading[locale],
            })),
            locale,
          }),
        },
        {
          kind: 'custom',
          node: createElement(TranscreationManual, {
            title: manual.heading?.[locale],
            head: [manual.head[0][locale], manual.head[1][locale], manual.head[2][locale]],
            tiers: manual.rows.map((row, i) => ({
              roman: (['I', 'II', 'III', 'IV'] as const)[i] ?? String(i + 1),
              operation: row[0][locale],
              demand: row[1][locale],
              codes: row[2][locale],
              load: ([1, 2, 4, 3] as const)[i] ?? 1,
            })),
            locale,
          }),
        },
      ],
    },
    {
      id: 'transcreation',
      chapter: 'transcreation',
      tone: 'warm',
      label: label('transcreation'),
      title: blackBox.heading![locale],
      body: blackBox.body[locale],
      aside: { figure: figureOf(poster, locale), hue: 'c', flip: true },
      blocks: [],
    },
    {
      id: 'status',
      chapter: 'status',
      label: label('status'),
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
      id: 'thesis',
      chapter: 'thesis',
      tone: 'warm',
      label: label('thesis'),
      statement: thesis.heading![locale],
      body: thesis.body[locale],
      bodyCols: 2,
      blocks: [],
    },
    {
      id: 'refs',
      chapter: 'refs',
      label: label('refs'),
      title: refs.heading[locale],
      body: refs.note ? [refs.note[locale]] : [],
      blocks: [{ kind: 'refs', items: refs.items }],
    },
  ];

  return {
    slug: project.slug,
    title: projectTitle(project, locale),
    lede: project.blurb[locale],
    chips: [project.role[locale], project.period[locale], ...project.discipline[locale].split(' · ')],
    // The corpus sheet is dense; the hero uses the 2600 px rendering so it
    // stays sharp at the window's full width.
    hero: { src: '/work/transcreation/corpus-dataset-2600.webp', alt: hero.alt[locale], w: 2600, h: 1838 },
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
