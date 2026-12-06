import { createElement } from 'react';
import { chaptersOf, nextOf, of } from './adapt';
import { PaperCraftCount } from './papercraft-count';
import { PaperCraftChecksLedger, PaperCraftRulesScoreboard } from './papercraft-device';
import { ScrubScene } from './ScrubScene';
import { EC } from './strings';
import type { Block, Card, Figure, Hue, ReplicaCase, Section, Step } from './types';
import { UI, path } from '@/content/site';
import type { L, Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;
type FigureSection = Extract<Any, { kind: 'figure' }>;

/** Which hue each kind of step in the teacher loop takes. */
const HUE: Record<string, Hue> = { model: 'a', program: 'c', teacher: 'b', offline: 'a', next: 'c' };

/** The Generate page's alt text, as the PaperCraft body words it. */
const GENERATE_ALT: L = {
  en: 'The Generate page: exam, exercise type, topic, difficulty and grammar focus on the left, and on the right the drafted A2 Key Part 4 cloze, with its badges, complete reference passage, gapped passage and the first questions.',
  zh: '生成页：左侧是考试、题型、话题、难度和语法点，右侧是一份 A2 Key 第 4 部分完形初稿，含标签、参考全文、挖空短文和前两道题。',
};

/**
 * The October pilot as three sessions. The dates and the paper each session
 * worked on are the final report's account of the pilot (paper/03_final_report,
 * "The Teacher Pilot": S1 and S2 on 14 October 2026, S3 on 15 October).
 */
const ROUNDS: { date: L; part: L }[] = [
  {
    date: { en: '14 October 2026', zh: '2026 年 10 月 14 日' },
    part: { en: 'B1 Reading Part 5', zh: 'B1 阅读第 5 部分' },
  },
  {
    date: { en: '14 October 2026', zh: '2026 年 10 月 14 日' },
    part: { en: 'A2 Key Reading and Writing Part 4', zh: 'A2 Key 读写第 4 部分' },
  },
  {
    date: { en: '15 October 2026', zh: '2026 年 10 月 15 日' },
    part: { en: 'A2 Key Reading Part 5, open cloze', zh: 'A2 Key 阅读第 5 部分，开放式完形' },
  },
];

function figureOf(section: FigureSection, locale: Locale): Figure {
  return {
    src: section.src,
    alt: section.alt[locale],
    w: section.w ?? 2880,
    h: section.h ?? 1800,
    caption: section.caption[locale],
  };
}

function tableOf(section: Extract<Any, { kind: 'table' }>, locale: Locale): Block {
  return {
    kind: 'table',
    title: section.heading?.[locale],
    label: section.head.map((cell) => cell[locale]).join(' · '),
    head: section.head.map((cell) => cell[locale]),
    rows: section.rows.map((row) => row.map((cell) => cell[locale])),
    caption: section.caption?.[locale],
  };
}

/** "7 → 36" as the two counts it names. */
function pair(value: string): [number, number] {
  const match = value.match(/^(\d+)\s*→\s*(\d+)$/);
  if (!match) throw new Error(`case replica: "${value}" is not a pair of counts`);
  return [Number(match[1]), Number(match[2])];
}

/**
 * The system diagram's three parts as text, which the diagram's own labels are
 * too small to give on a narrow screen. The sentences are the alt text's: a
 * part starts at the sentence that names it, and where the alt opened that
 * sentence with the name, the name becomes the heading and leaves the
 * sentence. Fails loudly if the alt no longer names every part.
 */
function partsOf(alt: string, names: string[], locale: Locale): { title: string; body: string }[] {
  const sentences = [...new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(alt)].map((s) =>
    s.segment.trim(),
  );
  const parts: { title: string; sentences: string[] }[] = [];
  for (const sentence of sentences) {
    const name = names[parts.length];
    if (name !== undefined && sentence.includes(name)) {
      const rest = sentence.startsWith(name)
        ? sentence.slice(name.length).replace(/^[时]?[：:,，]\s*/, '')
        : sentence;
      parts.push({ title: name, sentences: [rest.charAt(0).toUpperCase() + rest.slice(1)] });
    } else if (parts.length > 0) {
      parts[parts.length - 1].sentences.push(sentence);
    }
  }
  if (parts.length !== names.length) {
    throw new Error(`case replica: the diagram's alt text names ${parts.length} of ${names.length} parts`);
  }
  const gap = locale === 'zh' ? '' : ' ';
  return parts.map(({ title, sentences: own }) => ({ title, body: own.join(gap) }));
}

/**
 * PaperCraft in the replica layout. Every word, figure and number is the
 * project's own, from `content/projects/papercraft.ts` and from the data its
 * body components already carry; this only decides which section type holds
 * which piece.
 */
export function papercraftCase(project: Project, locale: Locale): ReplicaCase {
  const content = project.sections;
  const lede = of(content, 'lede');
  const metrics = of(content, 'metrics');
  const loops = of(content, 'loops');
  const walk = of(content, 'walkthrough');
  const checks = of(content, 'table', 0);
  const rules = of(content, 'table', 1);
  const limits = of(content, 'table', 2);
  const evidence = of(content, 'evidence');
  const refs = of(content, 'refs');
  const shots = content.filter((s): s is FigureSection => s.kind === 'figure');
  const [review, spread] = shots;
  if (!review || !spread) throw new Error('case replica: PaperCraft has lost one of its two screenshots');
  const diagram = project.hero;
  if (!diagram) throw new Error('case replica: PaperCraft has lost its system diagram');

  const code = of(content, 'prose', 0);
  const bugs = of(content, 'prose', 1);
  const prompt = of(content, 'prose', 2);
  const setLevel = of(content, 'prose', 3);
  const teachers = of(content, 'prose', 4);

  const label = (key: keyof typeof EC.chapters) => EC.chapters[key][locale];

  const steps: Step[] = walk.steps.map((step) => ({
    hue: HUE[step.tone],
    tag: step.tag[locale],
    title: step.title[locale],
    body: step.body[locale],
    view: step.view,
    locale,
  }));

  const metricCards: Card[] = metrics.items.map((item, i) => ({
    hue: (['a', 'b', 'c'] as const)[i % 3],
    value: item.value,
    unit: item.unit?.[locale],
    title: item.label[locale],
    rows: item.note ? [{ text: item.note[locale] }] : undefined,
  }));

  // The same 84 items, with the length rule in the prompt and as a code check.
  const length = metrics.items[3];
  if (!length) throw new Error('case replica: PaperCraft has lost its length-cue metric');
  const [cued, guarded] = pair(length.value);
  const total = Number(length.unit?.[locale].match(/\d+/)?.[0]);
  if (!total) throw new Error('case replica: the length-cue metric does not say how many items it counts');
  const count: Block = {
    kind: 'custom',
    node: createElement(PaperCraftCount, {
      title: length.label[locale],
      before: cued,
      after: guarded,
      total,
      unit: length.unit![locale],
      note: length.note?.[locale],
      afterLabel: EC.codeBar[locale],
      onlyBeforeLabel: locale === 'zh' ? '仅 prompt 规则' : 'Prompt only',
      neitherLabel: locale === 'zh' ? '两者都未触发' : 'Neither',
    }),
  };

  const rounds: Card[] = ROUNDS.map((round, i) => ({
    hue: (['a', 'b', 'c'] as const)[i % 3],
    dot: String(i + 1),
    title: `${EC.session[locale]} ${i + 1}${EC.sessionTail[locale]}`,
    lines: [round.date[locale], round.part[locale]],
  }));

  const checkKinds: ('code' | 'model')[] = ['code', 'code', 'code', 'model', 'code', 'code', 'model'];
  if (checks.rows.length !== checkKinds.length) {
    throw new Error(`case replica: PaperCraft checks table has ${checks.rows.length} rows, expected ${checkKinds.length}`);
  }
  const checksBlock: Block = {
    kind: 'custom',
    node: createElement(PaperCraftChecksLedger, {
      title: checks.heading?.[locale],
      head: [checks.head[0][locale], checks.head[1][locale], checks.head[2][locale]],
      rows: checks.rows.map((row, i) => ({
        check: row[0][locale],
        auto: row[1][locale],
        teacher: row[2][locale],
        kind: checkKinds[i],
      })),
      locale,
    }),
  };

  const rulesBlock: Block = {
    kind: 'custom',
    node: createElement(PaperCraftRulesScoreboard, {
      title: rules.heading?.[locale],
      head: rules.head.map((cell) => cell[locale]),
      rows: rules.rows.map((row) => ({
        teacher: (row[0].en === 'A' ? 'A' : 'B') as 'A' | 'B',
        rule: row[1][locale],
        off: row[2][locale],
        on: row[3][locale],
        p: row[4][locale],
      })),
      caption: rules.caption?.[locale],
      locale,
    }),
  };

  const sections: Section[] = [
    {
      id: 'problem',
      chapter: 'problem',
      label: label('problem'),
      statement: project.chapter.line[locale],
      body: lede.body[locale],
      // A scene made for this page (MiniMax H3 through mmx, 2026-12-06), keyed
      // frame by frame so that it sits on the page as an object, not in a
      // frame, and plays under the pointer.
      aside: {
        node: createElement(ScrubScene, {
          base: '/work/papercraft/scene/',
          count: 28,
          label:
            locale === 'zh'
              ? '立体插画：书桌前，戴耳机的机器人把一叠出好的练习递给老师，老师正用红笔在第一张上圈出一处。'
              : 'An illustration of a robot with headphones at a desk, handing a stack of drafted exercises to a teacher, who is circling one on the top sheet with a red pen.',
          w: 900,
          h: 605,
        }),
        bare: true,
      },
      blocks: [],
    },
    {
      id: 'checks',
      chapter: 'checks',
      tone: 'warm',
      label: label('checks'),
      title: code.heading![locale],
      body: code.body[locale],
      blocks: [checksBlock, { kind: 'visual', figure: figureOf(review, locale) }],
    },
    {
      id: 'loop',
      chapter: 'loop',
      label: label('loop'),
      title: walk.heading[locale],
      lede: walk.intro[locale][0],
      blocks: [{ kind: 'steps', label: UI.walkthroughSteps[locale], steps }],
    },
    {
      id: 'system',
      chapter: 'system',
      tone: 'warm',
      label: label('system'),
      title: loops.heading[locale],
      lede: loops.intro[locale][0],
      blocks: [
        {
          kind: 'visual',
          figure: {
            src: diagram.src,
            alt: diagram.alt[locale],
            w: diagram.w ?? 2400,
            h: diagram.h ?? 1152,
            caption: loops.caption[locale],
          },
          notes: partsOf(
            diagram.alt[locale],
            [
              { en: 'Online authoring', zh: '在线出题' }[locale],
              { en: 'Classroom', zh: '课堂端' }[locale],
              { en: 'Offline distillation', zh: '离线蒸馏' }[locale],
            ],
            locale,
          ),
        },
      ],
    },
    {
      id: 'guards',
      chapter: 'guards',
      label: label('guards'),
      title: bugs.heading![locale],
      body: bugs.body[locale],
      aside: { figure: figureOf(spread, locale), hue: 'b' },
      blocks: [],
    },
    {
      id: 'results',
      chapter: 'results',
      tone: 'warm',
      label: label('results'),
      title: metrics.heading![locale],
      blocks: [{ kind: 'cards', cards: metricCards }],
    },
    {
      id: 'rules',
      chapter: 'rules',
      label: label('rules'),
      title: prompt.heading![locale],
      body: prompt.body[locale],
      blocks: [rulesBlock],
    },
    {
      id: 'set-level',
      chapter: 'rules',
      tone: 'warm',
      title: setLevel.heading![locale],
      body: setLevel.body[locale],
      blocks: [count],
    },
    {
      id: 'pilot',
      chapter: 'pilot',
      label: label('pilot'),
      title: teachers.heading![locale],
      body: teachers.body[locale],
      blocks: [{ kind: 'cards', road: true, cards: rounds }],
    },
    {
      id: 'evidence',
      chapter: 'evidence',
      tone: 'warm',
      label: label('evidence'),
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
        tableOf(limits, locale),
      ],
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
    title: locale === 'zh' && project.titleZh ? project.titleZh : project.title,
    lede: project.blurb[locale],
    chips: [project.role[locale], project.period[locale], ...project.discipline[locale].split(' · ')],
    hero: {
      src: '/work/papercraft/workspace-generate.webp',
      alt: GENERATE_ALT[locale],
      w: 2880,
      h: 1800,
    },
    back: { href: path(locale, 'work'), label: `← ${UI.allWork[locale]}` },
    did: { label: UI.whatIDid[locale], items: project.did[locale] },
    sections,
    chapters: chaptersOf(sections, EC.chapters, locale),
    links: project.links.map((link) => ({
      label: link.label[locale],
      href: link.href,
      primary: link.primary,
    })),
    next: nextOf(project, locale),
  };
}
