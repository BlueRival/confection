// stop-programs.mts with a mock of the system: which programs it stops, and which of them as root.

import assert from 'node:assert/strict';
import { describe, it } from 'vitest';
import { stopWithChildren, type System } from '../test/real/stop-programs.mts';

interface Mock {
  readonly system: System;
  readonly stopped: number[];
  readonly asRoot: number[];
}

// The programs that run, as `ps` lists them: a program and the one that started it. The user of the
// job may not stop a program of root.
function mock(running: string, ofRoot: readonly number[] = []): Mock {
  const stopped: number[] = [];
  const asRoot: number[] = [];
  const stop = (pid: number): boolean => {
    if (ofRoot.includes(pid)) {
      return false;
    }
    stopped.push(pid);
    return true;
  };
  return { stopped, asRoot, system: { running: () => running, stop, stopAsRoot: (pids) => void asRoot.push(...pids) } };
}

describe('stopWithChildren', () => {
  it('stops a program and everything below it, and nothing else', () => {
    const { system, stopped, asRoot } = mock('    1     0\n   10     1\n   11    10\n   12    11\n   20     1\n   21    20\n');

    stopWithChildren(10, system);

    assert.deepEqual([stopped, asRoot], [[10, 11, 12], []]);
  });

  it('stops as root what the user of the job may not stop', () => {
    const { system, stopped, asRoot } = mock('10 1\n11 10\n12 11\n', [11, 12]);

    stopWithChildren(10, system);

    assert.deepEqual([stopped, asRoot], [[10], [11, 12]]);
  });
});
