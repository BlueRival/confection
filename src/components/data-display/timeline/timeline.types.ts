/** What kind of event it is. Each kind other than `neutral` has its own mark, so the kind never depends on color. */
export type TimelineStatus = 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'upcoming';

/** One event of a timeline, as given in `events`. */
export interface TimelineEvent {
  readonly heading: string;
  /** When it happened, as the text to show. */
  readonly time?: string;
  /** The same moment for a machine to read, such as "2026-10-30". */
  readonly datetime?: string;
  readonly status?: TimelineStatus;
  readonly detail?: string;
}
