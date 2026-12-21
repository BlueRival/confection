// Prints "rerun: <why>" when a release failed only because it waited for the version below it,
// and "stop: <why>" otherwise. FAILED is a JSON list of the names of the jobs that failed in
// its latest attempt. See waitedForOrder in rerun-rules.mts.

import { z } from 'zod';
import { parseWith } from './parse.mts';
import { waitedForOrder } from './rerun-rules.mts';

const MAX_TEXT = 1000;
const MAX_JOBS = 256;
const MAX_INPUT = 1_000_000;

const environmentSchema = z.object({ FAILED: z.string().max(MAX_INPUT) });

const failedSchema = z.array(z.string().max(MAX_TEXT)).max(MAX_JOBS);

try {
  const input = parseWith(
    environmentSchema,
    // Only this variable, read by name: the rest of the environment may hold secrets.
    { FAILED: process.env['FAILED'] },
    'FAILED is not valid',
  );
  const failed = parseWith(failedSchema, JSON.parse(input.FAILED), 'FAILED is not a list of job names');
  console.log(waitedForOrder(failed) ? 'rerun: it waited for the version below' : 'stop: it failed for another reason');
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
