// What the release queue makes of the required checks of the commit it waits on. A check that
// failed, or was cancelled, before this turn of the queue began is a result of an earlier
// turn: when the branch was on top of main already, the queue pushed no new commit, and
// GitHub still shows it. The queue runs its workflow run again, once, and waits for the new
// result. A failure of this turn ends the turn, and so does an old failure that is no
// workflow run the queue can start again.

/** One required check, as `gh pr checks --json name,bucket,startedAt,link` gives it. */
export interface Check {
  readonly name: string;
  /** pass, fail, pending, skipping or cancel. */
  readonly bucket: string;
  readonly startedAt: string;
  readonly link: string;
}

/** What the queue does next. */
export type ChecksVerdict =
  | { readonly verdict: 'pass' }
  | { readonly verdict: 'wait' }
  | { readonly verdict: 'failed'; readonly names: readonly string[] }
  | { readonly verdict: 'rerun'; readonly runs: readonly string[] };

const RUN_LINK = /\/actions\/runs\/(\d+)(?:\/|$)/u;
const FAILED: readonly string[] = ['fail', 'cancel'];
const DONE: readonly string[] = ['pass', 'skipping'];

/** The id of the workflow run a check belongs to: none for a check that is no workflow run. */
const runsOf = (check: Check): readonly string[] => RUN_LINK.exec(check.link)?.slice(1) ?? [];

/**
 * What the checks mean, given when this turn began (`since`) and whether the queue already
 * started the old failures again in this turn (`rerun`).
 */
export function checksVerdict(checks: readonly Check[], since: string, rerun: boolean): ChecksVerdict {
  const failed = checks.filter((check) => FAILED.includes(check.bucket));
  const old = failed.filter((check) => Date.parse(check.startedAt) < Date.parse(since) && runsOf(check).length > 0);
  const final = failed.filter((check) => !old.includes(check));
  if (final.length > 0) {
    return { verdict: 'failed', names: final.map((check) => check.name) };
  }
  if (old.length > 0 && !rerun) {
    return { verdict: 'rerun', runs: [...new Set(old.flatMap(runsOf))] };
  }
  const passed = checks.length > 0 && checks.every((check) => DONE.includes(check.bucket));
  return { verdict: passed ? 'pass' : 'wait' };
}
