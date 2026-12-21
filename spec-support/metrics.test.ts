import { describe, expect, it } from 'vitest';
import { listedSuites, nextMetrics } from './metrics.ts';
import type { Measured, Metrics } from './metrics.ts';

const floors = { lines: 99.25, functions: 99.35, statements: 97.9, branches: 92.7 };
const recorded: Metrics = {
  coverage: { builder: floors, elements: { lines: 99.7, functions: 99.4, statements: 99, branches: 91.8 } },
  testDefinitions: { 'test:units': 900 },
  vulnerabilities: 0,
  scorecard: 7,
  release: { version: '0.2.15', minutes: 18.5 },
  elsewhere: { testTime: '.github/test-time.json' },
};
const measured = (change: Partial<Measured> = {}): Measured => ({
  coverage: { builder: { lines: 99.27, functions: 99.37, statements: 97.97, branches: 92.79 }, elements: recorded.coverage.elements },
  testDefinitions: { 'test:units': 909 },
  vulnerabilities: 0,
  scorecard: 7,
  release: null,
  ...change,
});

describe('the next metrics', () => {
  it('record the time of the latest release as measured, and warn of one over its limit without failing, as it is already published', () => {
    const next = nextMetrics(recorded, measured({ release: { version: '0.2.16', minutes: 12.25, limitMinutes: 20 } }));
    expect(next.metrics.release).toEqual({ version: '0.2.16', minutes: 12.25 });
    expect(next.warnings).toEqual([]);
    const slow = nextMetrics(recorded, measured({ release: { version: '0.2.17', minutes: 25.5, limitMinutes: 20 } }));
    expect(slow.metrics.release).toEqual({ version: '0.2.17', minutes: 25.5 });
    expect(slow.worse).toEqual([]);
    expect(slow.warnings).toEqual(['release time of 0.2.17: 25.5 minutes, over the limit of 20 in .github/release-time.json']);
  });

  it('keep the recorded release time when it was not measured, as the check in CI does not fetch it', () => {
    const next = nextMetrics(recorded, measured());
    expect(next.metrics.release).toEqual(recorded.release);
    expect(next.worse).toEqual([]);
  });

  it('record a higher Scorecard score, and name a lower one without recording it', () => {
    expect(nextMetrics(recorded, measured({ scorecard: 7.4 })).metrics.scorecard).toBe(7.4);
    const lower = nextMetrics(recorded, measured({ scorecard: 6.8 }));
    expect(lower.metrics.scorecard).toBe(7);
    expect(lower.worse).toEqual(['OpenSSF Scorecard: 6.8, below 7']);
  });

  it('keep the recorded Scorecard score when it was not measured, as the check in CI does not fetch it', () => {
    const next = nextMetrics(recorded, measured({ scorecard: null }));
    expect(next.metrics.scorecard).toBe(7);
    expect(next.worse).toEqual([]);
  });

  it('raise a coverage floor to the measured value, cut to two decimals', () => {
    const next = nextMetrics(recorded, measured({ coverage: { builder: { ...floors, lines: 99.278 }, elements: recorded.coverage.elements } }));
    expect(next.metrics.coverage.builder.lines).toBe(99.27);
    expect(next.worse).toEqual([]);
  });

  it('never lower a coverage floor, and name the coverage that fell below it', () => {
    const next = nextMetrics(recorded, measured({ coverage: { builder: { ...floors, branches: 92.5 }, elements: recorded.coverage.elements } }));
    expect(next.metrics.coverage.builder.branches).toBe(92.7);
    expect(next.worse).toEqual(['coverage of builder, branches: 92.5, below the floor of 92.7']);
  });

  it('record the test definitions as measured, fewer or more', () => {
    expect(nextMetrics(recorded, measured({ testDefinitions: { 'test:units': 850 } })).metrics.testDefinitions).toEqual({ 'test:units': 850 });
  });

  it('name a vulnerability count above the recorded one', () => {
    const next = nextMetrics(recorded, measured({ vulnerabilities: 2 }));
    expect(next.worse).toEqual(['vulnerabilities: 2, more than 0']);
    expect(next.metrics.vulnerabilities).toBe(0);
  });

  it('record fewer vulnerabilities', () => {
    expect(nextMetrics({ ...recorded, vulnerabilities: 3 }, measured()).metrics.vulnerabilities).toBe(0);
  });

  it('keep what is tracked elsewhere', () => {
    expect(nextMetrics(recorded, measured()).metrics.elsewhere).toEqual(recorded.elsewhere);
  });

  it('do not change the recorded metrics given', () => {
    const before = structuredClone(recorded);
    nextMetrics(recorded, measured({ vulnerabilities: 1 }));
    expect(recorded).toEqual(before);
  });
});

describe('the suites whose tests are counted', () => {
  const scripts = {
    test: 'npm run -s build:before && node spec-support/side-by-side.ts check test:units test:frameworks && node spec-support/side-by-side.ts test:packaging',
    check: 'tsc -p builder',
    'test:units': 'vitest run',
    'test:frameworks': "vitest run --config vitest.frameworks.config.ts --project '!match-font'",
    'test:packaging': 'node library-tests/run.ts',
  };

  it('list each vitest suite of npm test with the arguments of its script', () => {
    expect(listedSuites(scripts)).toEqual({
      'test:units': 'list --json',
      'test:frameworks': "list --json --config vitest.frameworks.config.ts --project '!match-font'",
    });
  });

  it('list nothing when there is no test script', () => {
    expect(listedSuites({})).toEqual({});
  });
});
