import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS, getProject, projectSlugs } from '@/content/projects';
import { CV_SECTIONS, RESUME_UPDATED, SKILLS, WRITING_MEDIA } from '@/content/cv';
import { ABOUT_BODY, ABOUT_LEDE, CURRENTLY } from '@/content/about';
import { IDENTITY_LINE, RESEARCH_INTERESTS, SOCIAL, STATEMENT, STATEMENT_MARKS, UI } from '@/content/site';
import { parseStatement } from '@/lib/statement';
import { LOCALES } from '@/content/types';
import { worldOf } from '@/lib/worlds';

const PUBLIC = path.join(process.cwd(), 'public');

/**
 * Walks any nested content value looking for objects that carry both an `en`
 * and a `zh` key, and asserts neither side is empty. This is the guard against
 * the failure mode of a bilingual site: one language quietly drifting behind.
 */
function collectBilingual(
  value: unknown,
  trail: string,
  found: { trail: string; en: unknown; zh: unknown }[] = [],
): { trail: string; en: unknown; zh: unknown }[] {
  if (value === null || typeof value !== 'object') return found;

  if (Array.isArray(value)) {
    value.forEach((item, i) => collectBilingual(item, `${trail}[${i}]`, found));
    return found;
  }

  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  if (keys.includes('en') && keys.includes('zh')) {
    found.push({ trail, en: record.en, zh: record.zh });
  }

  for (const key of keys) {
    collectBilingual(record[key], `${trail}.${key}`, found);
  }
  return found;
}

function isEmpty(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return false; // empty arrays are allowed (e.g. award entries)
  return value === undefined || value === null;
}

describe('bilingual parity', () => {
  const sources: [string, unknown][] = [
    ['projects', PROJECTS],
    ['cv', CV_SECTIONS],
    ['cv.writing', WRITING_MEDIA],
    ['skills', SKILLS],
    ['about.lede', ABOUT_LEDE],
    ['about.body', ABOUT_BODY],
    ['about.currently', CURRENTLY],
    ['site.statement', STATEMENT],
    ['site.identity', IDENTITY_LINE],
    ['site.interests', RESEARCH_INTERESTS],
    ['site.ui', UI],
  ];

  for (const [name, value] of sources) {
    it(`${name} has both languages everywhere`, () => {
      const entries = collectBilingual(value, name);
      expect(entries.length).toBeGreaterThan(0);

      const missing = entries.filter((e) => isEmpty(e.en) || isEmpty(e.zh));
      expect(missing.map((m) => m.trail)).toEqual([]);
    });
  }

  it('paragraph arrays have the same number of paragraphs in both languages', () => {
    const entries = collectBilingual(PROJECTS, 'projects');
    const mismatched = entries
      .filter((e) => Array.isArray(e.en) && Array.isArray(e.zh))
      .filter((e) => (e.en as unknown[]).length !== (e.zh as unknown[]).length)
      .map((e) => e.trail);
    expect(mismatched).toEqual([]);
  });
});

describe('projects', () => {
  it('have unique slugs and indices', () => {
    expect(new Set(projectSlugs()).size).toBe(PROJECTS.length);
    expect(new Set(PROJECTS.map((p) => p.index)).size).toBe(PROJECTS.length);
  });

  it('resolve by slug', () => {
    for (const slug of projectSlugs()) {
      expect(getProject(slug)?.slug).toBe(slug);
    }
    expect(getProject('nope')).toBeUndefined();
  });

  it('reference images that exist on disk', () => {
    const missing: string[] = [];
    for (const project of PROJECTS) {
      const paths = [
        ...(project.hero ? [project.hero.src] : []),
        ...project.sections.flatMap((s) => (s.kind === 'figure' ? [s.src] : [])),
      ];
      for (const src of paths) {
        if (!fs.existsSync(path.join(PUBLIC, src))) missing.push(`${project.slug}: ${src}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('only link out over https, or to a local file that exists', () => {
    const bad: string[] = [];
    for (const project of PROJECTS) {
      for (const link of project.links) {
        if (link.href.startsWith('https://')) continue;
        if (link.href.startsWith('/')) {
          const target = path.join(PUBLIC, link.href);
          if (!fs.existsSync(target)) bad.push(`${project.slug}: missing ${link.href}`);
          continue;
        }
        bad.push(`${project.slug}: ${link.href}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('give every figure a non-decorative alt text', () => {
    for (const project of PROJECTS) {
      for (const section of project.sections) {
        if (section.kind !== 'figure') continue;
        for (const locale of LOCALES) {
          expect(section.alt[locale].length).toBeGreaterThan(20);
        }
      }
    }
  });
});

/**
 * The Chinese résumé is a separate document built by its own script, and it is
 * rebuilt on its own schedule. Its download link has to carry its own version
 * stamp: it used to borrow the academic CV's date, so a rebuilt PDF kept
 * advertising a stale one and browsers served the cached copy.
 *
 * The stamp is read from the script that prints it on the file, anchored to a
 * line start so a comment quoting the line cannot satisfy the check.
 */
describe('resume version stamp', () => {
  it('matches the version the résumé build script writes into the PDF', () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), 'scripts', 'resume-zh-data.mjs'),
      'utf8',
    );
    const declared = source.match(/^export const UPDATED = '([^']+)'/m)?.[1];
    expect(declared).toBeDefined();
    expect(RESUME_UPDATED).toBe(declared);
  });
});

