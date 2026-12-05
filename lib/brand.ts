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
  path: string;
  /**
   * How large the mark is drawn, where a set of marks has to read as one
   * size. Absent means 1.
   */
  scale?: number;
}

/** An institution's logo, shown in its own colours. */
export interface Logo {
  src: string;
  /** Intrinsic size of the file, for the aspect ratio. */
  w: number;
  h: number;
  alt: { en: string; zh: string };
}

const glyph = (icon: { title: string; hex: string; path: string }): Glyph => ({
  title: icon.title,
  hex: `#${icon.hex}`,
  path: icon.path,
});

/**
 * Marks drawn to the simple-icons conventions (24×24, one colour, one path)
 * where no official vector exists. They are plain lettermarks, not imitations
 * of a logo.
 */
const LETTERMARK = {
  trados: {
    title: 'Trados',
    hex: '#8353FD',
    path: 'M3 3h18v4.5h-6.75V21h-4.5V7.5H3z',
  },
  dejavu: {
    title: 'Déjà Vu',
    hex: '#1E5AA8',
    path: 'M4 3h7a9 9 0 0 1 0 18H4zm4.5 4.5v9H11a4.5 4.5 0 0 0 0-9z',
  },
  sql: {
    title: 'SQL',
    hex: '#336791',
    path: 'M12 2C7 2 3 3.8 3 6v12c0 2.2 4 4 9 4s9-1.8 9-4V6c0-2.2-4-4-9-4zm0 2.5c3.9 0 6.5 1.2 6.5 1.5S15.9 7.5 12 7.5 5.5 6.3 5.5 6 8.1 4.5 12 4.5zM5.5 9.1C7.2 9.7 9.5 10 12 10s4.8-.3 6.5-.9V12c0 .3-2.6 1.5-6.5 1.5S5.5 12.3 5.5 12zm0 6C7.2 15.7 9.5 16 12 16s4.8-.3 6.5-.9V18c0 .3-2.6 1.5-6.5 1.5S5.5 18.3 5.5 18z',
  },
} satisfies Record<string, Glyph>;

export const GLYPHS = {
  typescript: glyph(siTypescript),
  react: glyph(siReact),
  nextjs: glyph(siNextdotjs),
  python: glyph(siPython),
  java: glyph(siOpenjdk),
  postgresql: glyph(siPostgresql),
  supabase: glyph(siSupabase),
  r: glyph(siR),
  ollama: glyph(siOllama),
  vitest: glyph(siVitest),
  mcp: glyph(siModelcontextprotocol),
  ieee: glyph(siIeee),
  mimo: glyph(siXiaomi),
  wechat: glyph(siWechat),
  ...LETTERMARK,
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
} satisfies Record<string, Logo>;

export type LogoId = keyof typeof LOGOS;

/**
 * Skill items, by their text in content/cv.ts (both languages), to the marks
 * drawn beside them. An item with no entry is set as text alone.
 */
const SKILL_GLYPHS: Record<string, GlyphId[]> = {
  TypeScript: ['typescript'],
  'React / Next.js': ['react', 'nextjs'],
  Python: ['python'],
  Java: ['java'],
  'PostgreSQL / Supabase': ['postgresql', 'supabase'],
  'LLM pipelines, RAG and agents': ['mcp'],
  '大模型应用开发（RAG、Agent）': ['mcp'],
  SQL: ['sql'],
  R: ['r'],
  'CAT tools: Trados, Déjà Vu': ['trados', 'dejavu'],
  '计算机辅助翻译（CAT）：Trados、Déjà Vu': ['trados', 'dejavu'],
};

/**
 * The size each mark is drawn at in the CV's skill grid, so that marks of
 * very different weight read as one set: a solid square (TypeScript) is
 * drawn smaller than a thin outline (PostgreSQL) that fills the same box.
 *
 * Each figure is 1 over the geometric mean of two properties measured once
 * from the path itself: its extent (the longer side of its ink, over 24) and
 * its weight (the square root of its ink area, over 16), held between 0.85
 * and 1.3.
 */
const SKILL_SCALE: Partial<Record<GlyphId, number>> = {
  typescript: 0.86,
  react: 1.1,
  nextjs: 0.89,
  python: 0.92,
  java: 1.3,
  postgresql: 1.23,
  supabase: 1.04,
  r: 1,
  mcp: 1.14,
  sql: 1.15,
  trados: 1.3,
  dejavu: 1.23,
};

export function skillGlyphs(item: string): Glyph[] {
  return (SKILL_GLYPHS[item] ?? []).map((id) => ({ ...GLYPHS[id], scale: SKILL_SCALE[id] }));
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
];

export function orgLogos(orgEn: string | undefined): Logo[] {
  if (!orgEn) return [];
  const hit = ORG_LOGOS.find(([needle]) => orgEn.includes(needle));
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
