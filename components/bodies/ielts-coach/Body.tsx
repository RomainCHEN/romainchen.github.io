import { Fold } from '@/components/Fold';
import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import type { Locale, Project, Section } from '@/content/types';
import { OWN, TELLS } from './data';
import { Bank } from './Bank';
import { Choices } from './Choices';
import { Journey } from './Journey';
import { Site } from './Site';
import { ARCH, S } from './strings';
import './body.css';
import './sections.css';
import './parts.css';

type ProseSection = Extract<Section, { kind: 'prose' }>;
type RefsSection = Extract<Section, { kind: 'refs' }>;

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="ie-prose">
      {paragraphs.map((p) => (
        <p key={p}>{inline(p)}</p>
      ))}
    </div>
  );
}

/** The learner's paragraph, with the details the form supplied marked. */
function OwnParagraph() {
  const { paragraph, from } = OWN;
  const cut = from.reduce<[string, boolean][]>((runs, phrase) => {
    const next: [string, boolean][] = [];
    for (const [text, hit] of runs) {
      if (hit) {
        next.push([text, true]);
        continue;
      }
      const at = text.indexOf(phrase);
      if (at === -1) next.push([text, false]);
      else next.push([text.slice(0, at), false], [phrase, true], [text.slice(at + phrase.length), false]);
    }
    return next;
  }, [[paragraph, false]]);
  return (
    <p className="ie-own-p">
      {cut
        .filter(([text]) => text !== '')
        .map(([text, hit], i) =>
          hit ? (
            <mark key={i} className="ie-mark">
              {text}
            </mark>
          ) : (
            <span key={i}>{text}</span>
          ),
        )}
    </p>
  );
}

