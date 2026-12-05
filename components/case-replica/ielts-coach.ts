import { chaptersOf, nextOf, of } from './adapt';
import type { Block, Card, Figure, ReplicaCase, Section, Step } from './types';
import { UI, path } from '@/content/site';
import type { L, Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;
type FigureSection = Extract<Any, { kind: 'figure' }>;
type TableSection = Extract<Any, { kind: 'table' }>;

/** IELTS Coach's chapter names, one word each. */
const CHAPTERS: Record<string, L> = {
  problem: { en: 'Problem', zh: '问题' },
  interview: { en: 'Interview', zh: '采访' },
  architecture: { en: 'Architecture', zh: '架构' },
  bank: { en: 'Bank', zh: '题库' },
  site: { en: 'Site', zh: '站点' },
  refs: { en: 'References', zh: '参考文献' },
};

/** The list of steps the interview section is, for the list's accessible name. */
const QUESTIONS_LABEL: L = { en: 'The interview’s three questions', zh: '访谈的三道题' };

/**
 * The three questions the Music form asks, as the form itself words them, with
 * the learner's answer as the form holds it. The figures are the three
 * questions cut from `form-filled.webp`, so a question's title, its answer and
 * its picture are one thing.
 */
const QUESTIONS: { tag: L; title: string; answer: string; src: string; w: number; h: number }[] = [
  {
    tag: { en: 'Question 1', zh: '问题 1' },
    title: 'What kind of music do you actually listen to, and when during the day?',
    answer:
      'Mostly Cantopop from the 90s, and film scores when I am working. I put something on the moment I sit down at my desk, and it has become the signal to myself that work has started.',
    src: '/work/ielts-coach/question-1.webp',
    w: 2115,
    h: 458,
  },
  {
    tag: { en: 'Question 2', zh: '问题 2' },
    title: 'Is there a song tied to a specific memory for you? What happened?',
    answer:
      "Beyond's 海阔天空. My father played it in the car on the way to my first interpreting competition. I was too nervous to talk, so we just listened to it twice on repeat.",
    src: '/work/ielts-coach/question-2.webp',
    w: 2115,
    h: 458,
  },
  {
    tag: { en: 'Question 3', zh: '问题 3' },
    title: 'Did you ever learn an instrument? How did that go?',
    answer: 'Yes, but I stopped',
    src: '/work/ielts-coach/question-3.webp',
    w: 2115,
    h: 458,
  },
];

/** What a cut of the form shows, for a reader who cannot see the picture. */
const questionAlt = (n: number, locale: Locale): string =>
  locale === 'zh' ? `访谈表单第 ${n} 题，已填入学习者的答案。` : `The interview form’s question ${n}, with the learner’s answer.`;

/**
 * The three architectural choices, each paragraph of the prose as one card.
 * The card's title is the subject the paragraph opens on, so the card says
 * what the choice is and its body says what it does. Fails loudly if a
 * paragraph no longer opens on its subject.
 */
const CHOICES: L[] = [
  { en: 'An anti-AI tell checklist', zh: '内置反 AI 套话清单' },
  { en: 'Cross-session JSON state', zh: '跨会话 JSON 状态' },
  { en: 'A lightweight MCP vision proxy', zh: '自带轻量 MCP 视觉代理' },
];

function choiceOf(paragraph: string, subject: string): { title: string; body: string } {
  if (!paragraph.startsWith(subject)) {
    throw new Error(`case replica: "${paragraph}" no longer opens on "${subject}"`);
  }
  return { title: subject, body: paragraph.slice(subject.length).replace(/^[，,]\s*/, '') };
}

/** The season's bank by section: the count as the card's figure, the section as its title. */
function bankCards(table: TableSection, locale: Locale): Card[] {
  return table.rows.map((row, i) => ({
    hue: (['a', 'b', 'c'] as const)[i % 3],
    value: row[1][locale],
    unit: table.head[1][locale],
    title: row[0][locale],
  }));
}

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
 * IELTS Coach in the replica layout. Every sentence, figure and number is the
 * project's own, from `content/projects/ielts-coach.ts` and from the interview
 * form it shows; this only decides which section type holds which piece.
 */
export function ieltsCoachCase(project: Project, locale: Locale): ReplicaCase {
  const content = project.sections;
  const lede = of(content, 'lede');
  const interview = of(content, 'prose', 0);
  const choices = of(content, 'prose', 1);
  const parser = of(content, 'prose', 2);
  const site = of(content, 'prose', 3);
  const answerCard = of(content, 'figure', 1);
  const bank = of(content, 'table');
  const refs = of(content, 'refs');
  const hero = project.hero;
  if (!hero) throw new Error('case replica: IELTS Coach has lost its architecture diagram');

  const label = (key: keyof typeof CHAPTERS) => CHAPTERS[key][locale];

  const steps: Step[] = QUESTIONS.map((question, i) => ({
    hue: (['a', 'b', 'c'] as const)[i % 3],
    tag: question.tag[locale],
    title: question.title,
    body: question.answer,
    figure: { src: question.src, alt: questionAlt(i + 1, locale), w: question.w, h: question.h },
  }));

  const choiceCards: Card[] = choices.body[locale].map((paragraph, i) => {
    const subject = CHOICES[i];
    if (!subject) throw new Error('case replica: more architectural choices than the adapter names');
    const { title, body } = choiceOf(paragraph, subject[locale]);
    return { hue: (['a', 'b', 'c'] as const)[i % 3], title, lines: [body] };
  });

  // The answer card is 760 px wide; the window shows it at that width rather than stretching it.
  const answerCardFigure: Figure = { ...figureOf(answerCard, locale), maxWidth: 760 };
  const architecture: Block[] = [
    { kind: 'cards', cards: choiceCards },
    { kind: 'visual', figure: answerCardFigure },
  ];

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
      id: 'interview',
      chapter: 'interview',
      tone: 'warm',
      label: label('interview'),
      title: interview.heading![locale],
      body: interview.body[locale],
      blocks: [{ kind: 'steps', label: QUESTIONS_LABEL[locale], steps }],
    },
    {
      id: 'architecture',
      chapter: 'architecture',
      label: label('architecture'),
      title: choices.heading![locale],
      blocks: architecture,
    },
    {
      id: 'bank',
      chapter: 'bank',
      tone: 'warm',
      label: label('bank'),
      title: parser.heading![locale],
      body: parser.body[locale],
      blocks: [{ kind: 'cards', cards: bankCards(bank, locale) }],
    },
    {
      id: 'site',
      chapter: 'site',
      label: label('site'),
      statement: site.heading![locale],
      body: site.body[locale],
      bodyCols: 2,
      blocks: [],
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
    title: locale === 'zh' && project.titleZh ? project.titleZh : project.title,
    lede: project.blurb[locale],
    chips: [project.role[locale], project.period[locale], ...project.discipline[locale].split(' · ')],
    hero: { src: hero.src, alt: hero.alt[locale], w: hero.w ?? 2400, h: hero.h ?? 880 },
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
