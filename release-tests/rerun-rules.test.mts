import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import {
  MAX_ATTEMPTS,
  RUNNER_LOST,
  rerunDecision,
} from '../.github/scripts/rerun-rules.mts';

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
        reason:
          'GitHub found no runner for: Real run / macOS arm64, Node 22, Real run / macOS arm64, Node 24',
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
      reason: 'no job failed because GitHub found no runner',
    });
  });

  it(`does not once the run has had ${String(MAX_ATTEMPTS)} attempts`, () => {
    const jobs = [
      { name: 'Real run / macOS Intel, Node 26', annotations: LOST },
    ];
    assert.equal(rerunDecision(jobs, MAX_ATTEMPTS - 1).rerun, true);
    assert.deepEqual(rerunDecision(jobs, MAX_ATTEMPTS), {
      rerun: false,
      reason: `the run has had ${String(MAX_ATTEMPTS)} attempts`,
    });
  });
});
