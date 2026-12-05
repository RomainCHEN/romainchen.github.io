import type { ComponentType } from 'react';
import { Body as PaperCraftBody, SECTION_ORDER as PAPERCRAFT_ORDER } from './papercraft/Body';
import { SpokelyBody } from './spokely/Body';
import { Body as GroundedTranscreation } from './grounded-transcreation/Body';
import { Body as TranscreationBody } from './transcreation/Body';
import { Body as IeltsCoachBody } from './ielts-coach/Body';
import type { Locale, Project } from '@/content/types';

/** A case study's own body, and what it renders of the evidence ledger. */
type BodyEntry = {
  Body: ComponentType<{ project: Project; locale: Locale }>;
  /**
   * The body renders the evidence ledger itself, with the detail behind each
   * state, so the head leaves the ledger out rather than list it twice.
   */
  showsLedger?: boolean;
};

/**
 * A case study's own body. A slug with no entry keeps the shared
 * SectionRenderer; one with an entry renders its body instead.
 */
export const BODIES: Partial<Record<string, BodyEntry>> = {
  papercraft: { Body: PaperCraftBody, showsLedger: true },
  spokely: { Body: SpokelyBody },
  'grounded-transcreation': { Body: GroundedTranscreation },
  transcreation: { Body: TranscreationBody },
  'ielts-coach': { Body: IeltsCoachBody },
};

/** The section order a body renders in, where it differs from the content's. */
export const BODY_ORDER: Partial<Record<string, readonly string[]>> = {
  papercraft: PAPERCRAFT_ORDER,
};
