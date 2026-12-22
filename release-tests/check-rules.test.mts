import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { checksVerdict } from '../.github/scripts/check-rules.mts';
import type { Check } from '../.github/scripts/check-rules.mts';

const SINCE = '2026-12-21T18:00:00Z';
const BEFORE = '2026-12-21T17:00:00Z';
const AFTER = '2026-12-21T18:05:00Z';
const run = (id: number): string => `https://github.com/o/r/actions/runs/${id}/job/9`;
const check = (bucket: string, startedAt: string, link = run(111)): Check => ({ name: `check ${bucket}`, bucket, startedAt, link });

describe('checksVerdict', () => {
  it('passes when every check passed or was skipped', () => {
    assert.deepEqual(checksVerdict([check('pass', AFTER), check('skipping', AFTER)], SINCE, false), { verdict: 'pass' });
  });

  it('waits while no check has reported', () => {
    assert.deepEqual(checksVerdict([], SINCE, false), { verdict: 'wait' });
  });

  it('waits while a check is pending', () => {
    assert.deepEqual(checksVerdict([check('pass', AFTER), check('pending', AFTER)], SINCE, false), { verdict: 'wait' });
  });

  it.each(['fail', 'cancel'])('fails on a check of this turn that ended with "%s"', (bucket) => {
    assert.deepEqual(checksVerdict([check(bucket, AFTER), check('pass', AFTER)], SINCE, false), { verdict: 'failed', names: [`check ${bucket}`] });
  });

  it('runs again, once each, the runs whose checks failed or were cancelled before this turn', () => {
    const checks = [check('fail', BEFORE), check('cancel', BEFORE), check('fail', BEFORE, run(222))];
    assert.deepEqual(checksVerdict(checks, SINCE, false), { verdict: 'rerun', runs: ['111', '222'] });
  });

  it('waits for the new result once the runs were started again', () => {
    assert.deepEqual(checksVerdict([check('fail', BEFORE)], SINCE, true), { verdict: 'wait' });
  });

  it('fails when a check fails in this turn while an old failure is there too', () => {
    const checks = [check('fail', BEFORE), { ...check('fail', AFTER), name: 'new' }];
    assert.deepEqual(checksVerdict(checks, SINCE, false), { verdict: 'failed', names: ['new'] });
  });

  it('fails on an old failure that is no workflow run it can start again', () => {
    assert.deepEqual(checksVerdict([check('fail', BEFORE, 'https://example.com/5')], SINCE, false), { verdict: 'failed', names: ['check fail'] });
  });

  it('fails on a check without a readable start time', () => {
    assert.deepEqual(checksVerdict([check('fail', '')], SINCE, false), { verdict: 'failed', names: ['check fail'] });
  });
});
