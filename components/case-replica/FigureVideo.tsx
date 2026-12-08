'use client';

import { useEffect, useRef } from 'react';

/**
 * A recording of the product at work, in place of a still of it. It plays by
 * itself, without sound, and holds its first frame for a reader who has asked
 * for less motion.
 */
export function FigureVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.pause();
  }, []);

  return <video ref={video} className="ec-video" src={src} poster={poster} aria-label={label} autoPlay muted loop playsInline />;
}
