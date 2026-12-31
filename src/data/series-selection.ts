/**
 * Which episodes the homepage shows. The gallery has no themes, so the grouping lives here.
 * Problem lines for the field notes are `home.fieldNotes.episodes.<id>` in each locale.
 */
import type { HomepageCapabilityKey } from '@/lib/homepage-extra-copy'

/** One episode beside each capability: Cadence by number, the other two matched by title and description. */
export const CAPABILITY_EPISODES: Record<HomepageCapabilityKey, string> = {
  cadence: 'ep05-a-session-decides',
  superCommit: 'ep30-commit-many-repos',
  skills: 'ep42-too-many-skills',
}

export const FIELD_NOTE_GROUPS = [
  { key: 'proposals', episodes: ['ep11-one-big-five-small', 'ep13-review-by-talking'] },
  { key: 'quota', episodes: ['ep07-my-session-first', 'ep06-spend-the-leftover'] },
  { key: 'cadence', episodes: ['ep26-docs-across-repos', 'ep46-screenshots-every-night'] },
  { key: 'unattended', episodes: ['ep70-park-the-question', 'ep73-loop-survives-restart'] },
] as const
