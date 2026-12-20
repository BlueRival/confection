// The report of a time that is ratcheted against a limit in a checked-in file: the test time
// against .github/test-time.json, the release time against .github/release-time.json. The
// limit only comes down: when the time is a whole minute less than it, the report says how far.
// Over the limit is a warning and never a failure: the report comes after the work is done.

const SECONDS_PER_MINUTE = 60;

/** A time, what it measured, and the limit it is held to. */
export interface Measured {
  /** What took the time, as the report's sentence starts: "The tests". */
  readonly what: string;
  readonly seconds: number;
  readonly limitMinutes: number;
  /** The file that holds the limit, named in the report. */
  readonly file: string;
}

export interface RatchetReport {
  readonly level: 'warning' | 'notice';
  readonly text: string;
}

const minutes = (seconds: number): string => (seconds / SECONDS_PER_MINUTE).toFixed(1);

/** What a time says against its limit, in minutes. */
export function ratchetReport(measured: Measured): RatchetReport {
  const { what, seconds, limitMinutes, file } = measured;
  const took = `${what} took ${minutes(seconds)} minutes`;
  if (seconds > limitMinutes * SECONDS_PER_MINUTE) {
    return { level: 'warning', text: `${took}, over the limit of ${String(limitMinutes)} minutes in ${file}.` };
  }
  const lower = Math.ceil(seconds / SECONDS_PER_MINUTE);
  if (lower < limitMinutes) {
    return {
      level: 'notice',
      text: `${took}. The limit in ${file} can come down from ${String(limitMinutes)} to ${String(lower)} minutes.`,
    };
  }
  return { level: 'notice', text: `${took}, within the limit of ${String(limitMinutes)} minutes in ${file}.` };
}
