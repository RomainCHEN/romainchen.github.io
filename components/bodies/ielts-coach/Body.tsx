import { Fold } from '@/components/Fold';
import { sectionId } from '@/components/SectionRenderer';
import { inline } from '@/lib/inline';
import { IE_SITE_PAGES } from '@/lib/worlds/ielts';
import { IE_SESSION_CARD, IE_SESSION_FORM, IE_SESSION_MOMENTS } from '@/lib/worlds/ielts-session';
import type { Locale, Project, Section } from '@/content/types';
import { CHOICE_FILES, MOMENTS } from './data';
import { Bank } from './bank';
import { S } from './strings';
import './body.css';

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="ie-prose">
      {paragraphs.map((p, i) => (
        <p key={i}>{inline(p)}</p>
      ))}
    </div>
  );
}

/** One screen: a small conclusion on the left, the section's prose on the right. */
function TextSpread({
  id,
  kicker,
  heading,
  paragraphs,
}: {
  id?: string | null;
  kicker?: string;
  heading?: string;
  paragraphs: string[];
}) {
  return (
    <section className="ie-band canvas field" id={id ?? undefined}>
      <div className="ie-text">
        <div className="ie-text-side">
          {kicker ? <p className="ie-kicker">{kicker}</p> : null}
          {heading ? <h2 className="ie-h">{heading}</h2> : null}
        </div>
        <Prose paragraphs={paragraphs} />
      </div>
    </section>
  );
}

const TELLS = ['Firstly', 'Moreover', 'Furthermore', 'In conclusion'];
const DRAFT_REST = [
  ', photography is a very important hobby in modern society.',
  ', many people like taking photos when they travel.',
  ', it can help us remember beautiful moments.',
  ', taking photos is a meaningful activity for everyone.',
];

