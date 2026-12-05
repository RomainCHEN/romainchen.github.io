import { genericCase } from './generic';
import type { ReplicaCase } from './types';
import type { Locale, Project } from '@/content/types';

/**
 * Transcreation in the replica layout. Until its own adapter is written, the page is
 * mapped from its content alone.
 */
export const transcreationCase = (project: Project, locale: Locale): ReplicaCase => genericCase(project, locale);
