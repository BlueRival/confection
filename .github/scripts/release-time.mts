// Writes how long a release took, from its merge commit to npm, into the summary of the run,
// with a warning or a notice against the limit of .github/release-time.json. It runs after
// npm shows the version and never fails the release: the package is already published.
// VERSION is the version released, MERGED_AT the committer date of its merge commit, and
// TIMES what `npm view <package> time --json` gives. See release-time-rules.mts.

import { appendFileSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { parseWith } from './parse.mts';
import { type RatchetReport, ratchetReport } from './ratchet.mts';
import { releaseSeconds } from './release-time-rules.mts';

const LIMIT_FILE = '.github/release-time.json';
const MAX_TEXT = 1000;
const MAX_INPUT = 1_000_000;
const MAX_LIMIT_MINUTES = 600;

const environmentSchema = z.object({
  VERSION: z.string().max(MAX_TEXT),
  MERGED_AT: z.iso.datetime({ offset: true }),
  TIMES: z.string().max(MAX_INPUT),
});

const timesSchema = z.record(z.string().max(MAX_TEXT), z.iso.datetime());

const limitSchema = z.object({
  limitMinutes: z.number().int().min(1).max(MAX_LIMIT_MINUTES),
});

function report(): RatchetReport {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    {
      VERSION: process.env['VERSION'],
      MERGED_AT: process.env['MERGED_AT'],
      TIMES: process.env['TIMES'],
    },
    'VERSION, MERGED_AT or TIMES is not valid',
  );
  const times = parseWith(timesSchema, JSON.parse(input.TIMES), 'TIMES is not the times npm gives');
  const { limitMinutes } = parseWith(limitSchema, JSON.parse(readFileSync(LIMIT_FILE, 'utf8')), `${LIMIT_FILE} is not valid`);
  const seconds = releaseSeconds({ version: input.VERSION, mergedAt: input.MERGED_AT, times });
  if (seconds === null) {
    return { level: 'warning', text: `npm does not list a time for ${input.VERSION}, so the release time was not measured.` };
  }
  return ratchetReport({ what: 'The release, from the merge to npm,', seconds, limitMinutes, file: LIMIT_FILE });
}

try {
  const { level, text } = report();
  console.log(`::${level}::${text}`);
  const summary = process.env['GITHUB_STEP_SUMMARY'];
  if (summary !== undefined) {
    appendFileSync(summary, `### Release time\n\n${text}\n`);
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  // A fault here never fails the release: the package is already published.
  console.log(`::warning::The release time was not measured: ${caught.message}`);
}
