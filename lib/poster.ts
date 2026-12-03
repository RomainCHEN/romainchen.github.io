import type { LadderCase } from '@/components/posters/TranscreationPoster';
import type { Project } from '@/content/types';

/**
 * Which projects hang a poster. Kept here, outside the poster components, so
 * server pages can ask: a value exported from a 'use client' module is a
 * client reference on the server, not the value itself.
 */
export const HAS_POSTER: ReadonlySet<string> = new Set([
  'papercraft',
  'spokely',
  'grounded-transcreation',
  'transcreation',
  'ielts-coach',
]);

/** The schema cases a project carries, for the poster that draws from them. */
export function ladderCases(project: Project): LadderCase[] {
  const section = project.sections.find((s) => s.kind === 'schemas');
  return section && section.kind === 'schemas' ? section.cases : [];
}

/**
 * Poster palettes.
 *
 * Each project hangs its own poster, so each gets its own ground, ink and
 * accents, drawn from the project's real brand or source material. They are
 * declared as custom properties on the poster frame and used only inside it:
 * the site's shell stays ink and paper, and a poster can be as coloured as its
 * project is without leaking a single value into the page around it.
 *
 * Sources are recorded per entry, because a palette taken from somewhere is a
 * fact about the project and a palette invented here is decoration.
 */
export interface PosterPalette {
  /** The poster's own background. */
  ground: string;
  /** Text on that ground. Must clear 4.5:1 against it. */
  ink: string;
  /** Quieter text on that ground. Must clear 4.5:1. */
  inkSoft: string;
  /** The poster's signal colour, for marks and emphasis. 3:1 minimum. */
  accent: string;
  /** A second accent, where the artwork needs two. */
  accentAlt?: string;
  /** Hairlines and inactive cells inside the art. */
  rule: string;
}

export const POSTER_PALETTES: Record<string, PosterPalette> = {
  /** PaperCraft's brand, from its own globals.css: paper, ink, orange, green. */
  papercraft: {
    ground: '#faf9f6',
    ink: '#1a1a1a',
    inkSoft: '#4a4845',
    accent: '#a83c14',
    accentAlt: '#14543a',
    rule: '#d9d6cf',
  },
  /** Spokely's rehearsal stage: dark ground, paper type, its red. */
  spokely: {
    ground: '#0f0d0a',
    ink: '#f4ede0',
    inkSoft: '#b6ab99',
    accent: '#e2593c',
    accentAlt: '#5fae96',
    rule: '#332c23',
  },
  /** Taken from Black Coal, Thin Ice: night, ice, the orange of a sodium lamp. */
  'grounded-transcreation': {
    ground: '#0d1620',
    ink: '#dcebf1',
    inkSoft: '#9db6c2',
    accent: '#f29b38',
    accentAlt: '#cfe3ea',
    rule: '#23323e',
  },
  /** Taken from old film posters: deep red, cream, gold. */
  transcreation: {
    ground: '#efe3cf',
    ink: '#4a1311',
    inkSoft: '#6e1d1b',
    accent: '#8a5a12',
    accentAlt: '#6e1d1b',
    rule: '#d5c3a6',
  },
  /** IELTS Coach's hero image: indigo and amber. */
  'ielts-coach': {
    ground: '#141b4d',
    ink: '#e8eaf6',
    inkSoft: '#b4bbdd',
    accent: '#ffc107',
    accentAlt: '#8c9eff',
    rule: '#2d3566',
  },
};

/** The custom properties a poster frame sets for its own art. */
export function posterStyle(slug: string): React.CSSProperties {
  const p = POSTER_PALETTES[slug];
  if (!p) return {};
  return {
    '--poster-ground': p.ground,
    '--poster-ink': p.ink,
    '--poster-ink-soft': p.inkSoft,
    '--poster-accent': p.accent,
    '--poster-accent-alt': p.accentAlt ?? p.accent,
    '--poster-rule': p.rule,
  } as React.CSSProperties;
}

/**
 * What each poster's artwork shows, in words, for a reader who cannot see it.
 *
 * Every poster is drawn in SVG rather than photographed, so it has no alt text
 * of its own; this is it. Each describes the action the artwork performs and
 * the figures it draws, which are the figures the case study already reports.
 */
export const POSTER_ALT: Record<string, { en: string; zh: string }> = {
  papercraft: {
    en: 'A drafted multiple-choice item under review. Five program checks stamp down the side of the sheet one after another, and a teacher\'s red pen circles one option and rules through the answer key, where six answers all sitting on A are redistributed across the letters.',
    zh: '一道待审的选择题初稿。五道程序检查沿页边依次盖章通过，教师的红笔圈出一个选项，并划掉答案栏里六个全落在 A 的答案，由程序重新分散到各个字母。',
  },
  spokely: {
    en: 'The sentence "The hard part is the delivery." laid out as a prosody score: the words break into a thought group, the function words shrink to weak forms, "delivery" thickens as the nucleus, a falling tone contour is drawn beneath it, and a linking arc joins the words that run together.',
    zh: '句子 The hard part is the delivery. 被排成一份韵律乐谱：先按意群换行，虚词缩小成弱读，delivery 加粗成调核，下方画出降调曲线，连读弧连起读在一起的两个词。',
  },
  'grounded-transcreation': {
    en: 'A film title being settled. The literal rendering "Fireworks in Broad Daylight" is struck through in red and the released English title "Black Coal, Thin Ice" is set below it, over a field of dots standing for 3,240 screened films, of which about 55 per cent light up as having no literal overlap.',
    zh: '一个片名被定下来的过程。字面译名 Fireworks in Broad Daylight 被红笔划掉，下方落定官方译名 Black Coal, Thin Ice。背景是代表 3,240 部初筛电影的点阵，其中约 55% 的点亮起，表示零字面重合。',
  },
  transcreation: {
    en: 'Four steps rising from left to right, one per cultural-schema operation, each carrying the source title and the released translation: The Lion King to 狮子王 (schema match); Ghost to 人鬼情未了 (adaptation); Lolita to 一树梨花压海棠 (reconstruction); and 江湖儿女 to Ash Is Purest White (creation). The steps climb as the cognitive load does.',
    zh: '四级台阶自左向右升起，每级对应一种文化图式操作，并列出原片名和官方译名。图式匹配是 The Lion King 到《狮子王》，图式调适是 Ghost 到《人鬼情未了》。图式重构是 Lolita 到《一树梨花压海棠》，图式创建是《江湖儿女》到 Ash Is Purest White。台阶随认知负荷逐级抬高。',
  },
  'ielts-coach': {
    en: 'A grid of one hundred cells, one per speaking topic in the season\'s bank. Eighty-eight of them are filled, marking the topics that apply to mainland candidates, and forty-eight of those carry a second mark for having carried over from the previous season.',
    zh: '一张一百格的网格，每格一个当季口语话题。其中 88 格填色，表示适用于内地考生的话题；这些格子里有 48 格另有一道标记，表示沿用自上一季。',
  },
};
