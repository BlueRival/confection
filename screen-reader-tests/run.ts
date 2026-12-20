// One whole screen reader run, for a run on demand or on a schedule (npm run -s test:screen-reader:report): it builds the library, runs the screen
// reader tests in their containers, and writes a short report to .screen-reader/reports, named by the time the run started. It prints the report and
// ends with the status of the tests, so a scheduler sees a failure.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import type { JsonValue } from '../builder/pipeline/schemas.ts';
import { writeReport } from './report.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const REPORTS = path.join(ROOT, '.screen-reader', 'reports');

const run = (command: string, args: readonly string[]): number => spawnSync(command, args, { cwd: ROOT, stdio: 'inherit' }).status ?? 1;
const readJson = (file: string): JsonValue => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { testResults: [] });

function main(): number {
  const startedAt = new Date();
  const stamp = startedAt.toISOString().slice(0, 16).replaceAll(':', '-');
  const commit = spawnSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).stdout.trim();
  fs.mkdirSync(REPORTS, { recursive: true });
  const results = path.join(REPORTS, `${stamp}.json`);
  const built = run('npm', ['run', '-s', 'build:all']) === 0;
  const status = built
    ? run(path.join(ROOT, 'node_modules', '.bin', 'vitest'), [
        'run',
        '--config',
        'vitest.screen-reader.config.ts',
        '--reporter=default',
        '--reporter=json',
        `--outputFile.json=${results}`,
      ])
    : 1;
  const seconds = (Date.now() - startedAt.getTime()) / 1000;
  const report = built
    ? writeReport(readJson(results), { commit, startedAt, seconds })
    : `# Screen reader run, ${stamp}\nCommit ${commit}. Failed: the build failed.\n`;
  fs.writeFileSync(path.join(REPORTS, `${stamp}.md`), report);
  process.stdout.write(`\n${report}`);
  return status;
}

process.exitCode = main();
