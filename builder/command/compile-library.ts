// The compilers that turn the source in the work folder into a library, each run as a program of its own.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError } from '../pipeline/builder-error.ts';
import { packageFolder } from './work-folder.ts';

const binSchema = z.object({ bin: z.record(z.string(), z.string()) });

// The script of a command that the package in the folder has.
function scriptOf(folder: string | undefined, command: string): string {
  if (folder === undefined) {
    throw new Error(`The package with the command ${command} is not installed`);
  }
  const script = binSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'package.json'), 'utf8'))).bin[command];
  if (script === undefined) {
    throw new Error(`The package in ${folder} has no command ${command}`);
  }
  return path.join(folder, script);
}

const MOST_OUTPUT = 64 * 1024 * 1024;

// Runs a script of Node in the work folder. A script that fails gives an error with everything that it printed.
const run = (script: string, args: readonly string[], work: string): Promise<void> =>
  new Promise((resolve, reject) => {
    execFile(process.execPath, [script, ...args], { cwd: work, maxBuffer: MOST_OUTPUT }, (error, stdout, stderr) => {
      if (error === null) {
        resolve();
      } else {
        reject(new BuilderError([`${path.basename(script)} failed:`, stdout.trim(), stderr.trim()].filter((text) => text !== '').join('\n')));
      }
    });
  });

/** Compiles the components, with the script that draws them on a server. */
export async function compileComponents(confection: string, work: string): Promise<void> {
  await run(
    scriptOf(packageFolder('@stencil/core', path.join(confection, 'package.json')), 'stencil'),
    ['build', '--config', 'stencil.config.js'],
    work,
  );
}

/**
 * Compiles the wrappers. Those of React and Vue are not checked again: their types were checked when Confection was made, and a check needs both
 * frameworks installed. Those of Angular are compiled by the compiler of the application, when it has one.
 */
export async function compileWrappers(confection: string, work: string, angularCompiler: string | undefined): Promise<void> {
  const typescript = run(
    scriptOf(packageFolder('typescript', path.join(confection, 'package.json')), 'tsc'),
    ['-p', 'wrappers.tsconfig.json', '--noCheck'],
    work,
  );
  const angular =
    angularCompiler === undefined ? Promise.resolve() : run(scriptOf(angularCompiler, 'ngc'), ['-p', 'wrappers/angular/tsconfig.json'], work);
  await Promise.all([typescript, angular]);
}
