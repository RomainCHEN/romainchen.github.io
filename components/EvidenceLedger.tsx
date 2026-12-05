import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Evidence, L, Locale } from '@/content/types';

const FILL: Record<Evidence, number> = {
  shipped: 4,
  piloted: 3,
  instrumented: 3,
  collecting: 3,
  designed: 2,
  planned: 1,
};

/**
 * A four-tick meter rather than a red, amber and green chip. Traffic lights
 * imply a value judgement, and "planned" is not a failure; a fill level reads
 * as what it is, how far along the evidence goes. The ticks are ink, not a
 * mark colour: the red pen is reserved for annotation.
 */
function EvidenceMark({ state, label }: { state: Evidence; label: string }) {
  const fill = FILL[state];
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap">
      <span aria-hidden="true" className="flex items-center gap-[3px]">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            data-tick={step <= fill ? 'filled' : 'empty'}
            className={`h-2 w-3 ${step <= fill ? 'bg-ink-soft' : 'bg-rule-strong'}`}
          />
        ))}
      </span>
      <span className="text-aux text-ink-soft">{label}</span>
    </span>
  );
}

/**
 * The ledger in brief, under the case study's facts: each component's label
 * and its state, one line each, at reading size (I3). The full ledger, with
 * what each state means here, stays in its own section, which the heading
 * links to.
 */
export function EvidenceSummary({
  items,
  heading,
  href,
  locale,
}: {
  items: { label: L; state: Evidence }[];
  heading: string;
  href: string;
  locale: Locale;
}) {
  return (
    <section aria-labelledby="evidence-summary" className="case-evidence">
      <h2 id="evidence-summary" className="text-base text-ink-soft">
        <a href={href} className="link-draw">
          {heading}
        </a>
      </h2>
      <ul className="mt-3 border-t border-rule">
        {items.map((item) => (
          <li
            key={item.label.en}
            className="flex flex-col gap-1 border-b border-rule py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
          >
            <span className="text-base leading-snug text-ink text-pretty">{item.label[locale]}</span>
            <EvidenceMark state={item.state} label={UI.evidenceStates[item.state][locale]} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EvidenceLedger({
  items,
  locale,
}: {
  items: { label: L; state: Evidence; detail: L }[];
  locale: Locale;
}) {
  return (
    <ul className="mt-8 border-t border-rule">
      {items.map((item) => (
        <li key={item.label.en} className="border-b border-rule py-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <h3 className="font-display text-lg leading-snug text-ink">{item.label[locale]}</h3>
            <EvidenceMark state={item.state} label={UI.evidenceStates[item.state][locale]} />
          </div>
          <p className="prose-body measure mt-2 text-base text-pretty">{inline(item.detail[locale])}</p>
        </li>
      ))}
    </ul>
  );
}
