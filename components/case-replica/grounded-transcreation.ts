import { createElement } from 'react';
import { chaptersOf, nextOf, of } from './adapt';
import { CorpusLayers, RecallProbes } from './grounded-figures';
import { GroundedHarness } from './grounded-harness';
import type { Block, ReplicaCase, Section } from './types';
import { UI, path } from '@/content/site';
import { projectTitle } from '@/lib/locale';
import type { L, Locale, Project } from '@/content/types';


/** The chapter names of this page, one or two words each. */
const CHAPTERS = {
  problem: { en: 'Problem', zh: '问题' },
  recall: { en: 'Recall', zh: '记忆探测' },
  corpus: { en: 'Corpus', zh: '语料' },
  harness: { en: 'Harness', zh: '框架' },
  status: { en: 'Status', zh: '进度' },
  refs: { en: 'References', zh: '参考文献' },
} satisfies Record<string, L>;

/** The two sides of the title slider. */
const LITERAL: L = { en: 'Literal default', zh: '默认直译' };
const OFFICIAL: L = { en: 'Official title', zh: '官方译名' };

/** What the memorisation probes found, as the proposal reports it. */
const PROBES = {
  title: { en: 'What the models recalled', zh: '模型背出了多少' },
  famous: { en: 'Famous films', zh: '知名电影' },
  releases: { en: '2025 releases', zh: '2025 年新作' },
  micros: { en: 'Micro-dramas', zh: '微短剧' },
  recalled: { en: 'recalled', zh: '背出' },
  missed: { en: 'not recalled', zh: '未背出' },
} satisfies Record<string, L>;

/** What the preliminary screening found, as the proposal reports it. */
const SCREENING = {
  title: { en: 'What the screening found', zh: '初筛得到了什么' },
  films: { en: 'Films', zh: '电影' },
  series: { en: 'Series', zh: '剧集' },
  overlap: { en: 'zero content-word overlap (CC-CEDICT)', zh: '零实词重合（CC-CEDICT）' },
} satisfies Record<string, L>;

/** The harness as the ablations run it. */
const ABLATIONS = {
  full: { en: 'Full harness', zh: '完整框架' },
  runs: {
    en: ['Ablation 1', 'Ablation 2', 'Ablation 3', 'Ablation 4 · no poster'],
    zh: ['消融 1', '消融 2', '消融 3', '消融 4 · 不给海报'],
  },
  removed: { en: 'removed', zh: '已移除' },
} satisfies { full: L; runs: Record<Locale, string[]>; removed: L };

/**
 * The titles whose literal default the approved proposal reports, each with
 * the released title it is set against. Both sides of a row are the
 * proposal's own words: *白日焰火* → *Fireworks in Broad Daylight* against
 * *Black Coal, Thin Ice* (the lede of this page), and *南京照相馆* →
 * *Nanjing Photo Studio* against *Dead To Rights* (proposal §1.1). No other
 * title in the lede has a recorded literal output, so no other row is drawn.
 */
const PAIRS: { source: string; literal: string; official: string }[] = [
  { source: '白日焰火', literal: 'Fireworks in Broad Daylight', official: 'Black Coal, Thin Ice' },
  { source: '南京照相馆', literal: 'Nanjing Photo Studio', official: 'Dead To Rights' },
];

/**
 * The literal default against the released title, as the template's slider.
 * A row is one title: the left board writes the Chinese title and what DeepL
 * makes of it, the right board the title the work was released under.
 */
function titleCompare(locale: Locale): Block {
  const sources = PAIRS.map((pair) => pair.source).join(locale === 'zh' ? '、' : ', ');
  return {
    kind: 'compare',
    label: `${LITERAL[locale]} / ${OFFICIAL[locale]}${locale === 'zh' ? '：' : ': '}${sources}`,
    title: `${LITERAL[locale]} / ${OFFICIAL[locale]}`,
    note: '',
    beforeLabel: LITERAL[locale],
    afterLabel: OFFICIAL[locale],
    before: {
      lit: 0,
      total: PAIRS.length,
      readout: 'DeepL',
      unit: LITERAL[locale],
      lines: PAIRS.map((pair) => `${pair.source} → ${pair.literal}`),
    },
    after: {
      lit: 0,
      total: PAIRS.length,
      readout: locale === 'zh' ? '官方' : 'Official',
      unit: OFFICIAL[locale],
      lines: PAIRS.map((pair) => pair.official),
    },
  };
}

