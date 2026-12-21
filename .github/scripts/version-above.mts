// Prints the tag of the lowest version above VERSION, such as v0.2.15, or nothing when no tag is
// above it. VERSION is the version just published, without the v. TAGS is a JSON list of the
// tag names of the repository. See versionAbove in release-rules.mts.

import { z } from 'zod';
import { parseWith } from './parse.mts';
import { versionAbove } from './release-rules.mts';

const MAX_TEXT = 1000;
const MAX_TAGS = 10_000;
const MAX_INPUT = 1_000_000;

const environmentSchema = z.object({
  VERSION: z.string().max(MAX_TEXT),
  TAGS: z.string().max(MAX_INPUT),
});

const tagsSchema = z.array(z.string().max(MAX_TEXT)).max(MAX_TAGS);

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    { VERSION: process.env['VERSION'], TAGS: process.env['TAGS'] },
    'VERSION or TAGS is not valid',
  );
  const tags = parseWith(tagsSchema, JSON.parse(input.TAGS), 'TAGS is not a list of tag names');
  const versions = tags.flatMap((tag) => (tag.startsWith('v') ? [tag.slice(1)] : []));
  const above = versionAbove(input.VERSION, versions);
  if (above !== undefined) {
    console.log(`v${above}`);
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
