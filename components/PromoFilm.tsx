'use client';

import { useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { Locale } from '@/content/types';

/**
 * A promotional film, played only when asked.
 *
 * Nothing downloads until the reader presses play: `preload="none"` and a
 * poster frame, so a case study does not spend three megabytes on a film the
 * reader may not want. The play control is a real button laid over the poster
 * frame, its disc in the lower right corner, which both posters leave empty;
 * once pressed it hands over to the browser's own controls, which are
 * the accessible ones. Captions, where the film has them, are attached as
 * tracks in both languages, with the page's language as the default.
 */
export function PromoFilm({
  src,
  poster,
  title,
  tracks,
  locale,
}: {
  src: string;
  poster: string;
  /** What the film is, for assistive technology and the button label. */
  title: string;
  tracks?: { src: string; lang: Locale; label: string }[];
  locale: Locale;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const node = video.current;
    if (!node) return;
    setStarted(true);
    node.controls = true;
    void node.play();
  };

  return (
    <div className="relative aspect-16/9 overflow-hidden border border-rule bg-raise">
      <video
        ref={video}
        className="block h-full w-full"
        preload="none"
        poster={poster}
        playsInline
        aria-label={title}
        controls={started}
      >
        <source src={src} type="video/mp4" />
        {tracks?.map((track) => (
          <track
            key={track.src}
            kind="subtitles"
            src={track.src}
            srcLang={track.lang === 'zh' ? 'zh-Hans' : 'en'}
            label={track.label}
            default={track.lang === locale}
          />
        ))}
      </video>
      {started ? null : (
        <button
          type="button"
          onClick={play}
          className="press group absolute inset-0 flex items-end justify-end p-[3%]"
          aria-label={`${UI.playVideo[locale]}: ${title}`}
        >
          <span className="film-play flex h-16 w-16 items-center justify-center rounded-full bg-ink text-ground sm:h-20 sm:w-20">
            <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
              <path d="M3 2.5v19l16-9.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
