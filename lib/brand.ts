import {
  siIeee,
  siModelcontextprotocol,
  siNextdotjs,
  siOllama,
  siOpenjdk,
  siPostgresql,
  siPython,
  siR,
  siReact,
  siSupabase,
  siTypescript,
  siVitest,
  siWechat,
  siXiaomi,
} from 'simple-icons';

/**
 * Names on the CV and the marks that go with them.
 *
 * Each key is text exactly as it appears in content/cv.ts, so a mark is found
 * by the same string the reader sees. Sources and licences for every mark are
 * in public/brand/SOURCES.md.
 */

/** A single-colour 24×24 mark, inlined at build time. */
export interface Glyph {
  title: string;
  /** Brand colour, shown on hover and focus. */
  hex: string;
  /** What the mark takes on the dark ground, for a brand colour that is black. */
  darkHex?: string;
  path: string;
}

/** An institution's logo, shown in its own colours. */
export interface Logo {
  src: string;
  /** Intrinsic size of the file, for the aspect ratio. */
  w: number;
  h: number;
  alt: { en: string; zh: string };
}

/** The colour a black mark takes on the dark ground, where black would vanish. */
const ON_DARK = '#f2f2f0';

const glyph = (icon: { title: string; hex: string; path: string }, darkHex?: string): Glyph => ({
  title: icon.title,
  hex: `#${icon.hex}`,
  darkHex,
  path: icon.path,
});

export const GLYPHS = {
  typescript: glyph(siTypescript),
  react: glyph(siReact),
  nextjs: glyph(siNextdotjs, ON_DARK),
  python: glyph(siPython),
  java: glyph(siOpenjdk, ON_DARK),
  postgresql: glyph(siPostgresql),
  supabase: glyph(siSupabase),
  r: glyph(siR),
  ollama: glyph(siOllama),
  vitest: glyph(siVitest),
  mcp: glyph(siModelcontextprotocol, ON_DARK),
  ieee: glyph(siIeee),
  mimo: glyph(siXiaomi),
  wechat: glyph(siWechat),
} satisfies Record<string, Glyph>;

export type GlyphId = keyof typeof GLYPHS;

export const LOGOS = {
  gdufs: {
    src: '/brand/gdufs.svg',
    w: 237,
    h: 237,
    alt: { en: 'Guangdong University of Foreign Studies emblem', zh: '广东外语外贸大学校徽' },
  },
  mpu: {
    src: '/brand/mpu.svg',
    w: 425,
    h: 477,
    alt: { en: 'Macao Polytechnic University emblem', zh: '澳门理工大学校徽' },
  },
  newOriental: {
    src: '/brand/new-oriental.svg',
    w: 400,
    h: 180,
    alt: { en: 'New Oriental logo', zh: '新东方标志' },
  },
  cantonFair: {
    src: '/brand/canton-fair.svg',
    w: 46,
    h: 42,
    alt: { en: 'Canton Fair logo', zh: '广交会标志' },
  },
  dowstone: {
    src: '/brand/dowstone.png',
    w: 139,
    h: 74,
    alt: { en: 'Dowstone Technology logo', zh: '道氏技术标志' },
  },
  sspai: {
    src: '/brand/sspai.svg',
    w: 36,
    h: 36,
    alt: { en: 'sspai logo', zh: '少数派标志' },
  },
  ciuti: {
    src: '/brand/ciuti.png',
    w: 455,
    h: 168,
    alt: { en: 'CIUTI logo', zh: 'CIUTI（国际大学翻译学院联合会）标志' },
  },
  worldMediaSummit: {
    src: '/brand/world-media-summit.png',
    w: 265,
    h: 235,
    alt: { en: 'World Media Summit logo', zh: '世界媒体峰会标志' },
  },
  bela: {
    src: '/brand/bela-education.png',
    w: 119,
    h: 93,
    alt: { en: 'BELA Education logo', zh: '贝拉教育标志' },
  },
  trados: {
    src: '/brand/trados.png',
    w: 158,
    h: 155,
    alt: { en: 'Trados logo', zh: 'Trados 标志' },
  },
  dejaVu: {
    src: '/brand/deja-vu.png',
    w: 112,
    h: 112,
    alt: { en: 'Déjà Vu logo', zh: 'Déjà Vu 标志' },
  },
  linux: {
    src: '/brand/linux.svg',
    w: 24,
    h: 24,
    alt: { en: 'Linux mark', zh: 'Linux 标志' },
  },
  spokely: {
    src: '/brand/spokely.svg',
    w: 64,
    h: 64,
    alt: { en: 'Spokely logo', zh: 'Spokely 标志' },
  },
  ieltsCoach: {
    src: '/brand/ielts-coach.svg',
    w: 64,
    h: 64,
    alt: { en: 'IELTS Coach logo', zh: 'IELTS Coach 标志' },
  },
} satisfies Record<string, Logo>;

