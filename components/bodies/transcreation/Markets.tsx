import type { Locale } from '@/content/types';
import { MARKETS } from '@/components/worlds/transcreation/data';
import { STRINGS } from './strings';

/**
 * One title, three markets, two models, side by side.
 *
 * The rows are the stage's corpus data (`data.ts`), read off the study's
 * English-to-Chinese sheet; the source row is given in the caption. Four
 * films whose market titles diverge, and The Lion King as the control.
 */
export function Markets({ locale }: { locale: Locale }) {
  return (
    <div className="tcb-markets-wrap">
      <div className="tcb-markets-card cb-card">
        <table className="tcb-markets">
          <caption className="sr-only">{STRINGS.marketsTitle[locale]}</caption>
          <thead>
            <tr>
              <th scope="col">{STRINGS.source[locale]}</th>
              <th scope="col">{STRINGS.mainland[locale]}</th>
              <th scope="col">{STRINGS.hongKong[locale]}</th>
              <th scope="col">{STRINGS.taiwan[locale]}</th>
              <th scope="col">Gemini 2.5 Pro</th>
              <th scope="col">DeepSeek</th>
            </tr>
          </thead>
          <tbody>
            {MARKETS.map((m) => (
              <tr key={m.source} className="cb-card">
                <th scope="row" lang="en">
                  <span className="tcb-markets-source">{m.source}</span>
                  <span className="tcb-markets-year">{m.year}</span>
                </th>
                <td lang="zh-Hans" data-k={STRINGS.mainland[locale]}>
                  {m.mainland}
                </td>
                <td lang="zh-Hant" data-k={STRINGS.hongKong[locale]}>
                  {m.hongKong}
                </td>
                <td lang="zh-Hant" data-k={STRINGS.taiwan[locale]}>
                  {m.taiwan}
                </td>
                <td lang="zh-Hans" data-k="Gemini 2.5 Pro">
                  {m.gemini}
                </td>
                <td lang="zh-Hans" data-k="DeepSeek">
                  {m.deepseek}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="tcb-markets-cap cb-small">{STRINGS.marketsCaption[locale]}</p>
    </div>
  );
}
