import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { releaseSeconds } from '../.github/scripts/release-time-rules.mts';

// What `npm view confection time --json` gives: the times of the package, then one per version.
const TIMES = {
  created: '2012-12-01T16:49:15.384Z',
  modified: '2026-12-20T01:12:40.000Z',
  '0.1.1': '2012-12-04T20:15:30.399Z',
  '0.2.0': '2026-12-20T01:12:39.500Z',
};

describe('releaseSeconds', () => {
  it('is the time from the merge commit to the time npm gives for the version', () => {
    assert.equal(releaseSeconds({ version: '0.2.0', mergedAt: '2026-12-20T01:00:00Z', times: TIMES }), 759.5);
  });

  it('reads a merge time that git writes with the offset of its time zone', () => {
    assert.equal(releaseSeconds({ version: '0.2.0', mergedAt: '2026-12-19T18:00:00-07:00', times: TIMES }), 759.5);
  });

  it('is null when npm does not list the version', () => {
    assert.equal(releaseSeconds({ version: '0.3.0', mergedAt: '2026-12-20T01:00:00Z', times: TIMES }), null);
  });

  it('never takes the times of the package for a version', () => {
    assert.equal(releaseSeconds({ version: 'modified', mergedAt: '2026-12-20T01:00:00Z', times: TIMES }), null);
  });

  it('stops on a time npm gave before the merge', () => {
    assert.throws(
      () => releaseSeconds({ version: '0.1.1', mergedAt: '2026-12-20T01:00:00Z', times: TIMES }),
      /before the merge/u,
    );
  });
});
