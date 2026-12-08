'use client';

import { useEffect, useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { Locale } from '@/content/types';

/**
 * Copies the address and says so on the button itself.
 *
 * The confirmation is the button's own label changing in place for 1.6s, not
 * a toast elsewhere on the page: the reader's eye is already on the button.
 * Both labels are drawn into the same box and crossed with opacity, so the
 * button never changes width while the word changes.
 *
 * If the clipboard is refused (an insecure context, or a browser setting) the
 * button falls back to opening the mail client, which is what a reader who
 * pressed it wanted in the first place.
 */
export function CopyEmail({ email, locale }: { email: string; locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="press copy-email btn-line"
      data-copied={copied ? 'true' : 'false'}
    >
      <span className="copy-email-label" aria-hidden={copied}>
        {UI.copyEmail[locale]}
      </span>
      <span className="copy-email-done" aria-hidden={!copied}>
        {UI.copied[locale]}
      </span>
      {/* Announced once, when it changes. */}
      <span className="sr-only" role="status">
        {copied ? UI.copied[locale] : ''}
      </span>
    </button>
  );
}
