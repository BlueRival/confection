import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { MAX_ATTEMPTS, ORDER_JOB, RUNNER_GONE, RUNNER_LOST, rerunDecision, waitedForOrder } from '../.github/scripts/rerun-rules.mts';

// GitHub's own annotations on a job it cancelled because no runner took it.
const LOST = [
  `${RUNNER_LOST} of type hosted even after multiple attempts`,
  'Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.',
];

describe('rerunDecision', () => {
  it('runs the failed jobs again when GitHub found no runner for every one of them', () => {
    assert.deepEqual(
      rerunDecision(
        [
          { name: 'Real run / macOS arm64, Node 22', annotations: LOST },
          { name: 'Real run / macOS arm64, Node 24', annotations: LOST },
        ],
        1,
      ),
      {
        rerun: true,
        reason: 'GitHub found no runner, or lost it, for: Real run / macOS arm64, Node 22, Real run / macOS arm64, Node 24',
      },
    );
  });

  it('does not when a job failed on its own, even beside a job without a runner', () => {
    assert.deepEqual(
      rerunDecision(
        [
          { name: 'Real run / macOS arm64, Node 22', annotations: LOST },
          {
            name: 'Test (Node 24)',
            annotations: ['Process completed with exit code 1.'],
          },
        ],
        1,
      ),
      { rerun: false, reason: 'Test (Node 24) failed on its own' },
    );
  });

  it('does not when nothing failed, for example when a person cancelled the run', () => {
    assert.deepEqual(rerunDecision([], 1), {
      rerun: false,
      reason: 'no job failed because GitHub found no runner or lost it',
    });
  });

  it(`does not once the run has had ${String(MAX_ATTEMPTS)} attempts`, () => {
    const jobs = [{ name: 'Real run / macOS Intel, Node 26', annotations: LOST }];
    assert.equal(rerunDecision(jobs, MAX_ATTEMPTS - 1).rerun, true);
    assert.deepEqual(rerunDecision(jobs, MAX_ATTEMPTS), {
      rerun: false,
      reason: `the run has had ${String(MAX_ATTEMPTS)} attempts`,
    });
  });

  // The run of v0.2.15, 2026-12-21: the runner shut down in the middle of a job, and GitHub's only annotation on it was this.
  it('runs a job again when GitHub lost its runner, which leaves only the annotation of a cancelled operation', () => {
    assert.deepEqual(rerunDecision([{ name: 'Tests / Trial applications', annotations: [RUNNER_GONE] }], 2), {
      rerun: true,
      reason: 'GitHub found no runner, or lost it, for: Tests / Trial applications',
    });
  });

  it('does not when a cancelled operation comes with a reason of its own, such as the time limit', () => {
    const timedOut = ['The job running on runner GitHub Actions 12 has exceeded the maximum execution time of 15 minutes.', RUNNER_GONE];
    assert.deepEqual(rerunDecision([{ name: 'Real run / macOS Intel, Node 22', annotations: timedOut }], 1), {
      rerun: false,
      reason: 'Real run / macOS Intel, Node 22 failed on its own',
    });
  });

  it('does not when a job failed without any annotation', () => {
    assert.equal(rerunDecision([{ name: 'Tests / Trial applications', annotations: [] }], 1).rerun, false);
  });
});

describe('waitedForOrder', () => {
  it('is true when the only job that failed is the one that waits for the version below', () => {
    assert.equal(waitedForOrder([ORDER_JOB]), true);
  });

  it('is false when another job failed too, or none did', () => {
    assert.equal(waitedForOrder([ORDER_JOB, 'Tests / Trial applications']), false);
    assert.equal(waitedForOrder(['Tests / Trial applications']), false);
    assert.equal(waitedForOrder([]), false);
  });
});
