/**
 * Content model.
 *
 * Every piece of prose on this site is bilingual. Rather than sprinkling
 * translation keys through the components, content is authored as structured,
 * typed data with both languages side by side. That keeps the two versions
 * from drifting apart and lets a test assert parity.
 */

export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

/** A value that exists in both languages. */
export type L<T = string> = Record<Locale, T>;

/** Paragraph runs, so prose blocks stay structured rather than one HTML blob. */
export type Paragraphs = L<string[]>;

/**
 * How much empirical backing a claim has. Used to label every research
 * component honestly: a system that is built is not a system that is
 * evaluated, and the site says so on the page rather than in a footnote.
 */
export type Evidence =
  /** Built, deployed, in real use. */
  | 'shipped'
  /** Finished work: a research milestone such as a settled framework or a built dataset. */
  | 'completed'
  /** Built and instrumented, but no data collected yet. */
  | 'instrumented'
  /** Run at small scale (a pilot, or an offline test); results reported descriptively with their limits. */
  | 'piloted'
  /** Study running with participants; data still being collected, no result reported. */
  | 'collecting'
  /** Instruments and protocol written; study not yet run. */
  | 'designed'
  /** Specified in the roadmap, not built. */
  | 'planned';

export type Section =
  | {
      kind: 'prose';
      heading?: L;
      body: Paragraphs;
      note?: L;
      /**
       * Each paragraph is one card in a stack that piles up as the reader
       * scrolls. Use it where every paragraph is one item of a list the
       * heading names ("Three design choices").
       */
      stack?: boolean;
    }
  | { kind: 'lede'; body: Paragraphs }
  | {
      kind: 'figure';
      src: string;
      alt: L;
      /** Short heading beside the figure, where a body sets it in two columns. */
      title?: L;
      caption: L;
      /** Intrinsic pixel size of the file. lib/figure.ts derives the display size from it. */
      w?: number;
      h?: number;
      /**
       * Path to a full-resolution version, linked from the caption.
       *
       * Use it when the figure is a crop of a dense document: the crop keeps the
       * type readable on the page, and this lets a reader who wants the whole
       * sheet go and get it.
       */
      full?: string;
    }
  | {
      kind: 'metrics';
      heading?: L;
      items: { value: string; unit?: L; label: L; note?: L }[];
    }
  | {
      kind: 'pipeline';
      heading: L;
      intro: Paragraphs;
      stages: { id: string; title: L; what: L; why: L }[];
    }
  | {
      kind: 'schemas';
      heading: L;
      intro: Paragraphs;
      cases: {
        operation: L;
        load: 1 | 2 | 3 | 4;
        source: string;
        human: string;
        machine: string;
        reading: L;
      }[];
    }
  | {
      kind: 'loops';
      heading: L;
      intro: Paragraphs;
      /** Short description for assistive technology; the caption carries the prose. */
      alt: L;
      /** Nodes of the online band, in the order the work happens. */
      online: { title: L; detail?: L; tone?: 'check' | 'teacher' }[];
      /** Nodes of the offline band, written in the order the work happens. */
      offline: { title: L; detail?: L; tone?: 'check' | 'teacher' }[];
      bandLabels: { online: L; offline: L };
      edgeLabels: { corrections: L; rules: L; repair: L };
      caption: L;
    }
  | {
      kind: 'evidence';
      heading: L;
      intro: Paragraphs;
      items: { label: L; state: Evidence; detail: L }[];
    }
  | {
      /**
       * One item followed through a loop, a step at a time: the steps scroll
       * past a fixed device that shows the same item at each step. `view`
       * names what the device shows; the project's world draws it.
       */
      kind: 'walkthrough';
      heading: L;
      intro: Paragraphs;
      steps: {
        tag: L;
        tone: 'model' | 'program' | 'teacher' | 'offline' | 'next';
        view: 'prompt' | 'checks' | 'edit' | 'distil' | 'decide' | 'next';
        title: L;
        body: L;
      }[];
    }
  | {
      kind: 'table';
      heading?: L;
      head: L[];
      rows: L[][];
      caption?: L;
      /**
       * Folded behind its heading by default, because most tables are detail a
       * reader opens on demand. Set false where the table is the argument
       * itself and the page has nothing else that summarises it.
       */
      collapsed?: boolean;
    }
  | {
      kind: 'exhibit';
      heading?: L;
      intro?: Paragraphs;
      /**
       * Text quoted verbatim from the application source. Unlike every other
       * string on a case study this is not translated and not rewritten: it is
       * the artefact itself. `source` names the file it was read out of so a
       * reader can check the quotation rather than take it on trust.
       */
      blocks: { label: L; source: string; text: string }[];
      caption?: L;
    }
  | {
      kind: 'quote';
      body: L;
      cite?: L;
    }
  | {
      kind: 'refs';
      heading: L;
      /** Citations stay in their original language; you do not translate a reference. */
      items: { text: string; href?: string }[];
      /** Prose belongs here, where it can be bilingual, not in the citation list. */
      note?: L;
    };

