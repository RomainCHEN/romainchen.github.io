import { getProject } from '@/content/projects';
import type { Section } from '@/content/types';

/**
 * How each section of a case study is presented.
 *
 * The content says what a section is (its kind); this decides how it is set,
 * from its kind, its content and its neighbours, so a page never runs two
 * sections of the same form in a row and never opens on plain text.
 */
export type Form =
  | 'none'
  | 'cards'
  | 'pull'
  | 'scrolly'
  | 'numbers'
  | 'compare'
  | 'quote'
  | 'ledger'
  | 'table'
  | 'figure'
  | 'diagram'
  | 'walkthrough'
  | 'fold';

export interface Planned {
  form: Form;
  /** For a scrolly prose section: the figure that follows it, drawn as its fixed plate. */
  figure?: Extract<Section, { kind: 'figure' }>;
}


function base(section: Section): Form {
  switch (section.kind) {
    case 'lede':
      return 'none';
    case 'metrics':
      return 'numbers';
    case 'figure':
      return 'figure';
    case 'quote':
      return 'quote';
    case 'evidence':
      return 'ledger';
    case 'table':
      return 'table';
    case 'schemas':
      return 'compare';
    case 'pipeline':
      return 'scrolly';
    case 'loops':
      return 'diagram';
    case 'walkthrough':
      return 'walkthrough';
    case 'exhibit':
    case 'refs':
      return 'fold';
    case 'prose':
      return section.stack ? 'cards' : 'pull';
  }
}

function planSections(sections: Section[], heroAfter?: string): Planned[] {
  const plan: Planned[] = sections.map((s) => ({ form: base(s) }));
  let prev: Form | null = null;
  let first = true;

  for (let i = 0; i < sections.length; i += 1) {
    const s = sections[i];
    const entry = plan[i];
    if (entry.form === 'none') continue;

    if (s.kind === 'figure' && prev === 'figure') {
      // Two figures in a row (usually the page's hero, then this one): this
      // one becomes the fixed plate of the prose after it.
      const next = sections[i + 1];
      if (next?.kind === 'prose' && next.body.en.length >= 2) {
        entry.form = 'none';
        plan[i + 1] = { form: 'scrolly', figure: s };
        prev = 'scrolly';
        i += 1;
        continue;
      }
    }

    if (s.kind === 'prose') {
      const next = sections[i + 1];
      const paragraphs = s.body.en.length;
      // Prose followed by its figure becomes one plate: the figure fixed, the
      // paragraphs scrolling past it as steps.
      if (!first && next?.kind === 'figure' && paragraphs >= 2 && prev !== 'scrolly') {
        entry.form = 'scrolly';
        entry.figure = next;
        plan[i + 1] = { form: 'none' };
      } else if (first) {
        entry.form = 'cards';
      } else if (entry.form === prev) {
        entry.form = entry.form === 'cards' ? 'pull' : 'cards';
      } else if ((prev === 'pull' || prev === 'table') && paragraphs >= 2) {
        // A run of prose alternates between a pull line and cards, so no two
        // neighbours read the same.
        entry.form = 'cards';
      }
    } else if (s.kind === 'pipeline' && entry.form === prev) {
      entry.form = 'cards';
    }

    prev = entry.form;
    first = false;
    // The hero figure (rendered by the page) follows its section.
    if (heroAfter && 'heading' in s && s.heading?.en === heroAfter) prev = 'figure';
  }

  // Every page needs at least two things the reader can operate. If it has
  // fewer, the last prose cast as cards that sits between two other forms
  // becomes a stepped plate, whose steps are buttons.
  const INTERACTIVE: Form[] = ['scrolly', 'compare', 'ledger', 'walkthrough'];
  let count = plan.filter((p) => INTERACTIVE.includes(p.form)).length;
  for (let i = plan.length - 1; i >= 0 && count < 2; i -= 1) {
    const neighbours = [plan[i - 1]?.form, plan[i + 1]?.form];
    if (plan[i].form === 'cards' && sections[i].kind === 'prose' && !neighbours.includes('scrolly') && i > 1) {
      plan[i] = { form: 'scrolly' };
      count += 1;
    }
  }
  return plan;
}

const cache = new Map<string, Planned[]>();

export function planFor(slug: string): Planned[] {
  const hit = cache.get(slug);
  if (hit) return hit;
  const project = getProject(slug);
  if (!project) throw new Error(`planFor: no project "${slug}"`);
  const plan = planSections(project.sections, project.hero?.after);
  cache.set(slug, plan);
  return plan;
}
