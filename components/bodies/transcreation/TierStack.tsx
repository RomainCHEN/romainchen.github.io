import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/**
 * The three tiers, one opening into the next.
 *
 * Tier 1 is the paragraph's own clause, tier 2 the clause after it, tier 3
 * the one that follows, split at the semicolons rather than rewritten. Each
 * tier opens in place to its clause and a title that shows the move: the
 * same three cases the study's schemas section uses.
 */
const TIERS = [
  { name: STRINGS.strategy, example: { source: 'The Lion King', human: '狮子王' } },
  { name: STRINGS.cognition, example: { source: 'Ghost', human: '人鬼情未了' } },
  { name: STRINGS.schema, example: { source: '江湖儿女', human: 'Ash Is Purest White' } },
] as const;

export function TierStack({ body, locale }: { body: string[]; locale: Locale }) {
  const clauses = body[0]
    .split(/[;；]/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (clauses.length !== 3) {
    throw new Error(`transcreation body: the tiers paragraph split into ${clauses.length} clauses, not three`);
  }
  // The paragraph opens with the model in one sentence; the first tier is
  // the clause that follows it.
  const [opening, ...first] = clauses[0].split(/(?<=[。.])\s*/);
  const tierText = [first.join(' '), ...clauses.slice(1)];
  return (
    <div className="tcb-tiers">
      <p className="tcb-copy tcb-tiers-lead">{inline(opening)}</p>
      <ol className="tcb-tier-list">
        {TIERS.map((tier, i) => (
          <li key={tier.name.en} className="tcb-tier" data-tier={i + 1}>
            <details open={i === 0}>
              <summary className="tcb-tier-bar">
                <span className="tcb-tier-n">
                  {locale === 'zh' ? `${STRINGS.tier.zh} ${i + 1} ${STRINGS.tierSuffix.zh}` : `${STRINGS.tier.en} ${i + 1}`}
                </span>
                <span className="tcb-tier-name">{tier.name[locale]}</span>
              </summary>
              <div className="tcb-tier-body">
                <p className="tcb-copy">{inline(tierText[i])}</p>
                <p className="tcb-tier-example">
                  <span lang={/[一-鿿]/.test(tier.example.source) ? 'zh-Hans' : 'en'}>{tier.example.source}</span>
                  <span aria-hidden="true">→</span>
                  <b lang={/[一-鿿]/.test(tier.example.human) ? 'zh-Hans' : 'en'}>{tier.example.human}</b>
                </p>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <p className="tcb-copy tcb-tiers-foot">{inline(body[1])}</p>
    </div>
  );
}
