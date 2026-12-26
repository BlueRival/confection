// retry.mts, run as the release workflow runs it: a command with a time limit for each attempt, run
// again when it fails or runs out of time. The commands here are small Node.js programs that
// stand in for a slow or failing download.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

  it('stops an attempt at its time limit, with what it started, and tries again', () => {
    // The attempt starts a program of its own that would add a line after 1.5 seconds: stopping
    // the attempt stops that program too, so it never does.
    const late = `require('node:child_process').spawn(process.execPath, ['-e', "setTimeout(() => require('node:fs').appendFileSync(process.argv[1], 'late'), 1500)", process.argv[1]], { stdio: 'inherit' }); setTimeout(() => {}, 60000)`;
    const started = Date.now();
    const ran = retry(['0.005', '2', '--', ...counting(count, late)]);
    const took = Date.now() - started;

    assert.equal(ran.status, 1);
    assert.match(ran.stdout, /Attempt 1 of 2 ran out of its 0\.005 minutes/u);
    assert.ok(took < 1500, `took ${String(took)} ms`);
    spawnSync(process.execPath, ['-e', 'setTimeout(() => {}, 1800)']);
    assert.equal(readFileSync(count, 'utf8'), 'run\nrun\n');
  });

  it('stops at the time limit also a program that has a group of its own', () => {
    const pid = join(folder, 'pid');
    const apart = `const child = require('node:child_process').spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)'], { detached: true, stdio: 'ignore' }); require('node:fs').writeFileSync(process.argv[1], String(child.pid)); setTimeout(() => {}, 60000)`;

    const ran = retry(['0.01', '1', '--', process.execPath, '-e', apart, pid]);

    assert.equal(ran.status, 1);
    assert.throws(() => process.kill(Number(readFileSync(pid, 'utf8')), 0), { code: 'ESRCH' });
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
