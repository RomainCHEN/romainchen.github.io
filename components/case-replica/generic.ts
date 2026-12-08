import { nextOf } from './adapt';
import type { Block, Card, Figure, ReplicaCase, Section } from './types';
import { UI, path } from '@/content/site';
import { projectTitle } from '@/lib/locale';
import type { Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;
type FigureSection = Extract<Any, { kind: 'figure' }>;

/** The id a section's heading gives it, as the site's own renderer derives it. */
function anchor(section: Any, i: number): string {
  if ('heading' in section && section.heading) {
    return section.heading.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
  }
  return `section-${i}`;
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

function tableOf(section: Extract<Any, { kind: 'table' }>, locale: Locale): Block {
  return {
    kind: 'table',
    label: section.head.map((cell) => cell[locale]).join(' · '),
    head: section.head.map((cell) => cell[locale]),
    rows: section.rows.map((row) => row.map((cell) => cell[locale])),
    caption: section.caption?.[locale],
  };
}

function evidenceOf(section: Extract<Any, { kind: 'evidence' }>, locale: Locale): Block {
  return {
    kind: 'expand',
    items: section.items.map((item) => ({
      label: item.label[locale],
      state: item.state,
      stateWord: UI.evidenceStates[item.state][locale],
      detail: item.detail[locale],
    })),
  };
}

/**
 * Any project in the replica layout, from its content alone: each section
 * takes the block that holds its kind of content, in the order the content
 * gives them. A project with its own adapter (PaperCraft) uses that instead;
 * this is what the others render until they have one.
 */
export function genericCase(project: Project, locale: Locale): ReplicaCase {
  const sections: Section[] = [];
  // A section without a heading of its own belongs to the chapter above it.
  let chapter = 'top';

  project.sections.forEach((section, i) => {
    const id = anchor(section, i);
    if ('heading' in section && section.heading) chapter = id;
    const base = { id, chapter, tone: sections.length % 2 === 1 ? ('warm' as const) : ('plain' as const) };
    const heading = 'heading' in section && section.heading ? section.heading[locale] : undefined;

    switch (section.kind) {
      case 'lede':
        sections.push({
          ...base,
          statement: section.body[locale][0],
          body: section.body[locale].slice(1),
          blocks: [],
        });
        break;
      case 'prose':
        sections.push({ ...base, title: heading, body: section.body[locale], blocks: [] });
        break;
      case 'quote':
        sections.push({
          ...base,
          statement: section.body[locale],
          body: section.cite ? [section.cite[locale]] : [],
          blocks: [],
        });
        break;
      case 'figure':
        sections.push({
          ...base,
          title: section.title?.[locale],
          blocks: [{ kind: 'visual', figure: figureOf(section, locale) }],
        });
        break;
      case 'metrics': {
        const cards: Card[] = section.items.map((item, n) => ({
          hue: (['a', 'b', 'c'] as const)[n % 3],
          value: item.value,
          unit: item.unit?.[locale],
          title: item.label[locale],
          rows: item.note ? [{ text: item.note[locale] }] : undefined,
        }));
        sections.push({ ...base, title: heading, blocks: [{ kind: 'cards', cards }] });
        break;
      }
      case 'pipeline': {
        const cards: Card[] = section.stages.map((stage) => ({
          title: stage.title[locale],
          rows: [
            { text: stage.what[locale], note: UI.what[locale] },
            { text: stage.why[locale], note: UI.why[locale] },
          ],
        }));
        sections.push({
          ...base,
          title: section.heading[locale],
          lede: section.intro[locale][0],
          blocks: [{ kind: 'cards', cards }],
        });
        break;
      }
      case 'schemas': {
        const cards: Card[] = section.cases.map((item) => ({
          title: item.operation[locale],
          rows: [
            { text: item.source, note: UI.sourceTitle[locale] },
            { text: item.human, note: UI.humanTitle[locale] },
            { text: item.machine, note: UI.machineTitle[locale] },
            { text: item.reading[locale] },
          ],
        }));
        sections.push({
          ...base,
          title: section.heading[locale],
          lede: section.intro[locale][0],
          blocks: [{ kind: 'cards', cards }],
        });
        break;
      }
      case 'loops': {
        const cards: Card[] = [...section.online, ...section.offline].map((node) => ({
          hue: node.tone === 'teacher' ? 'b' : node.tone === 'check' ? 'c' : 'a',
          title: node.title[locale],
          unit: node.detail?.[locale],
        }));
        sections.push({
          ...base,
          title: section.heading[locale],
          lede: section.intro[locale][0],
          body: [section.caption[locale]],
          blocks: [{ kind: 'cards', cards }],
        });
        break;
      }
      case 'walkthrough': {
        const cards: Card[] = section.steps.map((step) => ({
          title: step.title[locale],
          unit: step.tag[locale],
          lines: [step.body[locale]],
        }));
        sections.push({
          ...base,
          title: section.heading[locale],
          lede: section.intro[locale][0],
          blocks: [{ kind: 'cards', cards }],
        });
        break;
      }
      case 'evidence':
        sections.push({
          ...base,
          title: section.heading[locale],
          lede: section.intro[locale][0],
          blocks: [evidenceOf(section, locale)],
        });
        break;
      case 'table':
        sections.push({ ...base, title: heading, blocks: [tableOf(section, locale)] });
        break;
      case 'exhibit': {
        const cards: Card[] = section.blocks.map((block) => ({
          title: block.label[locale],
          rows: [{ text: block.source }],
          lines: [block.text],
        }));
        sections.push({
          ...base,
          title: heading,
          lede: section.intro?.[locale][0],
          body: section.caption ? [section.caption[locale]] : [],
          blocks: [{ kind: 'cards', cards }],
        });
        break;
      }
      case 'refs':
        sections.push({
          ...base,
          title: section.heading[locale],
          body: section.note ? [section.note[locale]] : [],
          blocks: [{ kind: 'refs', items: section.items }],
        });
        break;
      default: {
        const never: never = section;
        throw new Error(`case replica: no block for section ${JSON.stringify(never)}`);
      }
    }
  });

  const hero = project.hero;
  return {
    slug: project.slug,
    title: projectTitle(project, locale),
    lede: project.blurb[locale],
    chips: [project.role[locale], project.period[locale]],
    hero: hero
      ? { src: hero.src, alt: hero.alt[locale], w: hero.w ?? 2400, h: hero.h ?? 1500 }
      : undefined,
    back: { href: path(locale, 'work'), label: `← ${UI.allWork[locale]}` },
    did: { label: UI.whatIDid[locale], items: project.did[locale] },
    sections,
    // No short chapter names exist for these projects yet, so the pill stays
    // off; each page gets its own when its adapter is written.
    chapters: [],
    links: project.links.map((link) => ({
      label: link.label[locale],
      href: link.href,
      primary: link.primary,
    })),
    next: nextOf(project, locale),
  };
}