/** The problem, full width: a generic draft struck through, then the learner's own sentence. */
function Contrast({ locale }: { locale: Locale }) {
  const last = IE_SESSION_CARD.paragraphs[3];
  return (
    <section className="ie-band canvas field">
      <div className="col-wide">
        <div className="ie-contrast">
          <article className="ie-card ie-card-bad">
            <p className="ie-kicker">{S.generic[locale]}</p>
            {TELLS.map((tell, i) => (
              <p key={tell} className="ie-line">
                <s>{tell}</s>
                {DRAFT_REST[i]}
              </p>
            ))}
          </article>
          <p className="ie-arrow">
            <span>{S.interview[locale]}</span>
            <svg viewBox="0 0 24 48" width="24" height="48" aria-hidden="true">
              <path d="M12 2v38M4 32l8 10 8-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>
          <article className="ie-card ie-card-own">
            <p className="ie-kicker">{S.own[locale]}</p>
            <p className="ie-own">
              {last.slice(0, last.lastIndexOf('.'))}
              <mark>{IE_SESSION_CARD.after}</mark>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** The season as four stops. The path stays put; each stop's card scrolls past it. */
function Journey({ locale }: { locale: Locale }) {
  return (
    <section className="ie-band canvas field">
      <div className="col-wide">
        <div className="ie-journey">
          <ol className="ie-rail">
            {IE_SESSION_MOMENTS.map((moment, i) => (
              <li key={moment.key}>
                <span className="ie-node" aria-hidden="true" />
                <span className="ie-stop-name">{moment.label[locale]}</span>
                <code>{MOMENTS[i].file}</code>
              </li>
            ))}
          </ol>
          <div className="ie-steps">
            {IE_SESSION_MOMENTS.map((moment, i) => (
              <article key={moment.key} className="ie-step-card">
                <MomentView index={i} />
                <p className="ie-step-caption">
                  {moment.label[locale]} · {MOMENTS[i].file}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MomentView({ index }: { index: number }) {
  if (index === 1) {
    return (
      <div className="ie-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IE_SESSION_FORM.src} alt="" width={IE_SESSION_FORM.w} height={IE_SESSION_FORM.h} />
      </div>
    );
  }
  return index === 0 ? <PlanCard /> : <AnswerCard revised={index === 3} />;
}

function PlanCard() {
  const card = IE_SESSION_CARD;
  return (
    <div className="ie-shot ie-pad">
      <p className="ie-shot-title">{card.title}</p>
      <p className="ie-shot-cue">{card.cue}</p>
      <ul>
        {card.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

function AnswerCard({ revised }: { revised: boolean }) {
  const card = IE_SESSION_CARD;
  const last = card.paragraphs[3];
  const cut = last.lastIndexOf('.');
  return (
    <div className="ie-shot ie-pad">
      <p className="ie-shot-meta">
        <b>{card.day}</b>
        {card.band} · {card.words}
      </p>
      <p className="ie-shot-last">
        {last.slice(0, cut)}
        {revised ? <mark>{card.after}</mark> : <s>{card.before}</s>}
      </p>
    </div>
  );
}

/** The three architectural choices, each card the same height, its file named on hover. */
function Choices({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="ie-choices">
      {paragraphs.map((paragraph, i) => (
        <article key={i} className="ie-choice" tabIndex={0}>
          <span className="ie-choice-n" aria-hidden="true">{i + 1}</span>
          <p>{inline(paragraph)}</p>
          <code>{CHOICE_FILES[i]}</code>
        </article>
      ))}
    </div>
  );
}

function BankTable({ section, locale }: { section: Extract<Section, { kind: 'table' }>; locale: Locale }) {
  return (
    <table className="ie-table" aria-label={section.heading?.[locale]}>
      <thead>
        <tr>
          {section.head.map((cell, i) => (
            <th key={i} scope="col">{cell[locale]}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {section.rows.map((row, r) => (
          <tr key={r} data-total={r === section.rows.length - 1}>
            {row.map((cell, c) => (
              <td key={c}>{cell[locale]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The generated site, one page at a time, full width. The pages are the steps. */
function SiteSpread({ locale }: { locale: Locale }) {
  return (
    <div className="ie-site">
      {IE_SITE_PAGES.map((page) => (
        <figure key={page.key} className="ie-site-page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={page.src} alt={page.title} />
          <figcaption>{page.label[locale]}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Refs({ section, id, locale }: { section: Extract<Section, { kind: 'refs' }>; id: string | null; locale: Locale }) {
  return (
    <section className="ie-band canvas field">
      <div className="col-body">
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
 * IELTS Coach's case body: one learner's season, one screen at a time.
 * Every sentence is the project's own section text.
 */
export function Body({ project, locale }: { project: Project; locale: Locale }) {
  const s = project.sections;
  const id = (i: number) => sectionId(s[i], i);
  const lede = s[0];
  const interview = s[1];
  const choices = s[3];
  const bank = s[5];
  const table = s[6];
  const site = s[7];
  const refs = s[8];

  return (
    <div className="ie-body">
      {lede.kind === 'lede' ? (
        <>
          <TextSpread paragraphs={lede.body[locale].slice(1)} />
          <Contrast locale={locale} />
        </>
      ) : null}

      {interview.kind === 'prose' ? (
        <>
          <TextSpread id={id(1)} heading={interview.heading?.[locale]} paragraphs={interview.body[locale]} />
          <Journey locale={locale} />
        </>
      ) : null}

      {choices.kind === 'prose' ? (
        <section className="ie-band canvas field" id={id(3) ?? undefined}>
          <div className="col-wide">
            <h2 className="ie-h">{choices.heading?.[locale]}</h2>
            <Choices paragraphs={choices.body[locale]} />
          </div>
        </section>
      ) : null}

      {bank.kind === 'prose' ? (
        <>
          <TextSpread id={id(5)} heading={bank.heading?.[locale]} paragraphs={bank.body[locale]} />
          <section className="ie-band canvas field">
            <div className="col-wide">
              <Bank locale={locale} />
              {table.kind === 'table' ? <BankTable section={table} locale={locale} /> : null}
            </div>
          </section>
        </>
      ) : null}

      {site.kind === 'prose' ? (
        <>
          <TextSpread id={id(7)} heading={site.heading?.[locale]} paragraphs={site.body[locale]} />
          <section className="ie-band canvas field">
            <div className="col-wide">
              <SiteSpread locale={locale} />
            </div>
          </section>
        </>
      ) : null}

      {refs.kind === 'refs' ? <Refs section={refs} id={id(8)} locale={locale} /> : null}
    </div>
  );
}