/** One screen: a draft written with no interview beside the answer the interview produced. */
function Contrast({ lede, locale }: { lede: string; locale: Locale }) {
  return (
    <section className="ie-band canvas field">
      <div className="col-wide ie-in">
        <p className="ie-lede ie-rise">{inline(lede)}</p>
        <div className="ie-contrast">
          <article className="ie-panel ie-draft">
            <p className="ie-tag" data-tone="pink">
              {S.draftTag.en} · {S.draftTag.zh}
            </p>
            <ul>
              {TELLS.map((tell) => (
                <li key={tell.phrase}>
                  <s>{tell.phrase}</s>
                  <span>{tell.instead}</span>
                </li>
              ))}
            </ul>
            <p className="ie-note">
              {S.strikeNote[locale]}
              <code>answer-formats.md</code>
            </p>
          </article>

          <p className="ie-arrow" aria-hidden="true">
            <span className="ie-tag" data-tone="gold">
              {S.interview.en} · {S.interview.zh}
            </span>
            <svg viewBox="0 0 64 24" width="64" height="24" fill="none">
              <path d="M2 12h56M50 4l10 8-10 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>

          <article className="ie-panel ie-own">
            <p className="ie-tag" data-tone="gold">
              {S.ownTag.en} · {S.ownTag.zh}
            </p>
            <OwnParagraph />
            <p className="ie-note">{S.ownNote[locale]}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** A text spread: the heading in the margin, the section's own prose beside it. */
function TextSpread({ id, section, locale }: { id: string | null; section: ProseSection; locale: Locale }) {
  return (
    <section className="ie-band canvas field" id={id ?? undefined}>
      <div className="col-wide ie-in">
        <div className="ie-spread">
          <h2 className="ie-h">{section.heading?.[locale]}</h2>
          <Prose paragraphs={section.body[locale]} />
        </div>
      </div>
    </section>
  );
}

/** The project's own architecture diagram, set as three blocks in the page's own type. */
function Arch({ locale }: { locale: Locale }) {
  return (
    <section className="canvas field py-10">
      <figure className="col-wide ie-in ie-arch">
        {ARCH.map((block) => (
          <div className="ie-arch-block" key={block.n}>
            <div className="ie-arch-head">
              <h3 className="ie-arch-h">
                <span className="ie-tag" data-tone="gold">
                  {block.n}
                </span>
                {block.title[locale]}
              </h3>
              <p className="ie-arch-lede">{block.head[locale]}</p>
              <p className="ie-arch-line">{block.line[locale]}</p>
            </div>

            <div className="ie-arch-body">
              {block.card.pairs ? (
                <ul className="ie-arch-pairs">
                  {block.card.pairs.map((pair) => (
                    <li key={pair.lead.en}>
                      <span className="ie-tag" data-tone="quiet">
                        {pair.lead[locale]}
                      </span>
                      <span>{pair.text[locale]}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="ie-arch-card">
                  {block.card.kicker ? (
                    <p className="ie-tag" data-tone="quiet">
                      {block.card.kicker[locale]}
                    </p>
                  ) : null}
                  {block.card.quote ? <p className="ie-arch-quote">{block.card.quote[locale]}</p> : null}
                  {block.card.note ? <p className="ie-arch-note">{block.card.note[locale]}</p> : null}
                  {block.card.bullets ? (
                    <ul className="ie-arch-bullets">
                      {block.card.bullets.map((bullet) => (
                        <li key={bullet.en}>{bullet[locale]}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )}

              <ul className="ie-arch-notes">
                {block.notes.map((note) => (
                  <li key={note.en}>{note[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <figcaption className="ie-arch-cap">{S.archCaption[locale]}</figcaption>
      </figure>
    </section>
  );
}

function Refs({ section, id, locale }: { section: RefsSection; id: string | null; locale: Locale }) {
  return (
    <section className="ie-band canvas field">
      <div className="col-wide ie-in">
        <Fold id={id} heading={section.heading[locale]}>
          <ol className="ie-refs">
            {section.items.map((item) => (
              <li key={item.text}>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</li>
            ))}
          </ol>
        </Fold>
      </div>
    </section>
  );
}

/**
 * IELTS Coach's case body: one learner's season.
 *
 * Every prose sentence is the project's own section text; the recorded lines,
 * the answer and the bank are the project's data (lib/worlds/ielts*).
 * Sections keep their ids, so the capsule nav and the reading order agree.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;
  const id = (i: number) => sectionId(s[i], i);
  const lede = s[0].kind === 'lede' ? s[0] : null;
  const interview = s[1].kind === 'prose' ? s[1] : null;
  const choices = s[3].kind === 'prose' ? s[3] : null;
  const bank = s[5].kind === 'prose' ? s[5] : null;
  const table = s[6].kind === 'table' ? s[6] : null;
  const site = s[7].kind === 'prose' ? s[7] : null;
  const refs = s[8].kind === 'refs' ? s[8] : null;

  return (
    <div className="ie-body">
      {lede ? <Contrast lede={lede.body[locale][1]} locale={locale} /> : null}

      {interview ? (
        <>
          <TextSpread id={id(1)} section={interview} locale={locale} />
          <Arch locale={locale} />
          <Journey locale={locale} />
        </>
      ) : null}

      {choices ? (
        <section className="ie-band canvas field" id={id(3) ?? undefined}>
          <div className="col-wide ie-in">
            <h2 className="ie-h ie-rise">{choices.heading?.[locale]}</h2>
            <Choices paragraphs={choices.body[locale]} locale={locale} />
          </div>
        </section>
      ) : null}

      {bank ? (
        <section className="ie-band canvas field" id={id(5) ?? undefined}>
          <div className="col-wide ie-in">
            <div className="ie-bank-split">
              <div>
                <h2 className="ie-h">{bank.heading?.[locale]}</h2>
                <div className="ie-bank-copy">
                  <Prose paragraphs={bank.body[locale]} />
                </div>
              </div>
              <Bank locale={locale} table={table} tableId={id(6)} />
            </div>
          </div>
        </section>
      ) : null}

      {site ? (
        <section className="ie-band canvas field" id={id(7) ?? undefined}>
          <div className="col-wide ie-in">
            <div className="ie-spread">
              <h2 className="ie-h">{site.heading?.[locale]}</h2>
              <Prose paragraphs={site.body[locale]} />
            </div>
            <Site locale={locale} />
          </div>
        </section>
      ) : null}

      {refs ? <Refs section={refs} id={id(8)} locale={locale} /> : null}
    </div>
  );
}
