import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import {
  ratchetReport,
  testTime,
} from '../.github/scripts/test-time-rules.mts';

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

const time = (wallSeconds: number) => ({
  wallSeconds,
  runnerSeconds: 3600,
  longest: { name: 'Service runs', seconds: 290 },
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

describe('ratchetReport', () => {
  it('warns when the tests took longer than the limit', () => {
    assert.deepEqual(ratchetReport(time(11 * 60 + 30), 10), {
      level: 'warning',
      text: 'The tests took 11.5 minutes, over the limit of 10 minutes in .github/test-time.json.',
    });
  });

  it('says how far the limit can come down when the tests took a whole minute less', () => {
    assert.deepEqual(ratchetReport(time(7 * 60 + 40), 10), {
      level: 'notice',
      text: 'The tests took 7.7 minutes. The limit in .github/test-time.json can come down from 10 to 8 minutes.',
    });
  });

  it('only reports the time when it is within a minute of the limit', () => {
    assert.deepEqual(ratchetReport(time(9 * 60 + 10), 10), {
      level: 'notice',
      text: 'The tests took 9.2 minutes, within the limit of 10 minutes in .github/test-time.json.',
    });
  });
});
