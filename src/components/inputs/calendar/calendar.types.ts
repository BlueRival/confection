/** A function that takes an ISO date and returns true when the date cannot be chosen. */
export type DateDisabled = (iso: string) => boolean;

/** What the `bx-select` event of the calendar carries: `value` in single mode, `start` and `end` in range mode. */
export interface CalendarSelectDetail {
  value?: string;
  start?: string;
  end?: string;
}

/** The calendar element, as the date pickers use it. */
export interface CalendarElement extends HTMLElement {
  reveal(date?: string): Promise<void>;
  focusDate(): Promise<void>;
}
