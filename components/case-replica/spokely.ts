import { genericCase } from './generic';
import type { ReplicaCase } from './types';
import type { Locale, Project } from '@/content/types';

/**
 * Spokely in the replica layout. Until its own adapter is written, the page is
 * mapped from its content alone.
 */
export const spokelyCase = (project: Project, locale: Locale): ReplicaCase => genericCase(project, locale);
