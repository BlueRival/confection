import { describe, expect, it } from 'vitest';
import { writeReport } from './report.ts';

const test = (fullName: string, status: string, failureMessages: string[] | null = null) => ({ fullName, status, failureMessages });
const file = (status: string, assertionResults: ReturnType<typeof test>[], message = '') => ({
  name: '/repo/screen-reader-tests/screen-reader.test.ts',
  status,
  message,
  assertionResults,
});
const results = (testResults: ReturnType<typeof file>[]) => ({ testResults });
const RUN = { commit: 'abc1234', startedAt: new Date('2026-12-16T18:00:00Z'), seconds: 312.4 };

describe('the report of a screen reader run', () => {
  it('says when, which commit, the result and the counts', () => {
    const report = writeReport(results([file('passed', [test('a', 'passed'), test('b', 'passed'), test('c', 'skipped')])]), RUN);
    expect(report.split('\n').slice(0, 4)).toEqual([
      '# Screen reader run, 2026-12-16 18:00 UTC',
      'Commit abc1234, 312 seconds.',
      'Passed: 2 of 3 tests passed, 0 failed, 1 skipped.',
      '',
    ]);
  });

  it('lists each failed test with the first line of its message', () => {
    const report = writeReport(
      results([file('failed', [test('cf-select: basic says its name', 'failed', ['AssertionError: expected "" to be "Fruit"\n    at line 4'])])]),
      RUN,
    );
    expect(report).toContain('Failed: 0 of 1 tests passed, 1 failed, 0 skipped.');
    expect(report).toContain('## Failed tests\n\n- cf-select: basic says its name: AssertionError: expected "" to be "Fruit"');
    expect(report).not.toContain('at line 4');
  });

  it('says why a file could not run, which no test of it reports', () => {
    const report = writeReport(results([file('failed', [], 'Error: Docker is not running\n  stack')]), RUN);
    expect(report).toContain('Failed: 0 of 0 tests passed');
    expect(report).toContain('## Files that could not run\n\n- screen-reader-tests/screen-reader.test.ts: Error: Docker is not running');
  });

  it('says a run with no results failed', () => {
    expect(writeReport(results([]), RUN)).toContain('Failed: 0 of 0 tests passed');
  });

  it('keeps the list short: the first 20 failures and how many more there are', () => {
    const failed = Array.from({ length: 23 }, (_, i) => test(`t${i}`, 'failed', [`m${i}`]));
    const report = writeReport(results([file('failed', failed)]), RUN);
    expect(report).toContain('- t19: m19');
    expect(report).not.toContain('- t20');
    expect(report).toContain('And 3 more.');
  });

  it('rejects results that are not those of the JSON reporter', () => {
    expect(() => writeReport({ testResults: [{ name: 1 }] }, RUN)).toThrow();
  });
});
