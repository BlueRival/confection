// The health numbers of the project, in metrics.json: the coverage, the open vulnerabilities, the OpenSSF Scorecard score and the time of the latest
// release. `npm run -s metrics:write` measures and writes them (write-metrics.ts). Coverage has a floor: any share from 90 percent up is fine, and a
// lower one than before too. The vulnerabilities and the Scorecard score only hold or improve. `elsewhere` says where each other number is kept, or why
// it is not measured yet.
import { z } from 'zod';

const percent = z.number().min(0).max(100);
const coverageSchema = z.strictObject({ lines: percent, functions: percent, statements: percent, branches: percent });
const releaseSchema = z.strictObject({ version: z.string().regex(/^\d+\.\d+\.\d+$/u), minutes: z.number().min(0) });

export const metricsSchema = z.strictObject({
  coverage: z.strictObject({ builder: coverageSchema, elements: coverageSchema }),
  vulnerabilities: z.number().int().min(0),
  /** The OpenSSF Scorecard score of the repository, from 0 to 10. */
  scorecard: z.number().min(0).max(10),
  /** The minutes from the merge of the latest release on npm to its publication. */
  release: releaseSchema,
  elsewhere: z.record(z.string(), z.string()),
});

/** The numbers of metrics.json. */
export type Metrics = z.infer<typeof metricsSchema>;
export type Coverage = z.infer<typeof coverageSchema>;
export type Release = z.infer<typeof releaseSchema>;
/** A measured release, with the limit in .github/pipeline.json it is held to. */
export type MeasuredRelease = Release & { readonly limitMinutes: number };
/** The numbers of one measurement. The Scorecard score and the release are null when they were not fetched, as in the check that CI runs. */
export type Measured = Omit<Metrics, 'elsewhere' | 'scorecard' | 'release'> & {
  readonly scorecard: number | null;
  readonly release: MeasuredRelease | null;
};

export interface NextMetrics {
  readonly metrics: Metrics;
  /** Each number that is worse than it may be, in words. Empty when none is. */
  readonly worse: readonly string[];
  /** What is worth knowing but no change can fix, such as a published release that took longer than its limit. */
  readonly warnings: readonly string[];
}

/** The lowest share of each kind of coverage, in percent. The tests fail below it (vitest.config.ts and vitest.spec.config.ts). */
const FLOOR = 90;
export const COVERAGE_FLOORS: Coverage = { lines: FLOOR, functions: FLOOR, statements: FLOOR, branches: FLOOR };

const KINDS = ['lines', 'functions', 'statements', 'branches'] as const;
const PARTS = ['builder', 'elements'] as const;

const belowFloor = (now: Coverage, part: string): string[] =>
  KINDS.filter((kind) => now[kind] < FLOOR).map((kind) => `coverage of ${part}, ${kind}: ${String(now[kind])}, below the floor of ${String(FLOOR)}`);

function nextRelease(recorded: Release, measured: MeasuredRelease | null, warnings: string[]): Release {
  if (measured === null) {
    return recorded;
  }
  const { version, minutes, limitMinutes } = measured;
  if (minutes > limitMinutes) {
    warnings.push(`release time of ${version}: ${String(minutes)} minutes, over the limit of ${String(limitMinutes)} in .github/pipeline.json`);
  }
  return { version, minutes };
}

/** The metrics to record after a measurement: the coverage as measured, and the other numbers unless they got worse. What is worse is named. */
export function nextMetrics(recorded: Metrics, measured: Measured): NextMetrics {
  const worse = PARTS.flatMap((part) => belowFloor(measured.coverage[part], part));
  const warnings: string[] = [];
  if (measured.vulnerabilities > recorded.vulnerabilities) {
    worse.push(`vulnerabilities: ${String(measured.vulnerabilities)}, more than ${String(recorded.vulnerabilities)}`);
  }
  const scorecard = measured.scorecard ?? recorded.scorecard;
  if (scorecard < recorded.scorecard) {
    worse.push(`OpenSSF Scorecard: ${String(scorecard)}, below ${String(recorded.scorecard)}`);
  }
  const metrics: Metrics = {
    coverage: { builder: { ...measured.coverage.builder }, elements: { ...measured.coverage.elements } },
    vulnerabilities: Math.min(recorded.vulnerabilities, measured.vulnerabilities),
    scorecard: Math.max(recorded.scorecard, scorecard),
    release: nextRelease(recorded.release, measured.release, warnings),
    elsewhere: { ...recorded.elsewhere },
  };
  return { metrics, worse, warnings };
}
