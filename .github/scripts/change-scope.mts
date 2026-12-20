// Prints the change scope a pull request declares. The description comes in BODY and the
// scope for an author that cannot fill in the field comes in DEFAULT_SCOPE: both are text
// that anyone can write, so they travel in the environment and never in a command line.

import { z } from 'zod';
import { parseWith } from './parse.mts';
import { readChangeScope } from './release-rules.mts';

// Generous: longer than a description is, and longer than a scope is.
const MAX_BODY_LENGTH = 100_000;
const MAX_SCOPE_LENGTH = 100;

// What the workflow passes in. A pull request without a description has an empty BODY.
const environmentSchema = z.object({
  BODY: z.string().max(MAX_BODY_LENGTH).default(''),
  DEFAULT_SCOPE: z.string().max(MAX_SCOPE_LENGTH).optional(),
});

try {
  const input = parseWith(
    environmentSchema,
    // Only the two variables, read by name: the rest of the environment may hold secrets,
    // and nothing of it should reach what this script prints.
    {
      BODY: process.env['BODY'],
      DEFAULT_SCOPE: process.env['DEFAULT_SCOPE'],
    },
    'BODY or DEFAULT_SCOPE is not valid',
  );
  console.log(readChangeScope(input.BODY, input.DEFAULT_SCOPE));
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
