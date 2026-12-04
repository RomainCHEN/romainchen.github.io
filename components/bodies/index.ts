import type { ComponentType } from 'react';
import type { Locale, Project } from '@/content/types';
import { Body as GroundedTranscreation } from './grounded-transcreation/Body';

/**
 * Case studies whose body is drawn by its own component rather than by
 * SectionRenderer. A slug with no entry here keeps the shared rendering.
 */
export const BODIES: Partial<Record<string, ComponentType<{ project: Project; locale: Locale }>>> = {
  'grounded-transcreation': GroundedTranscreation,
};
