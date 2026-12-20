import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { testTime } from '../.github/scripts/test-time-rules.mts';

const job = (
  name: string,
  createdAt: string,
  startedAt: string,
  completedAt: string,
) => ({
  name,
  createdAt: `2026-12-09T05:${createdAt}Z`,
  startedAt: `2026-12-09T05:${startedAt}Z`,
  completedAt: `2026-12-09T05:${completedAt}Z`,
});

describe('testTime', () => {
  it('counts from the first job created to the last job completed, and adds up the time each job ran', () => {
    assert.deepEqual(
      testTime([
        job('Pack', '00:00', '00:10', '00:30'),
        job('Real run', '00:30', '02:30', '05:30'),
        job('Test', '00:00', '00:20', '01:20'),
      ]),
      {
        wallSeconds: 330,
        runnerSeconds: 20 + 180 + 60,
        longest: { name: 'Real run', seconds: 180 },
      },
    );
  });

  it('measures nothing when no job has completed', () => {
    assert.deepEqual(testTime([]), {
      wallSeconds: 0,
      runnerSeconds: 0,
      longest: { name: 'none', seconds: 0 },
    });
  });
});
