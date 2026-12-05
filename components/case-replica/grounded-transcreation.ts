import { genericCase } from './generic';
import type { ReplicaCase } from './types';
import type { Locale, Project } from '@/content/types';

/**
 * Grounded Transcreation in the replica layout. Until its own adapter is written, the page is
 * mapped from its content alone.
 */
export const groundedTranscreationCase = (project: Project, locale: Locale): ReplicaCase => genericCase(project, locale);
