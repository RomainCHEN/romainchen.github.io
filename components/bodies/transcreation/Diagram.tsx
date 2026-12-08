import { STRINGS } from './strings';
import type { Locale } from '@/content/types';

/**
 * The measurement problem, as one picture: hold the human title against the
 * two-character literal reference and they share one character, so the score
 * comes out low. The case is the study's own, *Ghost* to 人鬼情未了, from its
 * schemas section. Characters are counted, not scored: there is no metric
 * value on the page, only the overlap itself.
 */
const SOURCE = 'Ghost';
const LITERAL = '鬼';
const HUMAN = '人鬼情未了';

export function Diagram({ locale }: { locale: Locale }) {
  const shared = [...HUMAN].filter((ch) => LITERAL.includes(ch)).length;
  return (
    <figure className="tcb-diagram cb-card">
      <figcaption className="tcb-diagram-k cb-kicker">{STRINGS.metricKicker[locale]}</figcaption>
      <div className="tcb-diagram-rows">
        <div className="tcb-diagram-row" data-tone="ref">
          <p className="tcb-diagram-k cb-small">{STRINGS.reference[locale]}</p>
          <p className="tcb-diagram-out cb-num" lang="zh-Hans">
            <b>{LITERAL}</b>
          </p>
          <p className="tcb-diagram-sub cb-small" lang="en">
            {SOURCE} → <span lang="zh-Hans">{LITERAL}</span>
          </p>
        </div>
        <div className="tcb-diagram-row" data-tone="cand">
          <p className="tcb-diagram-k cb-small">{STRINGS.humanRendering[locale]}</p>
          <p className="tcb-diagram-out cb-num" lang="zh-Hans">
            {[...HUMAN].map((ch, i) => (
              <span key={i} data-shared={LITERAL.includes(ch) ? 'true' : 'false'}>
                {ch}
              </span>
            ))}
          </p>
          <p className="tcb-diagram-sub cb-small">
            {shared} / {[...HUMAN].length} {STRINGS.charsShared[locale]}
          </p>
        </div>
      </div>
      <p className="tcb-diagram-cap cb-small">
        <span>{SOURCE}</span>
        <span aria-hidden="true">→</span>
        <span lang="zh-Hans">{HUMAN}</span>
      </p>
    </figure>
  );
}
