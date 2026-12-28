import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Chapters } from './Chapters';
import { Compare } from './Compare';
import { ExpandList } from './ExpandList';
import { Refs } from './Refs';
import { Reveal } from './Reveal';
import { Steps } from './Steps';
import { Zoom } from './Zoom';
import { EC } from './strings';
import type { Block, Card, Figure, ReplicaCase, Section } from './types';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';

/**
 * How wide a figure is drawn, for the browser's choice of source file: the
 * page's content column, which is the viewport less the canvas's side padding
 * (4rem a side from 1280px up, 2.5rem from 768px, 1.5rem below that).
 */
const SIZES = '(min-width: 1280px) calc(100vw - 8rem), (min-width: 768px) calc(100vw - 5rem), calc(100vw - 3rem)';

/**
 * The same for a figure that shares its row with prose: the wider column,
 * seven twelfths of the content. Below 861px the row is a single column and
 * the figure sits inside the column's own padding.
 */
const SIZES_ASIDE =
  '(min-width: 1280px) calc((100vw - 8rem) * 0.6), (min-width: 861px) calc((100vw - 5rem) * 0.6), (min-width: 768px) calc(100vw - 5rem), calc(100vw - 5.5rem)';

/** A figure that opens at full size; the button makes it reachable from the keyboard. */
function Shot({ figure, sizes = SIZES, priority = false }: { figure: Figure; sizes?: string; priority?: boolean }) {
  return (
    <button type="button" className="ec-zoom-open" data-zoom data-zoom-src={figure.src} data-zoom-w={figure.w}>
      <Image src={figure.src} alt={figure.alt} width={figure.w} height={figure.h} sizes={sizes} priority={priority} />
    </button>
  );
}

/** The window frame a figure sits in, capped where the figure asks for it. */
function Frame({ figure, children }: { figure?: Figure; children: ReactNode }) {
  return (
    <div className="ec-window" style={figure?.maxWidth ? { maxWidth: figure.maxWidth } : undefined}>
      {children}
    </div>
  );
}

/** A figure in the reference's window frame, with its caption under it. */
function Window({ figure, sizes }: { figure: Figure; sizes?: string }) {
  return (
    <figure>
      <Frame figure={figure}>
        <Shot figure={figure} sizes={sizes} />
      </Frame>
      {figure.caption ? <figcaption className="ec-caption">{inline(figure.caption)}</figcaption> : null}
    </figure>
  );
}

