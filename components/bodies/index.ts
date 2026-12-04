import type { ComponentType } from 'react';
import type { Locale, Project } from '@/content/types';
import { Body as GroundedTranscreation } from './grounded-transcreation/Body';

/**
 * A case study's own body. A slug with no entry keeps the shared
 * SectionRenderer; one with an entry renders its body instead.
 */
export const BODIES: Partial<Record<string, ComponentType<{ project: Project; locale: Locale }>>> = {
  'grounded-transcreation': GroundedTranscreation,
};
