import type { ComponentType } from 'react';
import { Body as TranscreationBody } from './transcreation/Body';
import type { Locale, Project } from '@/content/types';

/**
 * A case study's own body. A slug with no entry keeps the shared
 * SectionRenderer; one with an entry renders its body instead.
 */
export const BODIES: Partial<Record<string, ComponentType<{ project: Project; locale: Locale }>>> = {
  transcreation: TranscreationBody,
};
