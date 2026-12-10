// The lists of a bx-incident-communication.

/** One update of an incident. */
export interface IncidentUpdate {
  /** The stage when the update was written, such as Investigating or Resolved. */
  readonly stage: string;
  /** The time of the update, as the text to show. */
  readonly at: string;
  /** The time of the update in a form a program can read. */
  readonly datetime?: string;
  /** What the update says. */
  readonly text: string;
}

/** One service that the incident affects. */
export interface AffectedService {
  readonly name: string;
  /** Operational, Degraded, Outage, or Maintenance. */
  readonly status: string;
}