/**
 * Grounded Transcreation in the replica layout. Every word, figure and number
 * is the project's own, from `content/projects/grounded-transcreation.ts`; the
 * slider's two rows are the title pairs the approved proposal reports. This
 * only decides which section type holds which piece.
 */
export function groundedTranscreationCase(project: Project, locale: Locale): ReplicaCase {
  const content = project.sections;
  const lede = of(content, 'lede');
  const recall = of(content, 'prose', 0);
  const corpus = of(content, 'prose', 1);
  const harness = of(content, 'prose', 2);
  const harnessTable = of(content, 'table', 0);
  const evidence = of(content, 'evidence');
  const refs = of(content, 'refs');
  const cover = project.hero;
  if (!cover) throw new Error('case replica: Grounded Transcreation has lost its cover figure');

  const label = (key: keyof typeof CHAPTERS) => CHAPTERS[key][locale];

  const sections: Section[] = [
    {
      id: 'problem',
      chapter: 'problem',
      label: label('problem'),
      statement: project.chapter.line[locale],
      body: lede.body[locale],
      bodyCols: 2,
      blocks: [titleCompare(locale)],
    },
    {
      id: 'recall',
      chapter: 'recall',
      tone: 'warm',
      label: label('recall'),
      title: recall.heading![locale],
      body: recall.body[locale],
      blocks: [
        {
          kind: 'custom',
          node: createElement(RecallProbes, {
            title: PROBES.title[locale],
            rows: [
              { label: PROBES.famous[locale], model: 'deepseek-flash', recalled: 8, total: 8 },
              { label: PROBES.releases[locale], model: 'deepseek-flash', recalled: 5, total: 12 },
              { label: PROBES.micros[locale], model: 'deepseek-flash · claude-opus-5.5', recalled: 0, total: 30 },
            ],
            recalled: PROBES.recalled[locale],
            missed: PROBES.missed[locale],
          }),
        },
      ],
    },
    {
      id: 'corpus',
      chapter: 'corpus',
      label: label('corpus'),
      statement: corpus.heading![locale],
      body: corpus.body[locale],
      bodyCols: 2,
      blocks: [
        {
          kind: 'custom',
          node: createElement(CorpusLayers, {
            title: SCREENING.title[locale],
            bars: [
              { label: SCREENING.films[locale], value: 3240, text: '3,240' },
              { label: SCREENING.series[locale], value: 1464, text: '1,464' },
            ],
            overlap: 55,
            overlapLabel: SCREENING.overlap[locale],
          }),
        },
      ],
    },
    {
      id: 'harness',
      chapter: 'harness',
      tone: 'warm',
      label: label('harness'),
      title: harness.heading![locale],
      body: harness.body[locale],
      blocks: [
        {
          kind: 'custom',
          node: createElement(GroundedHarness, {
            title: harnessTable.heading?.[locale],
            head: harnessTable.head.map((cell) => cell[locale]),
            rows: harnessTable.rows
              .filter((row) => !/Ablation 4/i.test(row[2].en))
              .map((row) => row.map((cell) => cell[locale])),
            poster: harnessTable.rows
              .find((row) => /Ablation 4/i.test(row[2].en))
              ?.map((cell) => cell[locale]),
            full: ABLATIONS.full[locale],
            ablations: ABLATIONS.runs[locale],
            removed: ABLATIONS.removed[locale],
          }),
        },
      ],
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
      id: 'refs',
      chapter: 'refs',
      tone: 'warm',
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
    hero: { src: cover.src, alt: cover.alt[locale], w: cover.w ?? 2400, h: cover.h ?? 920 },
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
