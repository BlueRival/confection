// Prints the npm tag to publish a release under: latest, or previous when npm's latest already
// points at a higher version. VERSION is the version of the release, LATEST the version
// npm's latest tag points at now.

import { z } from 'zod';
import { parseWith } from './parse.mts';
import { publishTag } from './release-rules.mts';

const MAX_VERSION_LENGTH = 100;

const environmentSchema = z.object({
  VERSION: z.string().max(MAX_VERSION_LENGTH),
  LATEST: z.string().max(MAX_VERSION_LENGTH),
});

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    { VERSION: process.env['VERSION'], LATEST: process.env['LATEST'] },
    'VERSION or LATEST is not valid',
  );
  console.log(publishTag(input.VERSION, input.LATEST));
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
