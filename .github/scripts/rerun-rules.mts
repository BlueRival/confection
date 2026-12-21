// When a failed workflow run is run again by itself: only when every job that failed is one
// GitHub cancelled because no runner took it, or because it lost the runner in the middle of
// the job. That says nothing about the code, so the same jobs are run again. Any other failure
// waits for a person. And when a release is published, the release just above it that stopped
// only to wait for it is run again.

/** The start of GitHub's annotation on a job it cancelled because no runner took it. */
export const RUNNER_LOST = 'The job was not acquired by Runner';

/**
 * GitHub's only annotation on a job whose runner shut down in the middle of it. A job cancelled
 * for a reason of its own, such as its time limit, has that reason in another annotation.
 */
export const RUNNER_GONE = 'The operation was canceled.';

/** The job of the release workflow that stops when the version below is not on npm yet. */
export const ORDER_JOB = 'Release order and npm tag';

/** Attempts a run gets in all, the first one included. */
export const MAX_ATTEMPTS = 3;

/** A job that failed or was cancelled, with the messages of its annotations. */
export interface FailedJob {
  readonly name: string;
  readonly annotations: readonly string[];
}

export interface RerunDecision {
  readonly rerun: boolean;
  readonly reason: string;
}

/** Whether to run the failed jobs of a run again, after attempt `attempt` of it. */
export function rerunDecision(failed: readonly FailedJob[], attempt: number): RerunDecision {
  const own = failed.find((job) => !runnerFailed(job.annotations));
  if (own !== undefined) {
    return { rerun: false, reason: `${own.name} failed on its own` };
  }
  if (failed.length === 0) {
    return {
      rerun: false,
      reason: 'no job failed because GitHub found no runner or lost it',
    };
  }
  if (attempt >= MAX_ATTEMPTS) {
    return {
      rerun: false,
      reason: `the run has had ${String(MAX_ATTEMPTS)} attempts`,
    };
  }
  return {
    rerun: true,
    reason: `GitHub found no runner, or lost it, for: ${failed.map((job) => job.name).join(', ')}`,
  };
}

/** Whether the annotations of a job say only that GitHub found no runner for it, or lost it. */
function runnerFailed(annotations: readonly string[]): boolean {
  if (annotations.some((message) => message.startsWith(RUNNER_LOST))) {
    return true;
  }
  return annotations.length > 0 && annotations.every((message) => message === RUNNER_GONE);
}

/** Whether a release failed only because it waited for the version below it. */
export function waitedForOrder(failedJobs: readonly string[]): boolean {
  return failedJobs.length > 0 && failedJobs.every((name) => name === ORDER_JOB);
}
