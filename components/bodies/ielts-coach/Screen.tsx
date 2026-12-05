import { IE_SESSION_BEFORE_DIFF, IE_SESSION_CARD, IE_SESSION_FORM } from '@/lib/worlds/ielts-session';
import type { Locale } from '@/content/types';
import { S } from './strings';

/**
 * The four screens of the recorded session, from its own data: the plan the
 * agent read (open), the form it served (discover), the answer card it wrote
 * (answer), and that card after the learner asked for one sentence (revise).
 */
export function Screen({ index, locale, where }: { index: number; locale: Locale; where: string }) {
  if (index === 1) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="ie-form-shot"
        src={IE_SESSION_FORM.src}
        alt={`${where}: ${S.form[locale]}`}
        width={IE_SESSION_FORM.w}
        height={IE_SESSION_FORM.h}
      />
    );
  }

  const card = IE_SESSION_CARD;
  const last = card.paragraphs[3];
  // The revise moment changes the closing sentence, so the screen starts at
  // the sentence before it rather than at the top of the paragraph.
  const close = last.split('. ').slice(-2).join('. ');

  if (index === 0) {
    return (
      <div className="ie-view ie-view-plan">
        <p className="ie-view-kicker">Part 2 · new-10</p>
        <p className="ie-view-title">{card.title}</p>
        <ul>
          {card.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="ie-view-meta">
          <b>{card.day}</b> · {card.band} · {card.words}
        </p>
      </div>
    );
  }

  return (
    <div className="ie-view ie-view-card">
      <p className="ie-view-meta">
        <b>{card.day}</b> · {card.band} · {card.words}
      </p>
      {index === 2 ? (
        <p className="ie-view-body">
          {card.paragraphs[0]} {card.paragraphs[1]}
        </p>
      ) : (
        <p className="ie-view-body">
          {close}
          <s>{IE_SESSION_BEFORE_DIFF}</s>
          <mark>{card.after}</mark>
        </p>
      )}
      <p className="ie-view-tags">
        {card.highlights.slice(0, 3).map((h) => (
          <span key={h.exp}>
            {h.exp} <i>{h.meaning}</i>
          </span>
        ))}
      </p>
      <p className="ie-view-kicker">{S.card[locale]}</p>
    </div>
  );
}