/**
 * Honesty guards.
 *
 * These encode the evidence status confirmed with the site owner in July 2026.
 * If a future edit upgrades one of these claims, the test fails and forces the
 * change to be deliberate rather than accidental.
 */
describe('evidence claims', () => {
  function stateOf(slug: string, labelFragment: string) {
    const project = getProject(slug);
    const section = project?.sections.find((s) => s.kind === 'evidence');
    if (!section || section.kind !== 'evidence') return undefined;
    return section.items.find((item) => item.label.en.includes(labelFragment))?.state;
  }

  it('reports the PaperCraft teacher pilot as a pilot, not as an established result', () => {
    // The project closed in October 2026 with a final report supplied by the
    // owner: two teachers, three unmoderated sessions, no control arm. That is
    // 'piloted', reported descriptively. It must not become 'shipped' (which
    // would read as validated in use) without a larger study.
    expect(stateOf('papercraft', 'Teacher pilot')).toBe('piloted');
    expect(stateOf('papercraft', 'Answer-correctness')).toBe('piloted');
    expect(stateOf('papercraft', 'Effect of accepted rules')).toBe('piloted');
  });

  it('does not report questionnaire scores from the PaperCraft pilot', () => {
    // With two participants the owner chose findings without SUS or NASA-TLX
    // scores (October 2026).
    const text = JSON.stringify(getProject('papercraft'));
    expect(text).not.toMatch(/SUS|NASA-TLX|TLX/);
  });

  it('does not claim intervention or item data exists', () => {
    expect(stateOf('papercraft', 'intervention metric')).toBe('instrumented');
    expect(stateOf('papercraft', 'item analysis')).toBe('instrumented');
  });

  it('does not claim IELTS Coach improves outcomes', () => {
    // The evidence section was removed at the owner's request (October 2026).
    // With no place to label the claim as untested, the page must not make it.
    const text = JSON.stringify(getProject('ielts-coach'));
    expect(text).not.toMatch(/improves? (your |the )?(scores?|band|retention)|提分|提高分数/i);
  });

  it('does not claim the transcreation comparison is complete', () => {
    expect(stateOf('transcreation', 'Human-machine comparison')).toBe('planned');
  });

  it('reports the GDUFS thesis proposal honestly as designed/planned', () => {
    expect(stateOf('grounded-transcreation', 'Preliminary corpus screening')).toBe('piloted');
    expect(stateOf('grounded-transcreation', 'Thesis proposal')).toBe('designed');
    expect(stateOf('grounded-transcreation', 'Stratified corpus coding')).toBe('planned');
  });

  it('reports Spokely honestly: shipped studio, piloted checks, unrun expert and listener studies', () => {
    expect(stateOf('spokely', 'Hosted studio')).toBe('shipped');
    expect(stateOf('spokely', 'Six-run annotation')).toBe('piloted');
    expect(stateOf('spokely', 'ASR-verified reference playback')).toBe('piloted');
    expect(stateOf('spokely', 'Expert annotation benchmark')).toBe('designed');
    expect(stateOf('spokely', 'Within-subject read-aloud listener study')).toBe('planned');
  });

  it('never states a number for an unrun study', () => {
    const forbidden = /SUS\s*(score|=|:)?\s*\d|\bn\s*=\s*[1-9]/i;
    for (const project of PROJECTS) {
      const text = JSON.stringify(project);
      expect(text, `${project.slug} appears to report study numbers`).not.toMatch(forbidden);
    }
  });
});

