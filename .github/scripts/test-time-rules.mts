// The test time ratchet. CI measures how long its own run took, from the first job created to
// the last job completed, and compares that with the limit in .github/test-time.json. The
// limit only comes down: when the tests take a whole minute less than it, the report says
// how far. Over the limit is a warning and never a failure: how long a run waits for runners
// depends on GitHub and on the other runs of the account, not on the code, and a clock may
// only end a step that hangs.

const SECONDS_PER_MINUTE = 60;

/** The file that holds the limit, named in every report. */
export const LIMIT_FILE = '.github/test-time.json';

/** A job of the run that has completed, with GitHub's times of it. */
export interface TimedJob {
  readonly name: string;
  readonly createdAt: string;
  readonly startedAt: string;
  readonly completedAt: string;
}

export interface TestTime {
  /** From the first job created to the last job completed. */
  readonly wallSeconds: number;
  /** The time every job ran, added up: what the run took from the runners. */
  readonly runnerSeconds: number;
  /** The job that ran longest. */
  readonly longest: { readonly name: string; readonly seconds: number };
}

export interface RatchetReport {
  readonly level: 'warning' | 'notice';
  readonly text: string;
}

const seconds = (from: string, to: string): number =>
  (Date.parse(to) - Date.parse(from)) / 1000;

/** How long the run took, from its completed jobs. */
export function testTime(jobs: readonly TimedJob[]): TestTime {
  if (jobs.length === 0) {
    return {
      wallSeconds: 0,
      runnerSeconds: 0,
      longest: { name: 'none', seconds: 0 },
    };
  }
  const first = Math.min(...jobs.map(job => Date.parse(job.createdAt)));
  const last = Math.max(...jobs.map(job => Date.parse(job.completedAt)));
  const ran = jobs.map(job => ({
    name: job.name,
    seconds: seconds(job.startedAt, job.completedAt),
  }));
  const longest = ran.reduce((a, b) => (b.seconds > a.seconds ? b : a));
  return {
    wallSeconds: (last - first) / 1000,
    runnerSeconds: ran.reduce((sum, job) => sum + job.seconds, 0),
    longest,
  };
}

const minutes = (value: number): string =>
  (value / SECONDS_PER_MINUTE).toFixed(1);

/** What the run says about its time against the limit, in minutes. */
export function ratchetReport(
  time: TestTime,
  limitMinutes: number,
): RatchetReport {
  const took = `The tests took ${minutes(time.wallSeconds)} minutes`;
  const limitSeconds = limitMinutes * SECONDS_PER_MINUTE;
  if (time.wallSeconds > limitSeconds) {
    return {
      level: 'warning',
      text: `${took}, over the limit of ${String(limitMinutes)} minutes in ${LIMIT_FILE}.`,
    };
  }
  const lower = Math.ceil(time.wallSeconds / SECONDS_PER_MINUTE);
  if (lower < limitMinutes) {
    return {
      level: 'notice',
      text: `${took}. The limit in ${LIMIT_FILE} can come down from ${String(limitMinutes)} to ${String(lower)} minutes.`,
    };
  }
  return {
    level: 'notice',
    text: `${took}, within the limit of ${String(limitMinutes)} minutes in ${LIMIT_FILE}.`,
  };
}
