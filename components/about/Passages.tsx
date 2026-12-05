export interface Passage {
  heading: string;
  /** The passage's first paragraph, already rendered. */
  quote: React.ReactNode;
  rest: React.ReactNode[];
}

/**
 * The body passages, one under another. Each opens with its first paragraph
 * at display size and continues in prose columns. Every paragraph is on the
 * page: nothing is folded behind a button, so a reader who never clicks
 * still sees where the work is going.
 */
export function Passages({ passages }: { passages: Passage[] }) {
  return (
    <div className="about-passages">
      {passages.map((p) => (
        <section key={p.heading} className="about-passage">
          <h3 className="about-passage-title">{p.heading}</h3>
          <p className="about-quote">{p.quote}</p>
          {p.rest.length > 0 ? (
            <div className="about-cols prose-body">
              {p.rest.map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}