/**
 * The opening statement is written as display lines with its own markup, and
 * its marks name the words they sit on. Both are parsed here exactly as the
 * page parses them, so a rewrite that leaves a mark pointing at a word that is
 * gone, or breaks the markup, fails before it reaches the page.
 */
describe('opening statement', () => {
  it('parses in both languages, with every mark on a word it contains', () => {
    for (const locale of LOCALES) {
      const parsed = parseStatement(locale);
      expect(parsed.lines.length, locale).toBeGreaterThan(0);
      expect(parsed.text.length, locale).toBeGreaterThan(10);
      expect(parsed.text, locale).not.toMatch(/[[\]|*‖]/);
      expect(parsed.marks.length, locale).toBeGreaterThan(0);
    }
  });

  it('glosses at most three words, each carrying the other language', () => {
    for (const locale of LOCALES) {
      const glossed = parseStatement(locale)
        .lines.flat(2)
        .filter((token) => token.kind === 'gloss');
      expect(glossed.length).toBeGreaterThan(0);
      expect(glossed.length).toBeLessThanOrEqual(3);
      const han = /[一-鿿]/;
      for (const token of glossed) {
        if (token.kind !== 'gloss') continue;
        expect(han.test(token.gloss), `${locale}: ${token.text} → ${token.gloss}`).toBe(locale === 'en');
      }
    }
  });

  it('refuses a mark on a word the statement does not contain', () => {
    const saved = STATEMENT_MARKS.en;
    STATEMENT_MARKS.en = [{ kind: 'correction', on: 'nowhere-in-the-copy' }];
    try {
      expect(() => parseStatement('en')).toThrow(/not in the en statement/);
    } finally {
      STATEMENT_MARKS.en = saved;
    }
  });
});

/**
 * Every project has a world, and each world's inks are legible on its own
 * ground in both themes: text at 4.5:1, the accent's ink at 4.5:1. Read from
 * app/worlds.css, where the tokens are declared and nowhere else.
 */
describe('worlds', () => {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  };
  const ratio = (a: string, b: string) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const css = fs.readFileSync(path.join(process.cwd(), 'app/worlds.css'), 'utf8');
  /** The declarations of the first rule whose selector is exactly `selector`. */
  const block = (selector: string): Record<string, string> => {
    const at = css.indexOf(`${selector} {`);
    if (at === -1) return {};
    const body = css.slice(css.indexOf('{', at) + 1, css.indexOf('}', at));
    return Object.fromEntries(
      [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
    );
  };

  it('exist for every project', () => {
    for (const slug of projectSlugs()) {
      expect(Object.keys(block(`[data-world='${worldOf(slug)}']`)).length, slug).toBeGreaterThan(5);
    }
  });

  it('keep their text legible on their own ground, light and dark', () => {
    const low: string[] = [];
    for (const theme of ['light', 'dark'] as const) {
      const grounds = theme === 'light' ? block(':root') : { ...block(':root'), ...block('.dark') };
      for (const slug of projectSlugs()) {
        const world = worldOf(slug);
        const base = block(`[data-world='${world}']`);
        const tokens = theme === 'light' ? base : { ...base, ...block(`.dark [data-world='${world}']`) };
        const ground = grounds[`--g-${world}`];
        for (const role of ['--w-ink', '--w-ink-soft', '--w-accent-ink']) {
          const colour = tokens[role];
          if (!colour?.startsWith('#') || !ground) continue;
          const r = ratio(colour, ground);
          if (r < 4.5) low.push(`${theme} ${world} ${role} ${r.toFixed(2)}:1`);
        }
      }
    }
    expect(low).toEqual([]);
  });
});

describe('films', () => {
  it('point at files that exist, are web-sized, and carry their captions', () => {
    for (const project of PROJECTS) {
      if (!project.film) continue;
      const { src, poster, tracks } = project.film;
      for (const file of [src, poster, ...(tracks ?? []).map((t) => t.src)]) {
        expect(fs.existsSync(path.join(PUBLIC, file)), `${project.slug}: ${file}`).toBe(true);
      }
      // The originals are 11 and 13 MB; the site ships the re-encoded cut.
      const mb = fs.statSync(path.join(PUBLIC, src)).size / 1024 / 1024;
      expect(mb, `${project.slug}: ${src} is ${mb.toFixed(1)} MB`).toBeLessThan(4.5);
    }
  });
});

describe('social links', () => {
  it('are all https', () => {
    for (const link of SOCIAL) {
      expect(link.href.startsWith('https://'), link.href).toBe(true);
    }
  });
});
