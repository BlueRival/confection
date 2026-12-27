import { describe, expect, it } from 'vitest';
import { COVERAGE_FLOORS, nextMetrics } from './metrics.ts';
import type { Measured, Metrics } from './metrics.ts';

const before = { lines: 99.25, functions: 99.35, statements: 97.9, branches: 92.7 };
const recorded: Metrics = {
  coverage: { builder: before, elements: { lines: 99.7, functions: 99.4, statements: 99, branches: 91.8 } },
  vulnerabilities: 0,
  scorecard: 7,
  release: { version: '0.2.15', minutes: 18.5 },
  elsewhere: { testTime: '.github/pipeline.json' },
};
const measured = (change: Partial<Measured> = {}): Measured => ({
  coverage: { builder: { lines: 99.27, functions: 99.37, statements: 97.97, branches: 92.79 }, elements: recorded.coverage.elements },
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
    expect(slow.warnings).toEqual(['release time of 0.2.17: 25.5 minutes, over the limit of 20 in .github/pipeline.json']);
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

  it('record the coverage as measured, lower than before too, while it is at the floor of 90 percent or above', () => {
    const coverage = { builder: { ...before, lines: 95 }, elements: COVERAGE_FLOORS };
    const next = nextMetrics(recorded, measured({ coverage }));
    expect(next.metrics.coverage).toEqual(coverage);
    expect(next.worse).toEqual([]);
  });

  it('name each kind of coverage below the floor', () => {
    const coverage = { builder: { ...before, branches: 89.99 }, elements: { ...before, lines: 42 } };
    expect(nextMetrics(recorded, measured({ coverage })).worse).toEqual([
      'coverage of builder, branches: 89.99, below the floor of 90',
      'coverage of elements, lines: 42, below the floor of 90',
    ]);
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
    const copy = structuredClone(recorded);
    nextMetrics(recorded, measured({ vulnerabilities: 1 }));
    expect(recorded).toEqual(copy);
  });
});
