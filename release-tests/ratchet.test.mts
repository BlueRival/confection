import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { ratchetReport } from '../.github/scripts/ratchet.mts';

const tests = (seconds: number) => ({
  what: 'The tests',
  seconds,
  limitMinutes: 10,
  file: '.github/test-time.json',
});

describe('ratchetReport', () => {
  it('warns when the time is over the limit', () => {
    assert.deepEqual(ratchetReport(tests(11 * 60 + 30)), {
      level: 'warning',
      text: 'The tests took 11.5 minutes, over the limit of 10 minutes in .github/test-time.json.',
    });
  });

  it('says how far the limit can come down when the time is a whole minute less', () => {
    assert.deepEqual(ratchetReport(tests(7 * 60 + 40)), {
      level: 'notice',
      text: 'The tests took 7.7 minutes. The limit in .github/test-time.json can come down from 10 to 8 minutes.',
    });
  });

  it('only reports the time when it is within a minute of the limit', () => {
    assert.deepEqual(ratchetReport(tests(9 * 60 + 10)), {
      level: 'notice',
      text: 'The tests took 9.2 minutes, within the limit of 10 minutes in .github/test-time.json.',
    });
  });

  it('names what it measured and the file of its limit', () => {
    const report = ratchetReport({
      what: 'The release, from the merge to npm,',
      seconds: 25 * 60,
      limitMinutes: 20,
      file: '.github/release-time.json',
    });

    assert.equal(
      report.text,
      'The release, from the merge to npm, took 25.0 minutes, over the limit of 20 minutes in .github/release-time.json.',
    );
  });
});
