// The health numbers of the project, in metrics.json: the coverage floors, the tests of each suite as written and the open vulnerabilities. A test
// written once over a table of cases counts once, so the count can be lower than the number of tests a run reports. The floors only go up, and
// the vitest configs read them from that file. The OpenSSF Scorecard score is held the same way. `npm run -s metrics:write` measures and writes them (write-metrics.ts). `elsewhere` says where each
// other number is kept, or why it is not measured yet.
import { z } from 'zod';

const percent = z.number().min(0).max(100);
const coverageSchema = z.strictObject({ lines: percent, functions: percent, statements: percent, branches: percent });
const countsSchema = z.record(z.string().regex(/^test:[a-z:-]+$/), z.number().int().min(0));

export const metricsSchema = z.strictObject({
  coverage: z.strictObject({ builder: coverageSchema, elements: coverageSchema }),
  testDefinitions: countsSchema,
  vulnerabilities: z.number().int().min(0),
  /** The OpenSSF Scorecard score of the repository, from 0 to 10. */
  scorecard: z.number().min(0).max(10),
  elsewhere: z.record(z.string(), z.string()),
});

/** The numbers of metrics.json. */
export type Metrics = z.infer<typeof metricsSchema>;
export type Coverage = z.infer<typeof coverageSchema>;
/** The numbers of one measurement. The Scorecard score is null when it was not fetched, as in the check that CI runs. */
export type Measured = Omit<Metrics, 'elsewhere' | 'scorecard'> & { readonly scorecard: number | null };

export interface NextMetrics {
  readonly metrics: Metrics;
  /** Each number that got worse than the recorded one, in words. Empty when none did. */
  readonly worse: readonly string[];
}

const KINDS = ['lines', 'functions', 'statements', 'branches'] as const;
const PARTS = ['builder', 'elements'] as const;
const cut = (value: number): number => Math.floor(value * 100) / 100;

function nextCoverage(floor: Coverage, now: Coverage, part: string, worse: string[]): Coverage {
  const next = { ...floor };
  for (const kind of KINDS) {
    if (now[kind] < floor[kind]) {
      worse.push(`coverage of ${part}, ${kind}: ${String(now[kind])}, below the floor of ${String(floor[kind])}`);
    }
    next[kind] = Math.max(floor[kind], cut(now[kind]));
  }
  return next;
}

/** The metrics to record after a measurement: the floors move up, the counts are taken as measured, and what got worse is named and not recorded. */
export function nextMetrics(recorded: Metrics, measured: Measured): NextMetrics {
  const worse: string[] = [];
  const [builder, elements] = PARTS.map((part) => nextCoverage(recorded.coverage[part], measured.coverage[part], part, worse));
  if (measured.vulnerabilities > recorded.vulnerabilities) {
    worse.push(`vulnerabilities: ${String(measured.vulnerabilities)}, more than ${String(recorded.vulnerabilities)}`);
  }
  const scorecard = measured.scorecard ?? recorded.scorecard;
  if (scorecard < recorded.scorecard) {
    worse.push(`OpenSSF Scorecard: ${String(scorecard)}, below ${String(recorded.scorecard)}`);
  }
  const metrics: Metrics = {
    coverage: { builder: builder ?? recorded.coverage.builder, elements: elements ?? recorded.coverage.elements },
    testDefinitions: { ...measured.testDefinitions },
    vulnerabilities: Math.min(recorded.vulnerabilities, measured.vulnerabilities),
    scorecard: Math.max(recorded.scorecard, scorecard),
    elsewhere: { ...recorded.elsewhere },
  };
  return { metrics, worse };
}

/**
 * The vitest suites that `npm test` runs, by npm script, each with the arguments that list its tests in place of running them. A suite that is not a
 * vitest run, such as the type check, has no tests to count.
 */
export function listedSuites(scripts: Readonly<Record<string, string>>): Record<string, string> {
  const names = (scripts['test'] ?? '').match(/test:[a-z:-]+/g) ?? [];
  const suites: Record<string, string> = {};
  for (const name of names) {
    const script = scripts[name] ?? '';
    if (script.startsWith('vitest run')) {
      suites[name] = `list --json${script.slice('vitest run'.length)}`;
    }
  }
  return suites;
}
