// Writes how long a CI run took into the summary of the run, and a warning or a notice with
// the limit of .github/test-time.json. JOBS is a JSON list of the completed jobs of the run,
// each with its name and GitHub's times of it. See test-time-rules.mts and ratchet.mts.

import { appendFileSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { parseWith } from './parse.mts';
import { ratchetReport } from './ratchet.mts';
import { LIMIT_FILE, testTime } from './test-time-rules.mts';

const MAX_TEXT = 1000;
const MAX_JOBS = 256;
const MAX_INPUT = 1_000_000;
const MAX_LIMIT_MINUTES = 600;

const environmentSchema = z.object({
  JOBS: z.string().max(MAX_INPUT),
  GITHUB_STEP_SUMMARY: z.string().max(MAX_TEXT).optional(),
});

const jobsSchema = z
  .array(
    z.object({
      name: z.string().max(MAX_TEXT),
      createdAt: z.iso.datetime(),
      startedAt: z.iso.datetime(),
      completedAt: z.iso.datetime(),
    }),
  )
  .max(MAX_JOBS);

const limitSchema = z.object({
  limitMinutes: z.number().int().min(1).max(MAX_LIMIT_MINUTES),
});

const minutes = (seconds: number): string => (seconds / 60).toFixed(1);

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    {
      JOBS: process.env['JOBS'],
      GITHUB_STEP_SUMMARY: process.env['GITHUB_STEP_SUMMARY'],
    },
    'JOBS or GITHUB_STEP_SUMMARY is not valid',
  );
  const jobs = parseWith(
    jobsSchema,
    JSON.parse(input.JOBS),
    'JOBS is not a list of jobs',
  );
  const { limitMinutes } = parseWith(
    limitSchema,
    JSON.parse(readFileSync(LIMIT_FILE, 'utf8')),
    `${LIMIT_FILE} is not valid`,
  );
  const time = testTime(jobs);
  const report = ratchetReport({ what: 'The tests', seconds: time.wallSeconds, limitMinutes, file: LIMIT_FILE });
  console.log(`::${report.level}::${report.text}`);
  if (input.GITHUB_STEP_SUMMARY !== undefined) {
    appendFileSync(
      input.GITHUB_STEP_SUMMARY,
      [
        '### Test time',
        '',
        report.text,
        '',
        `- From the first job created to the last job completed: ${minutes(time.wallSeconds)} minutes`,
        `- Time on runners, every job added up: ${minutes(time.runnerSeconds)} minutes`,
        `- Longest job: ${time.longest.name}, ${minutes(time.longest.seconds)} minutes`,
        '',
      ].join('\n'),
    );
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
