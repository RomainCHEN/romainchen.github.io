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

/**
 * A band: the system's ground for one top-level section, with the page's
 * canvas and field inside it, so the ground runs the width of the window and
 * the content starts at the canvas's left edge.
 */
function Band({ id, tone, children }: { id?: string; tone?: 'tint'; children: React.ReactNode }) {
  return (
    <section className="cb-band" id={id} data-tone={tone}>
      <div className="canvas field">
        <div className="col-wide ie-in">{children}</div>
      </div>
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="cb-prose">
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
    <p className="cb-prose">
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
    <Band>
      <p className="cb-lead ie-lede ie-rise">{inline(lede)}</p>
      <div className="ie-contrast">
        <article className="cb-card ie-panel ie-draft">
          <p className="cb-pill" data-quiet="true">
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
          <p className="cb-small ie-note">
            {S.strikeNote[locale]}
            <code>answer-formats.md</code>
          </p>
        </article>

        <p className="ie-arrow" aria-hidden="true">
          <span className="cb-pill">
            {S.interview.en} · {S.interview.zh}
          </span>
          <svg viewBox="0 0 64 24" width="64" height="24" fill="none">
            <path d="M2 12h56M50 4l10 8-10 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>

        <article className="cb-card ie-panel ie-own">
          <p className="cb-pill">
            {S.ownTag.en} · {S.ownTag.zh}
          </p>
          <OwnParagraph />
          <p className="cb-small ie-note">{S.ownNote[locale]}</p>
        </article>
      </div>
    </Band>
  );
}

/** A text spread: the section's heading and its own prose, on the body's left edge. */
function TextSpread({ id, section, locale }: { id: string | null; section: ProseSection; locale: Locale }) {
  return (
    <Band id={id ?? undefined} tone="tint">
      <div className="ie-spread">
        <h2 className="cb-h2">{section.heading?.[locale]}</h2>
        <Prose paragraphs={section.body[locale]} />
      </div>
    </Band>
  );
}

/** The project's own architecture diagram, set as three blocks in the page's own type. */
function Arch({ locale }: { locale: Locale }) {
  return (
    <Band>
      <figure className="ie-arch">
        {ARCH.map((block) => (
          <div className="cb-card ie-arch-block" key={block.n}>
            <div className="ie-arch-head">
              <h3 className="ie-arch-h">
                <span className="cb-small ie-arch-n">{block.n}</span>
                {block.title[locale]}
              </h3>
              <p className="cb-prose ie-arch-lede">{block.head[locale]}</p>
              <p className="cb-prose ie-arch-line">{block.line[locale]}</p>
            </div>

            <div className="ie-arch-body">
              {block.card.pairs ? (
                <ul className="ie-arch-pairs">
                  {block.card.pairs.map((pair) => (
                    <li key={pair.lead.en}>
                      <span className="cb-pill" data-quiet="true">
                        {pair.lead[locale]}
                      </span>
                      <span className="cb-prose">{pair.text[locale]}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="ie-arch-card">
                  {block.card.kicker ? (
                    <p className="cb-pill" data-quiet="true">
                      {block.card.kicker[locale]}
                    </p>
                  ) : null}
                  {block.card.quote ? <p className="cb-lead ie-arch-quote">{block.card.quote[locale]}</p> : null}
                  {block.card.note ? <p className="cb-prose ie-arch-note">{block.card.note[locale]}</p> : null}
                  {block.card.bullets ? (
                    <ul className="cb-prose ie-arch-bullets">
                      {block.card.bullets.map((bullet) => (
                        <li key={bullet.en}>{bullet[locale]}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )}

              <ul className="cb-small ie-arch-notes">
                {block.notes.map((note) => (
                  <li key={note.en}>{note[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <figcaption className="cb-small ie-arch-cap">{S.archCaption[locale]}</figcaption>
      </figure>
    </Band>
  );
}

function Refs({ section, id, locale }: { section: RefsSection; id: string | null; locale: Locale }) {
  return (
    <Band tone="tint">
      <Fold id={id} heading={section.heading[locale]}>
        <ol className="cb-small ie-refs">
          {section.items.map((item) => (
            <li key={item.text}>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</li>
          ))}
        </ol>
      </Fold>
    </Band>
  );
}

/**
 * IELTS Coach's case body: one learner's season.
 *
 * Every prose sentence is the project's own section text; the recorded lines,
 * the answer and the bank are the project's data (lib/worlds/ielts*).
 * Sections keep their ids, so the capsule nav and the reading order agree.
 * The bands alternate the shared grounds, the first one neutral after the
 * head's world ground.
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
        <Band id={id(3) ?? undefined}>
          <h2 className="cb-h2 ie-rise">{choices.heading?.[locale]}</h2>
          <Choices paragraphs={choices.body[locale]} locale={locale} />
        </Band>
      ) : null}

      {bank ? (
        <Band id={id(5) ?? undefined} tone="tint">
          <h2 className="cb-h2">{bank.heading?.[locale]}</h2>
          {/* The copy reads first on a narrow screen; on a wide one the grid
              takes the first seven columns and the copy the last four. */}
          <div className="ie-bank-split">
            <div className="ie-bank-copy">
              <Prose paragraphs={bank.body[locale]} />
            </div>
            <Bank locale={locale} table={table} tableId={id(6)} />
          </div>
        </Band>
      ) : null}

      {site ? (
        <Band id={id(7) ?? undefined}>
          <div className="ie-spread">
            <h2 className="cb-h2">{site.heading?.[locale]}</h2>
            <Prose paragraphs={site.body[locale]} />
          </div>
          <Site locale={locale} />
        </Band>
      ) : null}

      {refs ? <Refs section={refs} id={id(8)} locale={locale} /> : null}
    </div>
  );
}
