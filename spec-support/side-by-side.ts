// Runs scripts of package.json at the same time, for scripts that do not need each other. Usage: node spec-support/side-by-side.ts <script> <script> ...
// The output of each is printed whole when it ends, so two outputs never mix. It ends when the last one has, and fails when one of them failed.
import { spawn } from 'node:child_process';

/** How a script ended, and everything it printed. */
export interface Ended {
  readonly passed: boolean;
  readonly output: string;
}

/** Runs all of them and tells whether every one passed. */
export async function sideBySide(names: readonly string[], run: (name: string) => Promise<Ended>, print: (text: string) => void): Promise<boolean> {
  const results = await Promise.all(
    names.map(async (name) => {
      const { passed, output } = await run(name);
      print(output);
      if (!passed) {
        print(`${name} failed\n`);
      }
      return passed;
    }),
  );
  return results.every((passed) => passed);
}

const runScript = (name: string): Promise<Ended> =>
  new Promise((resolve, reject) => {
    const child = spawn('npm', ['run', '-s', name], { stdio: ['ignore', 'pipe', 'pipe'] });
    const parts: Buffer[] = [];
    child.stdout.on('data', (part: Buffer) => parts.push(part));
    child.stderr.on('data', (part: Buffer) => parts.push(part));
    child.on('error', reject);
    child.on('close', (code) => resolve({ passed: code === 0, output: Buffer.concat(parts).toString('utf8') }));
  });

if (import.meta.main) {
  process.exitCode = (await sideBySide(process.argv.slice(2), runScript, (text) => process.stdout.write(text))) ? 0 : 1;
}
