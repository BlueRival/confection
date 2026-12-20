// The short report of a screen reader run, written from the results of the JSON reporter of Vitest (its type JsonTestResults). Only the fields the
// report reads are checked.
import path from 'node:path';
import { z } from 'zod';

const resultsSchema = z.object({
  testResults: z.array(
    z.object({
      name: z.string(),
      status: z.string(),
      message: z.string(),
      assertionResults: z.array(z.object({ fullName: z.string(), status: z.string(), failureMessages: z.array(z.string()).nullable() })),
    }),
  ),
});

/** What the report says about the run itself. */
export interface Run {
  readonly commit: string;
  readonly startedAt: Date;
  readonly seconds: number;
}

const SHOWN = 20;
const firstLine = (text: string): string => text.split('\n')[0]?.trim() ?? '';
const fileName = (name: string): string => path.join(path.basename(path.dirname(name)), path.basename(name));

// A list of at most SHOWN lines under a heading, with how many more there are. No heading for an empty list.
function section(heading: string, lines: readonly string[]): string[] {
  if (lines.length === 0) {
    return [];
  }
  const more = lines.length > SHOWN ? ['', `And ${lines.length - SHOWN} more.`] : [];
  return ['', `## ${heading}`, '', ...lines.slice(0, SHOWN).map((line) => `- ${line}`), ...more];
}

/** The report in Markdown: when, which commit, the result and the counts, then each failed test and each file that could not run. */
export function writeReport<Json>(json: Json, run: Run): string {
  const files = resultsSchema.parse(json).testResults;
  const tests = files.flatMap((file) => file.assertionResults);
  const count = (status: string): number => tests.filter((test) => test.status === status).length;
  const [passed, failed] = [count('passed'), count('failed')];
  const broken = files.filter((file) => file.message !== '');
  const result = passed > 0 && failed === 0 && broken.length === 0 ? 'Passed' : 'Failed';
  const when = `${run.startedAt.toISOString().slice(0, 16).replace('T', ' ')} UTC`;
  return [
    `# Screen reader run, ${when}`,
    `Commit ${run.commit}, ${Math.round(run.seconds)} seconds.`,
    `${result}: ${passed} of ${tests.length} tests passed, ${failed} failed, ${tests.length - passed - failed} skipped.`,
    ...section(
      'Failed tests',
      tests.filter((test) => test.status === 'failed').map((test) => `${test.fullName}: ${firstLine(test.failureMessages?.[0] ?? '')}`),
    ),
    ...section(
      'Files that could not run',
      broken.map((file) => `${fileName(file.name)}: ${firstLine(file.message)}`),
    ),
    '',
  ].join('\n');
}
