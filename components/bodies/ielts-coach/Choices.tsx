'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { CHOICES } from './data';
import { S } from './strings';

const ICONS = {
  checklist: (
    <>
      <path d="M5 6.5l2 2 4-4M5 15.5l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 7.5h7M14 16.5h7" strokeLinecap="round" />
    </>
  ),
  state: (
    <>
      <path d="M5 6a9 9 0 0 1 15 1M21 18a9 9 0 0 1-15-1" strokeLinecap="round" />
      <path d="M20 3v4h-4M6 21v-4h4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  vision: (
    <>
      <path d="M2 13s4-6.5 11-6.5S24 13 24 13s-4 6.5-11 6.5S2 13 2 13Z" strokeLinejoin="round" />
      <circle cx="13" cy="13" r="3" />
    </>
  ),
} as const;

const TITLES = { checklist: S.choice1, state: S.choice2, vision: S.choice3 } as const;

/**
 * The three architectural choices, one card each, the same height. A card
 * turns over on hover, or on focus, to name the file the choice lives in and
 * show the line that carries it, so the claim on the front is checked on the
 * back. A tap opens the same back where there is no hover.
 */
export function Choices({ paragraphs, locale }: { paragraphs: string[]; locale: Locale }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="ie-choices">
      {CHOICES.map((choice, i) => {
        const title = TITLES[choice.key][locale];
        const said = paragraphs[i];
        if (!said) throw new Error(`IELTS choices: no paragraph for "${choice.key}"`);
        const isOpen = open === choice.key;
        return (
          <button
            key={choice.key}
            type="button"
            className="ie-choice"
            data-open={isOpen}
            aria-expanded={isOpen}
            aria-label={`${title} — ${choice.files.join(', ')}`}
            onClick={() => setOpen(isOpen ? null : choice.key)}
          >
            <span className="ie-choice-inner">
              <span className="cb-card ie-choice-face ie-choice-front" data-accent="top">
                <span className="ie-choice-icon" aria-hidden="true">
                  <svg viewBox="0 0 26 26" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7">
                    {ICONS[choice.key]}
                  </svg>
                </span>
                <span className="ie-choice-title">{title}</span>
                <span className="cb-prose ie-choice-said">{inline(said)}</span>
              </span>
              <span className="cb-card ie-choice-face ie-choice-back" data-accent="top">
                <span className="cb-small ie-choice-file">{S.choiceFiles[locale]}</span>
                <span className="cb-small ie-choice-paths">
                  {choice.files.map((file) => (
                    <code key={file}>{file}</code>
                  ))}
                </span>
                <span className="cb-small ie-choice-code">{choice.code}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
