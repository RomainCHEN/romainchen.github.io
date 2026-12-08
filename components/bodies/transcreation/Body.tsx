import { Diagram } from './Diagram';
import { Ticks } from './Ticks';
import { Ladder } from './Ladder';
import { Manual } from './Manual';
import { Poster } from './Poster';
import { TierStack } from './TierStack';
import { Markets } from './Markets';
import { sectionId } from '@/components/SectionRenderer';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { titleHan } from './fonts';
import { findSection, proseWith } from './sections';
import { STRINGS } from './strings';
import './body.css';

/**
 * The transcreation case body: one title's three fates.
 *
 * Every sentence is the project's own, from content/projects/transcreation.ts,
 * set in the form its section asks for; the labels around them are in
 * strings.ts. Sections keep the ids the page's contents list points at.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const sections = project.sections;
  const id = (s: Section) => sectionId(s, sections.indexOf(s)) ?? undefined;

  const lede = sections.find((s) => s.kind === 'lede');
  const overlap = proseWith(sections, 'Overlap metrics penalise the divergence that makes a title work');
  const tiers = proseWith(sections, 'Strategy only works as a means to handle a cultural schema');
  const schemas = findSection(sections, 'schemas');
  const manual = findSection(sections, 'table');
  const poster = findSection(sections, 'figure');
  const blackbox = proseWith(sections, 'Transcreation opens up the black box of free translation');
  const evidence = findSection(sections, 'evidence');
  const thesis = proseWith(sections, 'This descriptive framework led directly to my 2026 thesis harness');
  const refs = findSection(sections, 'refs');

  return (
    <div className={`tcb ${titleHan.variable}`}>
      {lede && lede.kind === 'lede' ? (
        <section id={id(lede)} className="tcb-band cb-band">
          <div className="canvas">
            <div className="field">
              <div className="col-wide">
                <p className="tcb-lede cb-lead">{inline(lede.body[locale][1])}</p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 1. The measurement problem: the metric's view beside the human's. */}
      <section id={id(overlap)} className="tcb-band cb-band" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <h2 className="tcb-h cb-h2">{overlap.heading![locale]}</h2>
              <div className="tcb-split">
                <Diagram locale={locale} />
                <div className="cb-prose">
                  {overlap.body[locale].map((paragraph, i) => (
                    <p key={i}>{inline(paragraph)}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three tiers: opening one shows the next. */}
      <section id={id(tiers)} className="tcb-band cb-band">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <h2 className="tcb-h cb-h2">{tiers.heading![locale]}</h2>
              <TierStack body={tiers.body[locale]} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four operations: the ladder rises step by step as scroll passes. */}
      <section id={id(schemas)} className="tcb-band cb-band" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <h2 className="tcb-h cb-h2">{schemas.heading[locale]}</h2>
              <Ladder cases={schemas.cases} intro={schemas.intro[locale]} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. The coding manual, as a deck you can turn over. */}
      <section id={id(manual)} className="tcb-band cb-band">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <h2 className="tcb-h cb-h2">{manual.heading![locale]}</h2>
              <Manual section={manual} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. The course poster, at the size of the thing. */}
      <section id={id(poster)} className="tcb-band cb-band" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <Poster section={poster} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. One title, three markets, and what the models do with it. */}
      <section id={id(blackbox)} className="tcb-band cb-band">
        <div className="canvas">
          <div className="field">
            <div className="col-wide">
              <h2 className="tcb-h cb-h2">{blackbox.heading![locale]}</h2>
              <p className="tcb-markets-k cb-kicker">{STRINGS.marketsTitle[locale]}</p>
              <Markets locale={locale} />
              <div className="cb-prose tcb-note">
                {blackbox.body[locale].map((paragraph, i) => (
                  <p key={i}>{inline(paragraph)}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. The ledger, as the study itself states it. */}
      <section id={id(evidence)} className="tcb-band cb-band" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="col-body">
              <h2 className="tcb-h cb-h2">{evidence.heading[locale]}</h2>
              {evidence.intro ? (
                <div className="cb-prose tcb-lead">
                  {evidence.intro[locale].map((paragraph, i) => (
                    <p key={i}>{inline(paragraph)}</p>
                  ))}
                </div>
              ) : null}
              <ol className="tcb-ledger">
                {evidence.items.map((item) => (
                  <li key={item.label.en} className="cb-card">
                    <div className="tcb-ledger-head">
                      <p className="tcb-ledger-label">{item.label[locale]}</p>
                      <p className="tcb-ledger-state cb-pill">{UI.evidenceStates[item.state][locale]}</p>
                    </div>
                    <Ticks state={item.state} />
                    <p className="tcb-ledger-detail cb-prose">{inline(item.detail[locale])}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 8. The thesis this frame grew into. */}
      <section id={id(thesis)} className="tcb-band cb-band">
        <div className="canvas">
          <div className="field">
            <div className="col-body">
              <h2 className="tcb-h cb-h2">{thesis.heading![locale]}</h2>
              <div className="cb-prose">
                {thesis.body[locale].map((paragraph, i) => (
                  <p key={i}>{inline(paragraph)}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. References. */}
      <section id={id(refs)} className="tcb-band cb-band" data-tone="tint">
        <div className="canvas">
          <div className="field">
            <div className="col-body">
              <h2 className="tcb-h cb-h2">{refs.heading[locale]}</h2>
              <ol className="tcb-refs cb-small">
                {refs.items.map((item, i) => (
                  <li key={i}>
                    <span className="tcb-refs-n">{i + 1}</span>
                    <span>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</span>
                  </li>
                ))}
              </ol>
              {refs.note ? <p className="tcb-refs-note cb-small">{inline(refs.note[locale])}</p> : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
