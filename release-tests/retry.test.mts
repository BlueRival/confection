// retry.mts, run as the release workflow runs it: a command with a time limit for each attempt, run
// again when it fails or runs out of time. The commands here are small Node.js programs that
// stand in for a slow or failing download.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import type { SpawnOptions } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, it } from 'vitest';

const RETRY = fileURLToPath(new URL('../test/real/retry.mts', import.meta.url));

interface Ran {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
}

function retry(args: readonly string[]): Ran {
  const ran = spawnSync(process.execPath, [RETRY, ...args], { env: { PATH: process.env['PATH'] }, encoding: 'utf8' });
  return { status: ran.status, stdout: ran.stdout, stderr: ran.stderr };
}

// A program that adds a line to a file each time it starts, then does what `then` says. The programs
// get the file as their argument, so no path is ever part of their code.
function counting(file: string, then: string): string[] {
  return [process.execPath, '-e', `require('node:fs').appendFileSync(process.argv[1], 'run\\n'); ${then}`, file];
}

let folder = '';
let count = '';

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), 'retry-'));
  count = join(folder, 'count');
});

afterEach(() => {
  rmSync(folder, { recursive: true, force: true });
});

function runs(): number {
  return readFileSync(count, 'utf8').split('\n').length - 1;
}

// Runs a command that starts a program of its own and never ends, and gives the process ids of those programs. A busy machine may need longer to start them
// than the time limit allows, so the limit grows until every attempt has started one.
function outOfTime(attempts: string, options: SpawnOptions): { ran: Ran; started: number[] } {
  const endless = 'setTimeout(() => {}, 600000)';
  const start = `const child = require('node:child_process').spawn(process.execPath, ['-e', '${endless}'], ${JSON.stringify(options)}); require('node:fs').appendFileSync(process.argv[1], child.pid + '\\n'); ${endless}`;
  for (const minutes of ['0.005', '0.02', '0.1', '0.5']) {
    writeFileSync(count, '');
    const ran = retry([minutes, attempts, '--', process.execPath, '-e', start, count]);
    const started = readFileSync(count, 'utf8').trim().split('\n').filter(Boolean).map(Number);
    if (started.length === Number(attempts)) {
      return { ran, started };
    }
  }
  throw new Error('The machine did not start the programs in half a minute');
}

function isRunning(pid: number): boolean {
  try {
    return process.kill(pid, 0);
  } catch {
    return false;
  }
}

// The programs that still run after 5 seconds. A busy machine may need a moment to remove a program that has been stopped.
async function stillRunning(started: readonly number[]): Promise<number[]> {
  for (let tries = 0; tries < 100 && started.some(isRunning); tries += 1) {
    await setTimeout(50);
  }
  return started.filter(isRunning);
}

describe('retry.mts', () => {
  it('runs the command once when it succeeds, and passes on what it prints', () => {
    const ran = retry(['1', '3', '--', ...counting(count, "console.log('done')")]);

    assert.deepEqual([ran.status, ran.stdout, runs()], [0, 'done\n', 1]);
  });

  it('runs a failing command again, up to the number of attempts, and then fails', () => {
    const ran = retry(['1', '3', '--', ...counting(count, 'process.exit(2)')]);

    assert.deepEqual([ran.status, runs()], [1, 3]);
    assert.match(ran.stdout, /^::warning::Attempt 1 of 3 failed with exit code 2\.$/mu);
    assert.match(ran.stderr, /failed 3 times/u);
  });

  it('stops an attempt at its time limit, with what it started, and tries again', async () => {
    const { ran, started } = outOfTime('2', { stdio: 'ignore' });

    assert.equal(ran.status, 1);
    assert.match(ran.stdout, /Attempt 1 of 2 ran out of its [\d.]+ minutes/u);
    assert.equal(started.length, 2);
    assert.deepEqual(await stillRunning(started), []);
  });

  it('stops at the time limit also a program that has a group of its own', async () => {
    const { ran, started } = outOfTime('1', { detached: true, stdio: 'ignore' });

    assert.equal(ran.status, 1);
    assert.deepEqual(await stillRunning(started), []);
  });

  it('succeeds when a later attempt succeeds', () => {
    const second = "if (require('node:fs').readFileSync(process.argv[1], 'utf8') === 'run\\n') process.exit(1)";
    const ran = retry(['1', '3', '--', ...counting(count, second)]);

    assert.deepEqual([ran.status, runs()], [0, 2]);
  });

  it('refuses arguments it cannot read, and says how to call it', () => {
    for (const args of [[], ['1', '3'], ['x', '3', '--', 'true'], ['1', '0', '--', 'true'], ['1', '3', 'true']]) {
      const ran = retry(args);
      assert.equal(ran.status, 1, args.join(' '));
      assert.match(ran.stderr, /usage: retry\.mts <minutes> <attempts> -- <command>/u);
    }
  });
});
