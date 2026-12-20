// Prints what the head of a pull request means for the release queue after it pushed:
// "wait", "pushed" or "moved". READ is the head GitHub gives now, PUSHED the commit the queue
// pushed, BEFORE the head before the push, and SEEN "true" once GitHub gave PUSHED as the head.

import { z } from 'zod';
import { commitIdSchema } from './commit-id.mts';
import { parseWith } from './parse.mts';
import { queueHead } from './queue-head-rules.mts';

const environmentSchema = z.object({
  READ: commitIdSchema,
  PUSHED: commitIdSchema,
  BEFORE: commitIdSchema,
  SEEN: z.enum(['true', 'false']),
});

try {
  const input = parseWith(
    environmentSchema,
    // Only these variables, read by name: the rest of the environment may hold secrets.
    {
      READ: process.env['READ'],
      PUSHED: process.env['PUSHED'],
      BEFORE: process.env['BEFORE'],
      SEEN: process.env['SEEN'],
    },
    'READ, PUSHED, BEFORE or SEEN is not valid',
  );
  console.log(
    queueHead({
      read: input.READ,
      pushed: input.PUSHED,
      before: input.BEFORE,
      seen: input.SEEN === 'true',
    }),
  );
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
