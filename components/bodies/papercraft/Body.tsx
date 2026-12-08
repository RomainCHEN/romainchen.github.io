import Image from 'next/image';
import { Badges } from './Badges';
import { Board } from './Board';
import { Caption, Heading, Paragraphs, Table, zhBreaks } from './blocks';
import { ItemCard } from './ItemCard';
import { Loop } from './Loop';
import { anchorOf, of, partsOf, prose, SECTION_ORDER } from './parts';
import { Pilot } from './Pilot';
import { STR } from './strings';
import { Wall } from './Wall';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Locale, Project } from '@/content/types';
export { SECTION_ORDER };

import './body.css';
import './item.css';
import './loop.css';
import './board.css';
import './badges.css';
import './gallery.css';

/** The case-study body for PaperCraft: one exercise, all the way to a rule. */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const sections = project.sections;
  const id = (en: string) => anchorOf(project, en);

  const metrics = of(sections, 'metrics');
  const loops = of(sections, 'loops');
  const walk = of(sections, 'walkthrough');
  const checks = of(sections, 'table', 0);
  const rules = of(sections, 'table', 1);
  const limits = of(sections, 'table', 2);
  const evidence = of(sections, 'evidence');
  const refs = of(sections, 'refs');
  const shots = sections.filter((s) => s.kind === 'figure') as Extract<
    (typeof sections)[number],
    { kind: 'figure' }
  >[];
  const review = shots[0];
  const spread = shots[1];
  if (!review || !spread) throw new Error('papercraft body: the two figures are missing');

  const bugs = prose(sections, 'Structural checks miss answer bugs, so two guards were added');
  const code = prose(sections, 'Code settles fixed specs so the teacher settles teaching');
  const prompt = prose(sections, 'Prompt rules lift countable compliance, not per-gap judgement');
  const setLevel = prose(sections, 'Set-level constraints fail in prompts and belong in code checks');
  const teachers = prose(sections, 'Two teachers asked for editing control, not accept or refuse');

  const lede = sections.find((s) => s.kind === 'lede');
  const hero = project.hero;
  if (!hero) throw new Error('papercraft body: the system diagram is missing');
  const [, wordClass, , length] = metrics.items;
  const pass = metrics.items[0];

  return (
    <div className="pcb">
      {/* The sentence the page head did not print, before the walk-through. */}
      {lede && lede.kind === 'lede' && lede.body[locale].length > 1 ? (
        <section className="cb-band" data-band="lede">
          <div className="canvas">
            <div className="field">
              <p className="pcb-lede cb-lead col-body">{zhBreaks(inline(lede.body[locale][1]))}</p>
            </div>
          </div>
        </section>
      ) : null}

      {/* 1. The problem: one item the reader can get wrong. */}
      <section id={id(bugs.heading!.en)} className="cb-band" data-band="problem" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={bugs.heading![locale]} />
            </div>
            <div className="pcb-problem">
              <div className="pcb-problem-card">
                <ItemCard locale={locale} />
              </div>
              <div className="pcb-problem-copy">
                <Paragraphs body={bugs.body[locale]} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The six steps, with the code checks that hold the draft to spec. */}
      <section id={id(walk.heading.en)} className="cb-band" data-band="steps">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={walk.heading[locale]} />
              <p className="pcb-intro cb-lead">{zhBreaks(inline(walk.intro[locale][0]))}</p>
            </div>
            <div>
              <Loop steps={walk.steps} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section id={id(code.heading!.en)} className="cb-band" data-band="code" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={code.heading![locale]} />
              <Paragraphs body={code.body[locale]} />
            </div>
            <div className="pcb-checktable">
              <Heading level={3} locale={locale} id={id(checks.heading!.en)} text={checks.heading![locale]} />
              <Table head={checks.head} rows={checks.rows} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section id={id(loops.heading.en)} className="cb-band" data-band="loops">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={loops.heading[locale]} />
              <p className="pcb-intro cb-lead">{zhBreaks(inline(loops.intro[locale][0]))}</p>
            </div>
            <figure className="pcb-plate">
              <div className="cb-card pcb-frame-plain">
                <Image
                  src={hero.src}
                  alt={hero.alt[locale]}
                  width={hero.w ?? 2400}
                  height={hero.h ?? 1152}
                  sizes="(min-width: 1600px) 1180px, 100vw"
                />
              </div>
              <ol className="pcb-stages">
                {partsOf(
                  hero.alt[locale],
                  STR.stages.map((stage) => stage[locale]),
                  locale,
                ).map((part) => (
                  <li key={part.name}>
                    <h3 className="pcb-stages-h">{part.name}</h3>
                    <p>{zhBreaks(part.body)}</p>
                  </li>
                ))}
              </ol>
              <figcaption>
                <Caption>{inline(loops.caption[locale])}</Caption>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Results, as the product's own board. */}
      <section id={id(metrics.heading!.en)} className="cb-band" data-band="board" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={metrics.heading![locale]} />
            </div>
            <div>
              <Board
                locale={locale}
                label={wordClass.label[locale]}
                note={wordClass.note?.[locale] ?? ''}
                length={length.value}
                lengthNote={length.note?.[locale] ?? ''}
                pass={pass.label[locale]}
              />
            </div>
          </div>
        </div>
      </section>

      <section id={id(prompt.heading!.en)} className="cb-band" data-band="rules">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={prompt.heading![locale]} />
              <Paragraphs body={prompt.body[locale]} />
            </div>
            <div className="pcb-ruleblock">
              <Heading level={3} locale={locale} id={id(rules.heading!.en)} text={rules.heading![locale]} />
              <Table head={rules.head} rows={rules.rows} caption={rules.caption} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section id={id(setLevel.heading!.en)} className="cb-band" data-band="setlevel" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={setLevel.heading![locale]} />
              <p className="pcb-lede cb-lead">{zhBreaks(inline(setLevel.body[locale][0]))}</p>
              <Paragraphs body={setLevel.body[locale].slice(1)} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. The pilot, three rounds on one line. */}
      <section id={id(teachers.heading!.en)} className="cb-band" data-band="pilot">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={teachers.heading![locale]} />
              <Paragraphs body={teachers.body[locale]} />
            </div>
            <div>
              <Pilot locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. What is behind each claim. */}
      <section id={id(evidence.heading.en)} className="cb-band" data-band="evidence" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={evidence.heading[locale]} />
              <p className="pcb-intro cb-lead">{zhBreaks(inline(evidence.intro[locale][0]))}</p>
            </div>
            <div>
              <Badges
                label={evidence.heading[locale]}
                items={evidence.items.map((item) => ({
                  label: item.label[locale],
                  state: item.state,
                  detail: item.detail[locale],
                  stateWord: UI.evidenceStates[item.state][locale],
                }))}
              />
            </div>
            <div className="pcb-limits">
              <Heading level={3} locale={locale} id={id(limits.heading!.en)} text={limits.heading![locale]} />
              <dl>
                {limits.rows.map((row) => (
                  <div key={row[0].en}>
                    <dt>{zhBreaks(inline(row[0][locale]))}</dt>
                    <dd>{zhBreaks(inline(row[1][locale]))}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The builds themselves, then the references. */}
      <section className="cb-band" data-band="wall">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={STR.wall[locale]} />
              <p className="pcb-intro cb-lead pcb-wall-hint">{STR.wallHint[locale]}</p>
            </div>
            <div>
              <Wall
                locale={locale}
                shots={[
                  {
                    src: '/work/papercraft/workspace-generate.webp',
                    w: 2880,
                    h: 1800,
                    alt: STR.generateAlt,
                    caption: STR.generateCaption,
                  },
                  {
                    src: review.src,
                    w: review.w ?? 2880,
                    h: review.h ?? 1800,
                    alt: review.alt,
                    caption: review.caption ?? { en: '', zh: '' },
                  },
                  {
                    src: spread.src,
                    w: spread.w ?? 1600,
                    h: spread.h ?? 878,
                    alt: spread.alt,
                    caption: spread.caption ?? { en: '', zh: '' },
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section id={id(refs.heading.en)} className="cb-band" data-band="refs" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="pcb-label">
              <Heading level={2} locale={locale} text={refs.heading[locale]} />
              {refs.note ? <Paragraphs body={[refs.note[locale]]} /> : null}
            </div>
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
        </div>
      </section>
    </div>
  );
}
