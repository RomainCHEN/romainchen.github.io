import type { ReactNode } from 'react';
import type { Evidence, Locale } from '@/content/types';

/**
 * The data a case page hands the replica layout. One shape for every
 * project: the page is the reference's sequence of sections, each with a head
 * and one or more blocks, and a project's adapter decides which block carries
 * which piece of its content.
 */

/** Which of a project's three hues a card, step or figure panel takes. */
export type Hue = 'a' | 'b' | 'c';

export interface Figure {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the file, so the layout knows its shape before it loads. */
  w: number;
  h: number;
  caption?: string;
  /** Caps the window's width in px, so a small image is shown at its own width and not stretched. */
  maxWidth?: number;
}

export interface Row {
  text: string;
  /** The small right-hand note of a row: who said it, or what the row is. */
  note?: string;
}

export interface Card {
  hue?: Hue;
  /** The big figure a card leads with. */
  value?: string;
  /** The words directly under the figure, e.g. what it is a count of. */
  unit?: string;
  title: string;
  rows?: Row[];
  /** Set on a road card: a numbered dot, then paragraphs instead of rows. */
  dot?: string;
  lines?: string[];
}

export interface Step {
  hue?: Hue;
  tag: string;
  title: string;
  body: string;
  /** Names the figure the fixed frame shows while this step is current. */
  view?: string;
  /** Locale for a `view` device that adapts its interface chrome. */
  locale?: Locale;
  /** An image of the step's own, shown in place of a `view`. */
  figure?: Figure;
}

export interface Note {
  title: string;
  body: string;
}

export interface ExpandItem {
  label: string;
  /** The evidence state, shown as its word; the detail opens in place. */
  state?: Evidence;
  stateWord?: string;
  detail: string;
}

export interface Board {
  /** How many of `total` items the state lights. */
  lit: number;
  total: number;
  /** The count as the page prints it, e.g. "36" and "of 40 paired topics". */
  readout: string;
  unit: string;
  /** Text rows to draw instead of the cells and the count, one row a line. */
  lines?: string[];
}

export type Block =
  /** 整幅视觉: a full-width figure, with notes under it. */
  | { kind: 'visual'; figure: Figure; notes?: Note[] }
  /** 固定图配滚动步骤: one fixed figure and the steps that scroll past it. */
  | { kind: 'steps'; steps: Step[]; label: string }
  /** 卡片网格 */
  | { kind: 'cards'; cards: Card[]; road?: boolean }
  /** 前后对比滑块 */
  | {
      kind: 'compare';
      /** What the comparison shows, for the slider's accessible name. */
      label: string;
      /** The copy beside it: the change as a figure, what it counts, and the note. */
      title: string;
      note: string;
      beforeLabel: string;
      afterLabel: string;
      before: Board;
      after: Board;
    }
  | { kind: 'table'; title?: string; label: string; head: string[]; rows: string[][]; caption?: string }
  /** 列表条目原地展开 */
  | { kind: 'expand'; items: ExpandItem[] }
  | { kind: 'refs'; items: { text: string; href?: string }[] }
  /** A project's own piece, rendered as a block of the section it belongs to. */
  | { kind: 'custom'; node: ReactNode };

export interface Section {
  id: string;
  /** The chapter this section belongs to; sections that share one light the same pill entry. */
  chapter: string;
  tone?: 'plain' | 'warm';
  label?: string;
  title?: string;
  /** The one sentence a section opens on, set at statement size. */
  statement?: string;
  lede?: string;
  body?: string[];
  /**
   * Set to 2 on a section that opens with a statement and has exactly two
   * paragraphs of body: the two paragraphs then stand side by side on a wide
   * screen. The template fails the build if the section does not have that
   * shape, so the option is never silently ignored.
   */
  bodyCols?: 2;
  /**
   * 图文分栏: the head and body sit in one column and this figure in the
   * other. `node` replaces the figure's picture with something the page
   * builds, such as a running demo; the figure, when there is one, still
   * gives the caption. `bare` drops the tinted panel, for a node that brings
   * its own ground or none at all.
   */
  aside?: { figure?: Figure; node?: ReactNode; hue?: Hue; flip?: boolean; bare?: boolean };
  blocks: Block[];
}

export interface Chapter {
  id: string;
  label: string;
}

export interface ReplicaCase {
  slug: string;
  title: string;
  lede: string;
  chips: string[];
  hero?: Figure;
  /** A project's own hero visual, drawn in the hero's window in place of the `hero` image. */
  heroNode?: ReactNode;
  /**
   * What I did on the project, as a note between the hero and the first
   * section. It belongs to no chapter and takes no tone of its own.
   */
  did?: { label: string; items: string[] };
  back: { href: string; label: string };
  sections: Section[];
  /** The pill's entries, in reading order. Empty where a project has no short chapter names yet. */
  chapters: Chapter[];
  links: { label: string; href: string; primary?: boolean }[];
  next?: { href: string; label: string; title: string; cta: string };
}