export interface ProjectLink {
  label: L;
  href: string;
  /** Rendered as the primary action. */
  primary?: boolean;
}

export interface Project {
  slug: string;
  /** Two-digit index used as a typographic device in listings. */
  index: string;
  title: string;
  /** Chinese display title for Chinese pages; keeps product names as-is and translates thesis/paper titles. */
  titleZh?: string;
  subtitle: L;
  /** One line, shown in the index list. */
  blurb: L;
  period: L;
  role: L;
  /** Short verb-led list of concrete work I carried out on the project. */
  did: L<string[]>;
  /** Short kicker describing the kind of work. */
  discipline: L;
  /**
   * Product and library names stay as they are; conceptual tags carry a
   * translation, so a Chinese reader is not left with an English label next to a
   * translated one.
   */
  tags: (string | L)[];
  hero?: {
    src: string;
    alt: L;
    w?: number;
    h?: number;
    full?: string;
    /**
     * The section, by its English heading, that the hero figure follows in
     * the case study. The head of the page is the project's stage, so the
     * figure sits with the section it illustrates.
     */
    after?: string;
    /**
     * Optional image for the index hover and thumbnail. When the case-study
     * hero is a wide diagram that reads badly in a small cropped box, this
     * keeps a squarer screenshot in the index. Falls back to `src`.
     */
    thumb?: { src: string; w?: number; h?: number };
  };
  links: ProjectLink[];
  /**
   * A promotional film, played on request in the case study. Paths are under
   * public/; captions are WebVTT, one track per language the film has.
   */
  film?: {
    src: string;
    poster: string;
    /** What the film is, for the play button and assistive technology. */
    title: L;
    tracks?: { src: string; lang: Locale; label: string }[];
  };
  /** Headline facts, shown as a spec block at the top of the case study. */
  facts: { label: L; value: L }[];
  /**
   * The project's chapter on the home page: a one-line statement of where the
   * human–AI line sits; its one strongest piece of evidence, as a figure and
   * the words that follow it, taken from a number the case study already
   * reports, never a new one; and what its stage shows, for assistive
   * technology (the cover's alt text if absent).
   */
  chapter: { line: L; figure: string; stat: L; fact: L; stage?: L };
  sections: Section[];
  /** Listed on the index page in reading order. */
  featured: boolean;
}

/** The tone shapes of a contour mark, as Spokely's score names them. */
export type StatementTone = 'fall' | 'rise' | 'fall-rise' | 'rise-fall' | 'level';

/**
 * An annotation mark on the opening statement, named by the word it sits on.
 * `nth` picks a later occurrence of a word that appears more than once.
 */
export type StatementMark =
  | { kind: 'correction'; on: string; nth?: number }
  | { kind: 'link'; from: string; to: string; nth?: number }
  | {
      kind: 'contour';
      on: string;
      tone: StatementTone;
      /** The share of the word's width the contour spans, so a tone can sit under the stressed syllable. */
      span?: [number, number];
      nth?: number;
    };
