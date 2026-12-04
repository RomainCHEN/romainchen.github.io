import type { ComponentType } from 'react';
import { Body as PaperCraftBody, SECTION_ORDER as PAPERCRAFT_ORDER } from './papercraft/Body';
import type { Locale, Project } from '@/content/types';

/**
 * A case study's own body. A slug with no entry keeps the shared
 * SectionRenderer; one with an entry renders its body instead.
 */
export const BODIES: Partial<Record<string, ComponentType<{ project: Project; locale: Locale }>>> = {
  papercraft: PaperCraftBody,
};

/** The section order a body renders in, where it differs from the content's. */
export const BODY_ORDER: Partial<Record<string, readonly string[]>> = {
  papercraft: PAPERCRAFT_ORDER,
};