function CardView({ card, index }: { card: Card; index: number }) {
  return (
    <article className="ec-card" data-hue={card.hue} data-reveal style={{ '--d': index } as CSSProperties}>
      {card.dot ? (
        <span className="ec-dot" aria-hidden="true">
          {card.dot}
        </span>
      ) : null}
      {card.value ? <p className="ec-card-num">{card.value}</p> : null}
      {card.unit ? <p className="ec-card-cap">{inline(card.unit)}</p> : null}
      <h3>{inline(card.title)}</h3>
      {card.lines?.map((line) => <p key={line}>{inline(line)}</p>)}
      {card.rows ? (
        <ul className="ec-rows">
          {card.rows.map((row) => (
            <li key={row.text}>
              <span>{inline(row.text)}</span>
              {row.note ? <small>{row.note}</small> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function BlockView({ block, locale }: { block: Block; locale: Locale }) {
  switch (block.kind) {
    case 'visual':
      return (
        <figure className="ec-block" data-reveal>
          <Window figure={block.figure} />
          {block.notes ? (
            <div className="ec-notes" data-cols={block.notes.length === 3 ? '3' : undefined}>
              {block.notes.map((note) => (
                <p key={note.title}>
                  <b>{note.title}</b>
                  {inline(note.body)}
                </p>
              ))}
            </div>
          ) : null}
        </figure>
      );
    case 'steps':
      return <Steps steps={block.steps} label={block.label} />;
    case 'cards':
      return (
        <div
          className="ec-cards"
          data-cols={block.cards.length === 3 ? '3' : block.cards.length === 4 ? '4' : undefined}
          data-road={block.road ? 'true' : undefined}
        >
          {block.cards.map((card, i) => (
            <CardView key={card.title} card={card} index={i} />
          ))}
        </div>
      );
    case 'compare':
      return (
        <div className="ec-chg" data-reveal>
          <div className="ec-chg-copy">
            <p className="ec-card-num">
              {block.before.readout} → {block.after.readout}
            </p>
            <h3>{inline(block.title)}</h3>
            <p>{inline(block.note)}</p>
          </div>
          <Compare
            label={block.label}
            beforeLabel={block.beforeLabel}
            afterLabel={block.afterLabel}
            before={block.before}
            after={block.after}
          />
        </div>
      );
    case 'table':
      return (
        <div className="ec-block" data-reveal>
          {block.title ? <h3 className="ec-h3">{inline(block.title)}</h3> : null}
          <div className="ec-table-wrap" tabIndex={0} role="region" aria-label={block.label}>
            {/* The roles are written out because a narrow screen lays the
                table out as blocks, which would otherwise drop its semantics. */}
            <table className="ec-table" role="table">
              <thead role="rowgroup">
                <tr role="row">
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" role="columnheader">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {block.rows.map((row, r) => (
                  <tr key={r} role="row">
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row" role="rowheader">
                          {inline(cell)}
                        </th>
                      ) : (
                        <td key={c} role="cell" data-label={block.head[c]}>
                          <span>{inline(cell)}</span>
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? <p className="ec-caption">{inline(block.caption)}</p> : null}
        </div>
      );
    case 'expand':
      return (
        <div data-reveal>
          <ExpandList items={block.items} />
        </div>
      );
    case 'refs':
      return <Refs items={block.items} locale={locale} />;
    case 'custom':
      return (
        <div className="ec-block" data-reveal>
          {block.node}
        </div>
      );
  }
}

/** The label, title, statement and prose every section opens with. */
function Head({ section }: { section: Section }) {
  const twoCols = section.bodyCols === 2;
  if (twoCols && (!section.statement || section.body?.length !== 2)) {
    throw new Error(
      `Section "${section.id}": bodyCols 2 needs a statement and exactly two paragraphs of body`,
    );
  }
  return (
    <>
      {section.label ? (
        <span className="ec-label" data-reveal>
          {section.label}
        </span>
      ) : null}
      {section.statement ? (
        <h2 className="ec-statement" data-reveal>
          {inline(section.statement)}
        </h2>
      ) : null}
      {section.title ? (
        <h2 className="ec-h2" data-reveal>
          {inline(section.title)}
        </h2>
      ) : null}
      {section.lede ? (
        <p className="ec-sec-lede" data-reveal>
          {inline(section.lede)}
        </p>
      ) : null}
      {section.body ? (
        <div className="ec-body" data-cols={twoCols ? '2' : undefined} data-reveal>
          {section.body.map((paragraph) => (
            <p key={paragraph}>{inline(paragraph)}</p>
          ))}
        </div>
      ) : null}
    </>
  );
}

function SectionView({ section, locale }: { section: Section; locale: Locale }) {
  return (
    <section
      id={section.id}
      className="ec-sec"
      data-tone={section.tone ?? 'plain'}
      data-chapter={section.chapter}
    >
      <div className="ec-wrap canvas">
        {section.aside ? (
          <div className="ec-split" data-flip={section.aside.flip ? 'true' : undefined}>
            <div className="ec-split-text">
              <Head section={section} />
            </div>
            <div
              className="ec-split-media"
              data-hue={section.aside.hue}
              data-bare={section.aside.bare ? 'true' : undefined}
              data-reveal
            >
              {section.aside.bare ? (
                section.aside.node
              ) : section.aside.node ? (
                section.aside.figure?.caption ? (
                  <figure>
                    <Frame figure={section.aside.figure}>{section.aside.node}</Frame>
                    <figcaption className="ec-caption">{inline(section.aside.figure.caption)}</figcaption>
                  </figure>
                ) : (
                  <Frame figure={section.aside.figure}>{section.aside.node}</Frame>
                )
              ) : section.aside.figure ? (
                <Window figure={section.aside.figure} sizes={SIZES_ASIDE} />
              ) : null}
            </div>
          </div>
        ) : (
          <>
            <Head section={section} />
            {section.blocks.length > 0 ? (
              <div className="ec-blocks">
                {section.blocks.map((block, i) => (
                  <BlockView key={i} block={block} locale={locale} />
                ))}
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

/**
 * A case study in the reference's layout: the hero, then one section after
 * another, each with a single protagonist, and the chapter pill over them.
 */
export function CaseReplica({ data, locale }: { data: ReplicaCase; locale: Locale }) {
  const fit = data.title.length > 24 ? 's' : data.title.length > 9 ? 'm' : undefined;
  return (
    <article className="ec" data-ec={data.slug}>
      <Reveal />
      <Zoom locale={locale} />
      {data.chapters.length > 0 ? <Chapters chapters={data.chapters} label={UI.contents[locale]} /> : null}

      <header className="ec-hero">
        <div className="ec-wrap canvas">
          <Link href={data.back.href} className="ec-back">
            {data.back.label}
          </Link>
          <div className="ec-hero-head">
            <h1 className="ec-title" data-fit={fit}>
              {data.title}
            </h1>
            <div className="ec-hero-side">
              <p className="ec-lede">{inline(data.lede)}</p>
              <ul className="ec-tags" aria-label={UI.roleLabel[locale]}>
                {data.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </div>
          </div>
          {data.hero || data.heroNode ? (
            <div className="ec-hero-stage">
              <Frame figure={data.hero}>
                {/* The page's first picture: fetched with the page, not after it. */}
                {data.heroNode ?? (data.hero ? <Shot figure={data.hero} priority /> : null)}
              </Frame>
            </div>
          ) : null}
        </div>
      </header>

      {data.did ? (
        <section className="ec-did" aria-labelledby="ec-did-label">
          <div className="ec-wrap canvas" data-reveal>
            <p className="ec-label" id="ec-did-label">
              {data.did.label}
            </p>
            <ul className="ec-did-items">
              {data.did.items.map((item) => (
                <li key={item}>{inline(item)}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {data.sections.map((section) => (
        <SectionView key={section.id} section={section} locale={locale} />
      ))}

      <div className="ec-wrap canvas">
        {data.links.length > 0 ? (
          <nav className="ec-links" aria-label={EC.links[locale]} data-reveal>
            {data.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link.primary ? 'ec-btn dark' : 'ec-btn'}
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        ) : null}
        {data.next ? (
          <Link href={data.next.href} className="ec-next" data-reveal>
            <span>
              <span className="ec-mono">{data.next.label}</span>
              <b>{data.next.title}</b>
            </span>
            <span className="ec-btn dark">{data.next.cta} →</span>
          </Link>
        ) : null}
      </div>
    </article>
  );
}
