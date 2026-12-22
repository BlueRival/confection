// Prints what the required checks mean for the release queue (check-rules.mts): "pass",
// "wait", "failed: <names>" or "rerun: <run ids>". CHECKS is the JSON list that
// `gh pr checks --json name,bucket,startedAt,link` gives, SINCE the time this turn began, and
// RERUN "true" once the queue started the old failures again in this turn.

import { z } from 'zod';
import { checksVerdict } from './check-rules.mts';
import { parseWith } from './parse.mts';

const MAX_TEXT = 1000;
const MAX_CHECKS = 256;
const MAX_INPUT = 1_000_000;

const environmentSchema = z.object({
  CHECKS: z.string().max(MAX_INPUT),
  SINCE: z.iso.datetime(),
  RERUN: z.enum(['true', 'false']),
});

const text = z.string().max(MAX_TEXT);
const checksSchema = z.array(z.object({ name: text, bucket: text, startedAt: text, link: text })).max(MAX_CHECKS);

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    { CHECKS: process.env['CHECKS'], SINCE: process.env['SINCE'], RERUN: process.env['RERUN'] },
    'CHECKS, SINCE or RERUN is not valid',
  );
  const checks = parseWith(checksSchema, JSON.parse(input.CHECKS), 'CHECKS is not a list of checks');
  const result = checksVerdict(checks, input.SINCE, input.RERUN === 'true');
  if (result.verdict === 'failed') {
    console.log(`failed: ${result.names.join(', ')}`);
  } else if (result.verdict === 'rerun') {
    console.log(`rerun: ${result.runs.join(' ')}`);
  } else {
    console.log(result.verdict);
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
