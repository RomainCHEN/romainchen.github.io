import type { CSSProperties } from 'react';
import './papercraft-slips.css';

/** One week's draft: the answer key as the model wrote it, and the teacher's mark. */
function Draft({ week, index }: { week: string; index: number }) {
  return (
    <div className="pc-slip" style={{ '--i': index } as CSSProperties}>
      <span className="pc-slip-week">{week}</span>
      <span className="pc-slip-key" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i}>A</i>
        ))}
        <svg className="pc-slip-mark" viewBox="0 0 240 40" preserveAspectRatio="none">
          <path d="M5 24 C 70 38, 170 38, 235 20" />
        </svg>
      </span>
    </div>
  );
}

/**
 * The problem the project starts from: the model drafts in seconds, and the
 * teacher marks the same slip every week. Three drafts, one under another,
 * each with the same answer key and the same red mark, drawn one after the
 * other.
 */
export function PaperCraftSlips({ weeks, caption, label }: { weeks: string[]; caption: string; label: string }) {
  return (
    <figure className="pc-slips">
      <div className="pc-slips-stack" role="img" aria-label={label}>
        {weeks.map((week, i) => (
          <Draft key={week} week={week} index={i} />
        ))}
      </div>
      <figcaption className="ec-caption">{caption}</figcaption>
    </figure>
  );
}
