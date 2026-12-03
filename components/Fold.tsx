import type { ReactNode } from 'react';

/**
 * A section folded behind its own heading.
 *
 * Detail a reader opens on demand: references, source excerpts, data tables.
 * The summary is the section's heading and nothing else, no count and no hint,
 * because the heading already says what is inside and the chevron says it
 * opens. It is a real <h2> inside the <summary>, so the page outline is the
 * same whether the section is open or not.
 *
 * Native <details>: it opens without scripting, a find-in-page hit inside it
 * opens it, and the height transition is CSS (`interpolate-size`), which a
 * browser without support simply skips.
 */
export function Fold({
  id,
  heading,
  children,
}: {
  id: string | null;
  heading: string;
  children: ReactNode;
}) {
  return (
    <details className="fold group border-y border-rule">
      <summary className="fold-summary flex cursor-pointer list-none items-center justify-between gap-6 py-5">
        <h2 id={id ?? undefined} className="font-display text-xl leading-tight text-ink sm:text-2xl">
          {heading}
        </h2>
        <span aria-hidden="true" className="fold-chevron shrink-0 text-ink-soft">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M4 7l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </summary>
      <div className="pb-8">{children}</div>
    </details>
  );
}
