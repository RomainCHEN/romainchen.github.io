import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/**
 * The three tiers, one opening into the next.
 *
 * Tier 1 is the paragraph's own clause, tier 2 the clause after it, tier 3
 * the one that follows, split at the semicolons rather than rewritten. Each
 * tier opens in place to its clause, a title that shows the move, and the
 * next tier's bar: strategy opens onto the cognitive operation, which opens
 * onto the cultural schema. All three stand open, so the whole frame is
 * there to read; each bar folds its tier away. The examples are the study's
 * own cases.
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

  const tier = (i: number) => (
    <div className="tcb-tier" data-tier={i + 1}>
      <details className="cb-card" open>
        <summary className="tcb-tier-bar">
          <span className="tcb-tier-n cb-pill" data-quiet="true">
            {locale === 'zh' ? `${STRINGS.tier.zh} ${i + 1} ${STRINGS.tierSuffix.zh}` : `${STRINGS.tier.en} ${i + 1}`}
          </span>
          <span className="tcb-tier-name">{TIERS[i].name[locale]}</span>
        </summary>
        <div className="tcb-tier-body">
          <p className="cb-prose">{inline(tierText[i])}</p>
          <p className="tcb-tier-example cb-small">
            <span lang={han(TIERS[i].example.source) ? 'zh-Hans' : 'en'}>{TIERS[i].example.source}</span>
            <span aria-hidden="true">→</span>
            <b lang={han(TIERS[i].example.human) ? 'zh-Hans' : 'en'}>{TIERS[i].example.human}</b>
          </p>
          {i < TIERS.length - 1 ? <div className="tcb-tier-child">{tier(i + 1)}</div> : null}
        </div>
      </details>
    </div>
  );

  return (
    <div className="tcb-tiers">
      <p className="cb-prose tcb-tiers-lead">{inline(opening)}</p>
      <div className="tcb-tier-list">{tier(0)}</div>
      <p className="cb-prose tcb-tiers-foot">{inline(body[1])}</p>
    </div>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}
