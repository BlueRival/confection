// Measures the health numbers and records them in metrics.json (metrics.ts says what it holds). Run the coverage of the builder and of the elements
// first (`npm run -s test:coverage` and `npm run -s test:elements:coverage`), because this reads their summaries.
//
// `node spec-support/write-metrics.ts` writes the file. With `--check` it writes nothing and fetches neither the OpenSSF Scorecard score nor the time
// of the latest release on npm, which are measured on main and which no pull request changes. The release time needs the tags (`git fetch --tags`). Either way it fails when a number got worse than the file says.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { releaseSeconds } from '../.github/scripts/release-time-rules.mts';
import { listedSuites, metricsSchema, nextMetrics } from './metrics.ts';
import type { Coverage, Measured, MeasuredRelease } from './metrics.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'metrics.json');
const SUMMARIES = { builder: 'coverage/coverage-summary.json', elements: 'coverage/elements/coverage-summary.json' } as const;

const pct = z.object({ pct: z.number() });
const summarySchema = z.object({ total: z.object({ lines: pct, functions: pct, statements: pct, branches: pct }) });
const auditSchema = z.object({ metadata: z.object({ vulnerabilities: z.object({ total: z.number().int().min(0) }) }) });
const listSchema = z.array(z.unknown());
const scriptsSchema = z.object({ scripts: z.record(z.string(), z.string()) });
const repositorySchema = z.object({ repository: z.object({ url: z.string().regex(/github\.com\/[\w.-]+\/[\w.-]+?(?:\.git)?$/u) }) });
// https://api.securityscorecards.dev/ gives the latest score of a public repository as { score, checks, ... }.
const scorecardSchema = z.object({ score: z.number().min(0).max(10) });
// https://registry.npmjs.org/<package> gives the time of each version and the version tagged latest.
const registrySchema = z.object({ 'dist-tags': z.object({ latest: z.string() }), time: z.record(z.string(), z.string()) });
const limitSchema = z.object({ limitMinutes: z.number().positive() });
const packageSchema = z.object({ name: z.string().regex(/^[a-z0-9-]+$/u) });
const CHECK = process.argv.includes('--check');

function readCoverage(file: string): Coverage {
  const at = path.join(ROOT, file);
  if (!fs.existsSync(at)) {
    throw new Error(`${file} is missing: run the coverage first (see the top of write-metrics.ts).`);
  }
  const { total } = summarySchema.parse(JSON.parse(fs.readFileSync(at, 'utf8')));
  return { lines: total.lines.pct, functions: total.functions.pct, statements: total.statements.pct, branches: total.branches.pct };
}

function countTests(): Record<string, number> {
  const { scripts } = scriptsSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
  const counts: Record<string, number> = {};
  for (const [name, args] of Object.entries(listedSuites(scripts))) {
    const listed = execFileSync('sh', ['-c', `node_modules/.bin/vitest ${args}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    counts[name] = listSchema.parse(JSON.parse(listed)).length;
  }
  return counts;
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

/** The latest OpenSSF Scorecard score of the repository that package.json names. */
async function fetchScorecard(): Promise<number> {
  const { repository } = repositorySchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
  const name = (/github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?$/u.exec(repository.url) ?? [])[1] ?? '';
  const response = await fetch(`https://api.securityscorecards.dev/projects/github.com/${name}`);
  if (!response.ok) {
    throw new Error(`The Scorecard API answered ${String(response.status)} for ${name}.`);
  }
  return scorecardSchema.parse(await response.json()).score;
}

/** How long the latest release on npm took from its merge commit, the tagged commit, to npm, against the limit of .github/release-time.json. */
async function fetchRelease(): Promise<MeasuredRelease> {
  const { name } = packageSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
  const response = await fetch(`https://registry.npmjs.org/${name}`);
  if (!response.ok) {
    throw new Error(`The npm registry answered ${String(response.status)} for ${name}.`);
  }
  const registry = registrySchema.parse(await response.json());
  const version = registry['dist-tags'].latest;
  const mergedAt = execFileSync('git', ['log', '-1', '--format=%cI', `v${version}`], { cwd: ROOT, encoding: 'utf8' }).trim();
  const seconds = releaseSeconds({ version, mergedAt, times: registry.time });
  if (seconds === null) {
    throw new Error(`npm gives no time for ${version}, the version it tags latest.`);
  }
  const { limitMinutes } = limitSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, '.github/release-time.json'), 'utf8')));
  return { version, minutes: Math.round(seconds / 6) / 10, limitMinutes };
}

async function measure(): Promise<Measured> {
  return {
    coverage: { builder: readCoverage(SUMMARIES.builder), elements: readCoverage(SUMMARIES.elements) },
    testDefinitions: countTests(),
    vulnerabilities: countVulnerabilities(),
    scorecard: CHECK ? null : await fetchScorecard(),
    release: CHECK ? null : await fetchRelease(),
  };
}

const recorded = metricsSchema.parse(JSON.parse(fs.readFileSync(FILE, 'utf8')));
const { metrics, worse, warnings } = nextMetrics(recorded, await measure());
if (!CHECK) {
  fs.writeFileSync(FILE, `${JSON.stringify(metrics, null, 2)}\n`);
}
for (const line of warnings) {
  console.warn(`Warning: ${line}`);
}
for (const line of worse) {
  console.error(`Worse than metrics.json: ${line}`);
}
console.log(
  `Coverage, ${String(Object.values(metrics.testDefinitions).reduce((sum, n) => sum + n, 0))} test definitions and ${String(metrics.vulnerabilities)} vulnerabilities checked.`,
);
process.exitCode = worse.length > 0 ? 1 : 0;
