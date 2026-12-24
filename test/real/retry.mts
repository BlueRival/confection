// Runs a command with a time limit for each attempt, and runs it again when it fails or runs
// out of time: retry.mts <minutes> <attempts> -- <command> [arguments]. .github/pipeline.json uses it for
// a download from a mirror that is sometimes slow, so a slow mirror costs one attempt instead
// of the whole time of the job. At the time limit it stops the command and every program the
// command started, then tries again. It fails after the last attempt.

import { spawn } from 'node:child_process';
import { z } from 'zod';

const USAGE = 'usage: retry.mts <minutes> <attempts> -- <command> [arguments]';
const MAX_MINUTES = 60;
const MAX_ATTEMPTS = 10;
const MS_PER_MINUTE = 60_000;

const argumentsSchema = z.tuple(
  [z.coerce.number().positive().max(MAX_MINUTES), z.coerce.number().int().min(1).max(MAX_ATTEMPTS), z.literal('--'), z.string().min(1)],
  z.string(),
);

/** How an attempt ended: its exit code, or undefined when it ran out of time. */
function attempt(command: readonly string[], limit: number): Promise<number | undefined> {
  const [program = '', ...rest] = command;
  // A group of its own, so that the time limit stops every program the command started.
  const child = spawn(program, rest, { stdio: 'inherit', detached: true });
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (child.pid !== undefined) {
        process.kill(-child.pid, 'SIGKILL');
      }
      resolve(undefined);
    }, limit);
    child.on('error', () => {
      clearTimeout(timer);
      resolve(1);
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      resolve(code ?? 1);
    });
  });
}

async function main(): Promise<void> {
  const read = argumentsSchema.safeParse(process.argv.slice(2));
  if (!read.success) {
    throw new Error(USAGE);
  }
  const [minutes, attempts, , ...command] = read.data;
  for (let number = 1; number <= attempts; number += 1) {
    const code = await attempt(command, minutes * MS_PER_MINUTE);
    if (code === 0) {
      return;
    }
    const how = code === undefined ? `ran out of its ${String(minutes)} minutes` : `failed with exit code ${String(code)}`;
    console.log(`::warning::Attempt ${String(number)} of ${String(attempts)} ${how}.`);
  }
  throw new Error(`${command.join(' ')} failed ${String(attempts)} times`);
}

try {
  await main();
} catch (caught) {
  if (!(caught instanceof Error)) {
    throw caught;
  }
  console.error(caught.message);
  process.exitCode = 1;
}
