// Fails when the version just below this release has a tag but is not on npm yet, so that
// releases are published in the order of their versions and npm's latest tag only moves up.
// VERSION is the version of this release, TAGS the version tags of the repository, one per
// line, and PUBLISHED the versions on npm, as `npm view <package> versions --json` prints them.

import { z } from 'zod';
import { parseWith } from './parse.mts';
import { unpublishedPredecessor } from './release-rules.mts';

const MAX_VERSION_LENGTH = 100;
const MAX_LIST_LENGTH = 1_000_000;

const environmentSchema = z.object({
  VERSION: z.string().max(MAX_VERSION_LENGTH),
  TAGS: z.string().max(MAX_LIST_LENGTH),
  PUBLISHED: z.string().max(MAX_LIST_LENGTH),
});

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    {
      VERSION: process.env['VERSION'],
      TAGS: process.env['TAGS'],
      PUBLISHED: process.env['PUBLISHED'],
    },
    'VERSION, TAGS or PUBLISHED is not valid',
  );
  const tagged = input.TAGS.split('\n')
    .filter(tag => tag.startsWith('v'))
    .map(tag => tag.slice(1));
  const published = parseWith(
    z.array(z.string()),
    JSON.parse(input.PUBLISHED),
    'PUBLISHED is not a list of versions',
  );
  const first = unpublishedPredecessor(input.VERSION, tagged, published);
  if (first !== undefined) {
    throw new Error(
      `${first} is not on npm yet. Releases are published in order: run the release of ` +
        `v${first} first, then run this one again.`,
    );
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
