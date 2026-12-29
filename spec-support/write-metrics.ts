// Measures the health numbers and records them in metrics.json (metrics.ts says what it holds). Run the coverage of the builder and of the elements
// first (`npm run -s test:coverage` and `npm run -s test:elements:coverage`), because this reads their summaries.
//
// `node spec-support/write-metrics.ts` writes the file. With `--check` it writes nothing and fetches neither the OpenSSF Scorecard score nor the time
// of the latest release on npm, which are measured on main and which no pull request changes. The release time needs the tags (`git fetch --tags`). Either way it fails when
// coverage is below its floor or another number got worse than the file says. When the Scorecard service fails, the recorded score is kept and a
// warning says so (scorecard.ts).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { releaseSeconds } from './release-time.ts';
import { scoreOf } from './scorecard.ts';
import { metricsSchema, nextMetrics } from './metrics.ts';
import type { Coverage, Measured, MeasuredRelease } from './metrics.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'metrics.json');
const SUMMARIES = { builder: 'coverage/builder/coverage-summary.json', elements: 'coverage/elements/coverage-summary.json' } as const;

const pct = z.object({ pct: z.number() });
const summarySchema = z.object({ total: z.object({ lines: pct, functions: pct, statements: pct, branches: pct }) });
const auditSchema = z.object({ metadata: z.object({ vulnerabilities: z.object({ total: z.number().int().min(0) }) }) });
// https://registry.npmjs.org/<package> gives the time of each version and the version tagged latest.
const registrySchema = z.object({ 'dist-tags': z.object({ latest: z.string() }), time: z.record(z.string(), z.string()) });
const pipelineSchema = z.object({ releaseTimeMinutes: z.number().positive() });
// Written here, not read from package.json: nothing that comes from a file goes into an address this script fetches.
const SCORECARD = 'https://api.securityscorecards.dev/projects/github.com/BlueRival/confection';
const REGISTRY = 'https://registry.npmjs.org/confection';
const CHECK = process.argv.includes('--check');

function readCoverage(file: string): Coverage {
  const at = path.join(ROOT, file);
  if (!fs.existsSync(at)) {
    throw new Error(`${file} is missing: run the coverage first (see the top of write-metrics.ts).`);
  }
  const { total } = summarySchema.parse(JSON.parse(fs.readFileSync(at, 'utf8')));
  return { lines: total.lines.pct, functions: total.functions.pct, statements: total.statements.pct, branches: total.branches.pct };
}

/** Open vulnerabilities in every lock file of the repository, by npm audit. */
function countVulnerabilities(): number {
  const locks = execFileSync('git', ['ls-files', '*package-lock.json'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  let total = 0;
  for (const lock of locks) {
    // npm audit exits with 1 when it finds a vulnerability; the count is in its report either way.
    const report = execFileSync('sh', ['-c', 'npm audit --package-lock-only --json || true'], {
      cwd: path.join(ROOT, path.dirname(lock)),
      encoding: 'utf8',
    });
    total += auditSchema.parse(JSON.parse(report)).metadata.vulnerabilities.total;
  }
  return total;
}

/** How long the latest release on npm took from its merge commit, the tagged commit, to npm, against the limit in .github/pipeline.json. */
async function fetchRelease(): Promise<MeasuredRelease> {
  const response = await fetch(REGISTRY);
  if (!response.ok) {
    throw new Error(`The npm registry answered ${String(response.status)}.`);
  }
  const registry = registrySchema.parse(await response.json());
  const version = registry['dist-tags'].latest;
  const mergedAt = execFileSync('git', ['log', '-1', '--format=%cI', `v${version}`], { cwd: ROOT, encoding: 'utf8' }).trim();
  const seconds = releaseSeconds({ version, mergedAt, times: registry.time });
  if (seconds === null) {
    throw new Error(`npm gives no time for ${version}, the version it tags latest.`);
  }
  const { releaseTimeMinutes: limitMinutes } = pipelineSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, '.github/pipeline.json'), 'utf8')));
  return { version, minutes: Math.round(seconds / 6) / 10, limitMinutes };
}

/** The numbers, and the notes on those that could not be measured. A Scorecard service that fails gives a note, and the recorded score is kept. */
async function measure(): Promise<{ readonly measured: Measured; readonly notes: readonly string[] }> {
  const scored = CHECK ? { score: null, note: null } : await scoreOf(() => fetch(SCORECARD));
  const measured = {
    coverage: { builder: readCoverage(SUMMARIES.builder), elements: readCoverage(SUMMARIES.elements) },
    vulnerabilities: countVulnerabilities(),
    scorecard: scored.score,
    release: CHECK ? null : await fetchRelease(),
  };
  return { measured, notes: scored.note === null ? [] : [scored.note] };
}

const recorded = metricsSchema.parse(JSON.parse(fs.readFileSync(FILE, 'utf8')));
const { measured, notes } = await measure();
const { metrics, worse, warnings } = nextMetrics(recorded, measured);
if (!CHECK) {
  fs.writeFileSync(FILE, `${JSON.stringify(metrics, null, 2)}\n`);
}
for (const line of [...notes, ...warnings]) {
  console.warn(`Warning: ${line}`);
}
for (const line of worse) {
  console.error(`Worse than allowed: ${line}`);
}
console.log(`Coverage and ${String(metrics.vulnerabilities)} vulnerabilities checked.`);
process.exitCode = worse.length > 0 ? 1 : 0;