export type LogoId = keyof typeof LOGOS;

/**
 * Skill items, by their text in content/cv.ts (both languages), to the marks
 * drawn beside them. An item with no entry is set as text alone.
 */
const SKILL_MARKS: Record<string, { glyphs?: GlyphId[]; logos?: LogoId[] }> = {
  TypeScript: { glyphs: ['typescript'] },
  'React / Next.js': { glyphs: ['react', 'nextjs'] },
  Python: { glyphs: ['python'] },
  Java: { glyphs: ['java'] },
  'PostgreSQL / Supabase': { glyphs: ['postgresql', 'supabase'] },
  'LLM pipelines, RAG and agents': { glyphs: ['mcp'] },
  '大模型应用开发（RAG、Agent）': { glyphs: ['mcp'] },
  R: { glyphs: ['r'] },
  Trados: { logos: ['trados'] },
  'Déjà Vu': { logos: ['dejaVu'] },
};

/** The marks set beside a skill item: single-colour glyphs and real logos. */
export function skillMarks(item: string): { glyphs: Glyph[]; logos: Logo[] } {
  const marks = SKILL_MARKS[item];
  return {
    glyphs: (marks?.glyphs ?? []).map((id) => GLYPHS[id]),
    logos: (marks?.logos ?? []).map((id) => LOGOS[id]),
  };
}

/**
 * Organisations, by the English org line of a CV entry, to the logos set
 * beside it. Matched on a substring of the line, so the line itself can carry
 * a role or a ticker after the name.
 */
const ORG_LOGOS: [string, LogoId[]][] = [
  ['Guangdong University of Foreign Studies · Macao Polytechnic University', ['gdufs', 'mpu']],
  ['Guangdong Dowstone Technology', ['dowstone']],
  ['New Oriental Education', ['newOriental']],
  ['China Foreign Trade Centre', ['cantonFair']],
  ['GDUFS Alumni Affairs Office', ['gdufs']],
  ['Translation Studies, GDUFS', ['gdufs']],
  ['Guangzhou Bella Education', ['bela']],
  ['CIUTI', ['ciuti']],
  ['World Media Summit', ['worldMediaSummit']],
  ['Linux', ['linux']],
];

export function orgLogos(orgEn: string | undefined): Logo[] {
  if (!orgEn) return [];
  const hit = ORG_LOGOS.find(([needle]) => orgEn.includes(needle));
  return hit ? hit[1].map((id) => LOGOS[id]) : [];
}

/**
 * Projects whose org line names no institution, by a substring of the
 * English title, to the institution the project belongs to.
 */
const PROJECT_LOGOS: [string, LogoId[]][] = [
  ['PaperCraft', ['mpu']],
  ['Transcreation in the age of', ['gdufs']],
  ['Spokely', ['spokely']],
  ['IELTS Coach', ['ieltsCoach']],
];

export function projectLogos(titleEn: string | undefined): Logo[] {
  if (!titleEn) return [];
  const hit = PROJECT_LOGOS.find(([needle]) => titleEn.includes(needle));
  return hit ? hit[1].map((id) => LOGOS[id]) : [];
}

/**
 * Writing and media entries that name their platform in the title rather
 * than in an org line, by a substring of the English title.
 */
const TITLE_MARKS: [string, { logo?: LogoId; glyph?: GlyphId }][] = [
  ['sspai', { logo: 'sspai' }],
  ['(WeChat)', { glyph: 'wechat' }],
];

export function platformMark(titleEn: string, orgEn: string | undefined): { logo?: Logo; glyph?: Glyph } {
  const org = orgLogos(orgEn)[0];
  if (org) return { logo: org };
  const hit = TITLE_MARKS.find(([needle]) => titleEn.includes(needle))?.[1];
  if (!hit) return {};
  return {
    logo: hit.logo ? LOGOS[hit.logo] : undefined,
    glyph: hit.glyph ? GLYPHS[hit.glyph] : undefined,
  };
}
