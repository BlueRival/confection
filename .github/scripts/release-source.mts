// Stops a release unless TAG is the merge commit of a pull request into main, or into the line
// branch of its major. REPO is owner/name; gh reads its token from GH_TOKEN. Prints the reason
// either way, and fails when nothing may be released.

import { execFileSync } from 'node:child_process';
import { z } from 'zod';
import { parseWith, type Unchecked } from './parse.mts';
import { releaseSource } from './release-source-rules.mts';

const MAX_TEXT = 1000;

const environmentSchema = z.object({
  TAG: z.string().max(MAX_TEXT),
  REPO: z.string().regex(/^[\w.-]+\/[\w.-]+$/u),
});

// What GitHub answers for the path, or undefined when gh fails: a path GitHub does not know
// fails, and so does every other error, so an error never lets a release through.
function api(address: string): Unchecked {
  try {
    return JSON.parse(execFileSync('gh', ['api', address], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  } catch {
    return undefined;
  }
}

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    { TAG: process.env['TAG'], REPO: process.env['REPO'] },
    'TAG or REPO is not valid',
  );
  const source = releaseSource(input.TAG, input.REPO, api);
  if (source.released) {
    console.log(source.line);
  } else {
    console.error(`::error::${source.line}`);
    process.exitCode = 1;
  }
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
