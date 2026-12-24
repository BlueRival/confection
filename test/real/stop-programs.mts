// Stops a program and every program below it. Stopping only its process group is not enough: a program
// started through `sudo` runs as root, where the user of the job may not stop it, or has a group of its own.
// `playwright install --with-deps` starts `apt-get` that way, and one that is left over keeps the lock
// that the next attempt needs.

import { execFileSync, spawnSync } from 'node:child_process';
import { z } from 'zod';

/** What stopping programs needs from the system. */
export interface System {
  /** Every program that runs, one on each line: its id and the id of the one that started it. */
  running(): string;
  /** Stops a program. False when the user may not. */
  stop(pid: number): boolean;
  /** Stops programs as root, where the user may do so without a password. */
  stopAsRoot(pids: readonly number[]): void;
}

const systemErrorSchema = z.object({ code: z.string() });

const thisSystem: System = {
  running: () => execFileSync('ps', ['-A', '-o', 'pid=,ppid='], { encoding: 'utf8' }),
  stop: (pid) => {
    try {
      process.kill(pid, 'SIGKILL');
    } catch (caught) {
      const { code } = systemErrorSchema.parse(caught);
      if (code === 'EPERM') {
        return false;
      }
      // It ended by itself in the meantime.
      if (code !== 'ESRCH') {
        throw caught;
      }
    }
    return true;
  },
  stopAsRoot: (pids) => {
    spawnSync('sudo', ['-n', 'kill', '-KILL', ...pids.map(String)], { stdio: 'inherit' });
  },
};

/** The program and every program below it, from the top down. */
function withChildren(top: number, running: string): number[] {
  const programs = running
    .trim()
    .split('\n')
    .map((line) => line.trim().split(/\s+/u).map(Number));
  const found = [top];
  // The list grows while it is read, so this reaches every level.
  for (const parent of found) {
    found.push(...programs.filter(([, startedBy]) => startedBy === parent).map(([pid = 0]) => pid));
  }
  return found;
}

/** Stops the program and every program below it. */
export function stopWithChildren(top: number, system: System = thisSystem): void {
  const refused = withChildren(top, system.running()).filter((pid) => !system.stop(pid));
  if (refused.length > 0) {
    system.stopAsRoot(refused);
  }
}
