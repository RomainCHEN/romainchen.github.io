import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

interface Market {
  /** The English-to-Chinese sheet's page and 序号. */
  page: number;
  n: number;
  year: string;
  source: string;
  mainland: string;
  hongKong: string;
  taiwan: string;
  gemini: string;
  deepseek: string;
}

/**
 * One English title, three Chinese markets, two models.
 *
 * Read off the study's English-to-Chinese corpus sheet (Dataset2_E-C.pdf, 50
 * films; columns 序号, 上映年份, 类型, 英文原名, 大陆译名, 香港译名, 台湾译名,
 * Gemini 2.5 Pro, DeepSeek, 选取理由). `page` is the PDF page, `n` the row's
 * 序号. Hong Kong and Taiwan titles keep the sheet's traditional characters.
 *
 * The first four are the films whose three market titles differ most; The
 * Lion King, the same in all three, is the control.
 */
const MARKETS: Market[] = [
  {
    page: 1, n: 9, year: '1999', source: 'The Matrix',
    mainland: '黑客帝国', hongKong: '22世紀殺人網絡', taiwan: '駭客任務',
    gemini: '矩阵', deepseek: '黑客帝国',
  },
  {
    page: 2, n: 19, year: '2010', source: 'Inception',
    mainland: '盗梦空间', hongKong: '潛行兇間', taiwan: '全面啟動',
    gemini: '始源', deepseek: '盗梦空间',
  },
  {
    page: 4, n: 38, year: '2017', source: 'La La Land',
    mainland: '爱乐之城', hongKong: '星聲夢裡人', taiwan: '樂來越愛你',
    gemini: '幻乐之城', deepseek: '梦幻乐章',
  },
  {
    page: 1, n: 6, year: '1996', source: 'Mission: Impossible',
    mainland: '碟中谍', hongKong: '職業特工隊', taiwan: '不可能的任務',
    gemini: '不可能的任务', deepseek: '不可能的任务',
  },
  {
    page: 1, n: 4, year: '1995', source: 'The Lion King',
    mainland: '狮子王', hongKong: '獅子王', taiwan: '獅子王',
    gemini: '狮王', deepseek: '狮子王',
  },
];

/**
 * Five films, three markets and two models, side by side.
 *
 * The four films whose three market titles diverge most, and The Lion King,
 * where all three agree, as the control. Titles are the study's E–C sheet's,
 * traditional characters kept; the source row is given in the caption.
 */
export function Markets({ locale }: { locale: Locale }) {
  return (
    <div className="tcb-markets-wrap">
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
            <tr key={m.source}>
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
      <p className="tcb-markets-cap">{STRINGS.marketsCaption[locale]}</p>
    </div>
  );
}
