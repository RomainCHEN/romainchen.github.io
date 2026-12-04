import Image from 'next/image';
import { Badges } from './Badges';
import { Board } from './Board';
import { ItemCard } from './ItemCard';
import { Loop } from './Loop';
import { Pilot } from './Pilot';
import { Wall } from './Wall';
import { PromoFilm } from '@/components/PromoFilm';
import { sectionId } from '@/components/SectionRenderer';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import './body.css';

type Any = Section;

function of<K extends Any['kind']>(sections: Any[], kind: K, n = 0): Extract<Any, { kind: K }> {
  const found = sections.filter((s): s is Extract<Any, { kind: K }> => s.kind === kind);
  const section = found[n];
  if (!section) throw new Error(`papercraft body: no ${kind} section at ${n}`);
  return section;
}

function prose(sections: Any[], en: string): Extract<Any, { kind: 'prose' }> {
  const section = sections.find((s) => s.kind === 'prose' && s.heading?.en === en);
  if (!section || section.kind !== 'prose') throw new Error(`papercraft body: missing prose "${en}"`);
  return section;
}

/** The case-study body for PaperCraft: the product, walked through once. */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const sections = project.sections;
  const id = (en: string) => {
    const i = sections.findIndex((s) => 'heading' in s && s.heading?.en === en);
    return sectionId(sections[i], i) ?? '';
  };

  const metrics = of(sections, 'metrics');
  const loops = of(sections, 'loops');
  const walk = of(sections, 'walkthrough');
  const checks = of(sections, 'table', 0);
  const rules = of(sections, 'table', 1);
  const limits = of(sections, 'table', 2);
  const evidence = of(sections, 'evidence');
  const refs = of(sections, 'refs');
  const review = of(sections, 'figure', 0);
  const spread = of(sections, 'figure', 1);

  const code = prose(sections, 'Code settles fixed specs so the teacher settles teaching');
  const bugs = prose(sections, 'Structural checks miss answer bugs, so two guards were added');
  const prompt = prose(sections, 'Prompt rules lift countable compliance, not per-gap judgement');
  const setLevel = prose(sections, 'Set-level constraints fail in prompts and belong in code checks');
  const teachers = prose(sections, 'Two teachers asked for editing control, not accept or refuse');

  const [wordClass, , , length] = metrics.items;

  return (
    <div className="pcb">
      <section id={id(bugs.heading!.en)} className="pcb-band canvas">
        <div className="pcb-problem">
          <ItemCard locale={locale} verdict={bugs.body[locale][0]} />
          <div className="pcb-copy">
            <h2>{bugs.heading![locale]}</h2>
            {bugs.body[locale].slice(1).map((p, i) => (
              <p key={i}>{inline(p)}</p>
            ))}
          </div>
        </div>
      </section>

      <section id={id(code.heading!.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <p className="pcb-kicker">{checks.heading![locale]}</p>
          <div className="pcb-copy">
            <h2>{code.heading![locale]}</h2>
            {code.body[locale].map((p, i) => (
              <p key={i}>{inline(p)}</p>
            ))}
          </div>
        </div>
        <div className="pcb-checks">
          {checks.rows.map((row) => (
            <div key={row[0].en} className="pcb-check">
              <h3>{row[0][locale]}</h3>
              <p>{inline(row[1][locale])}</p>
              <p className="pcb-check-left">{inline(row[2][locale])}</p>
            </div>
          ))}
        </div>
      </section>

      <section id={id(walk.heading.en)} className="pcb-band pcb-band-loop">
        <div className="canvas">
          <div className="pcb-copy">
            <h2>{walk.heading[locale]}</h2>
            <p>{inline(walk.intro[locale][0])}</p>
          </div>
        </div>
        <Loop steps={walk.steps} locale={locale} label={loops.alt[locale]} />
      </section>

      <section id={id(loops.heading.en)} className="pcb-band canvas">
        <div className="pcb-copy">
          <h2>{loops.heading[locale]}</h2>
          <p>{inline(loops.intro[locale][0])}</p>
        </div>
        <div className="pcb-bands">
          <ol>
            <li className="pcb-band-label">{loops.bandLabels.online[locale]}</li>
            {loops.online.map((node) => (
              <li key={node.title.en} data-tone={node.tone ?? 'plain'}>
                <b>{node.title[locale]}</b>
                {node.detail ? <span>{node.detail[locale]}</span> : null}
              </li>
            ))}
          </ol>
          <ol>
            <li className="pcb-band-label">{loops.bandLabels.offline[locale]}</li>
            {loops.offline.map((node) => (
              <li key={node.title.en} data-tone={node.tone ?? 'plain'}>
                <b>{node.title[locale]}</b>
                {node.detail ? <span>{node.detail[locale]}</span> : null}
              </li>
            ))}
          </ol>
        </div>
        <p className="pcb-caption">{inline(loops.caption[locale])}</p>
      </section>

      <section id={id(metrics.heading!.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <p className="pcb-kicker">{metrics.heading![locale]}</p>
          <div className="pcb-copy">
            <h2>{metrics.items[0].label[locale]}</h2>
          </div>
        </div>
        <Board
          locale={locale}
          label={wordClass.label[locale]}
          note={wordClass.note?.[locale] ?? ''}
          length={length.label[locale]}
          pass={metrics.items[0].label[locale]}
        />
      </section>

      <section className="pcb-band pcb-bleed">
        <figure>
          <Image src={review.src} alt={review.alt[locale]} width={review.w ?? 2880} height={review.h ?? 1800} sizes="100vw" />
          <figcaption>{review.caption[locale]}</figcaption>
        </figure>
      </section>

      <section id={id(prompt.heading!.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <p className="pcb-kicker">{rules.heading![locale]}</p>
          <div className="pcb-copy">
            <h2>{prompt.heading![locale]}</h2>
            {prompt.body[locale].map((p, i) => (
              <p key={i}>{inline(p)}</p>
            ))}
          </div>
        </div>
        <RuleTable section={rules} locale={locale} />
      </section>

      <section id={id(teachers.heading!.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <p className="pcb-kicker">{setLevel.heading![locale]}</p>
          <div className="pcb-copy">
            <h2>{teachers.heading![locale]}</h2>
          {teachers.body[locale].map((p, i) => (
            <p key={i}>{inline(p)}</p>
          ))}
            {setLevel.body[locale].map((p, i) => (
              <p key={i}>{inline(p)}</p>
            ))}
          </div>
        </div>
        <Pilot locale={locale} rounds={teachers.body[locale]} />
      </section>

      <section id={id(evidence.heading.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <p className="pcb-kicker">{evidence.heading[locale]}</p>
          <div className="pcb-copy">
            <h2>{inline(evidence.intro[locale][0])}</h2>
          </div>
        </div>
        <Badges
          states={evidence.heading[locale]}
          items={evidence.items.map((item) => ({
            label: item.label[locale],
            state: item.state,
            detail: item.detail[locale],
            stateWord: UI.evidenceStates[item.state][locale],
          }))}
        />
      </section>

      <section id={id(limits.heading!.en)} className="pcb-band canvas">
        <div className="pcb-spread">
          <div className="pcb-copy">
            <h2>{limits.heading![locale]}</h2>
          </div>
        </div>
        <div className="pcb-limits">
          {limits.rows.map((row) => (
            <div key={row[0].en} className="pcb-limit">
              <h3>{row[0][locale]}</h3>
              <p>{inline(row[1][locale])}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pcb-band pcb-bleed">
        <figure>
          <Image src={spread.src} alt={spread.alt[locale]} width={spread.w ?? 1600} height={spread.h ?? 878} sizes="100vw" />
          <figcaption>{spread.caption[locale]}</figcaption>
        </figure>
      </section>

      <section className="pcb-band pcb-band-wall">
        <Wall
          locale={locale}
          shots={[
            { src: review.src, w: review.w ?? 2880, h: review.h ?? 1800, alt: review.alt[locale], caption: review.caption[locale] },
            { src: spread.src, w: spread.w ?? 1600, h: spread.h ?? 878, alt: spread.alt[locale], caption: spread.caption[locale] },
            { src: '/work/papercraft/workspace-generate.webp', w: 2880, h: 1800, alt: review.alt[locale], caption: review.caption[locale] },
            { src: '/work/papercraft/system-loop.webp', w: 2400, h: 1152, alt: loops.alt[locale], caption: loops.caption[locale] },
          ]}
          film={
            project.film ? (
              <PromoFilm
                src={project.film.src}
                poster={project.film.poster}
                title={project.film.title[locale]}
                tracks={project.film.tracks}
                locale={locale}
              />
            ) : null
          }
        />
      </section>

      <section id={id(refs.heading.en)} className="pcb-band canvas">
        <div className="pcb-copy">
          <h2>{refs.heading[locale]}</h2>
          {refs.note ? <p className="pcb-caption">{inline(refs.note[locale])}</p> : null}
          <ol className="pcb-refs">
            {refs.items.map((item) => (
              <li key={item.text}>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.text}
                  </a>
                ) : (
                  item.text
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

function RuleTable({ section, locale }: { section: Extract<Section, { kind: 'table' }>; locale: Locale }) {
  return (
    <div className="pcb-rules" role="region" aria-label={section.heading?.[locale] ?? ''}>
      <table>
        <thead>
          <tr>
            {section.head.map((cell) => (
              <th key={cell.en} scope="col">
                {cell[locale]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row) => (
            <tr key={row[1].en}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {cell[locale]}
                  </th>
                ) : (
                  <td key={j}>{inline(cell[locale])}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {section.caption ? <p className="pcb-caption">{inline(section.caption[locale])}</p> : null}
    </div>
  );
}
