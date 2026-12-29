// Makes one trial application the way a user does, from the file that npm would publish: install it, build the library of the brand with the command,
// install that library, and build the application. Each application is made in a folder outside this repository, so nothing it uses can come from here
// by accident. npm stays offline: a package that is not on this machine yet ends the trial with an error, and nothing is downloaded. A machine that
// starts empty sets npm_config_offline to false.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';
import type { JsonValue } from '../builder/pipeline/schemas.ts';
import { placeExample } from './example.ts';

const run = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');
// The rows and names that every application shows. Each gets a copy in its folder src.
const DATA = path.join(import.meta.dirname, 'shared/data.ts');
const OUTPUT = 64 * 1024 * 1024;
// Ends a command that hangs before the limit of the hook around it (vitest.trial.config.ts), so the error names the command.
const LIMIT = 240_000;

// SolidJS has two: `solid` on the version of today, and `solid1` on version 1, which has an entry of its own in the library.
export const APPLICATIONS = ['react', 'vue', 'angular', 'astro', 'ember', 'solid', 'solid1', 'html'] as const;
export type Application = (typeof APPLICATIONS)[number];

const packedEntrySchema = z.object({ filename: z.string().min(1), files: z.array(z.object({ path: z.string() })) });
const packedSchema = z.array(packedEntrySchema).length(1);
// npm prints a list, or an object that holds the entries.
const listedSchema = z.union([
  packedSchema,
  z
    .record(z.string(), packedEntrySchema)
    .transform((entries) => Object.values(entries))
    .pipe(packedSchema),
]);
const failureSchema = z.object({ stdout: z.string(), stderr: z.string(), killed: z.boolean() });

const environment = { npm_config_offline: 'true', ...process.env };

async function npm(folder: string, args: readonly string[]): Promise<string> {
  try {
    return (await run('npm', [...args], { cwd: folder, maxBuffer: OUTPUT, timeout: LIMIT, env: environment })).stdout;
  } catch (error) {
    const said = failureSchema.safeParse(error);
    const how = said.success && said.data.killed ? `was ended after ${LIMIT / 1000} s` : 'failed';
    throw new Error(`npm ${args.join(' ')} ${how} in ${folder}\n${said.success ? said.data.stdout + said.data.stderr : String(error)}`, {
      cause: error,
    });
  }
}

/** The file that npm would publish, and the paths of the files in it. */
export interface Packed {
  readonly file: string;
  readonly paths: readonly string[];
}

/** Writes the file that npm would publish into a folder, and returns it. It packs the build that is there. */
export async function packLibrary(into: string): Promise<Packed> {
  const [packed] = listedSchema.parse(JSON.parse(await npm(ROOT, ['pack', '--json', '--ignore-scripts', '--pack-destination', into])));
  return { file: path.join(into, path.basename(packed?.filename ?? '')), paths: packed?.files.map((file) => file.path) ?? [] };
}

/** The targets in `exports` of a package.json that no path of the package matches. A `*` in a target matches any part of a path. */
export function missingExports(exports: JsonValue, paths: readonly string[]): string[] {
  const missing: string[] = [];
  const stack: JsonValue[] = [exports];
  while (stack.length > 0) {
    const entry = stack.pop();
    if (typeof entry === 'string') {
      const pattern = new RegExp(
        `^${entry
          .replace(/^\.\//u, '')
          .split('*')
          .map((part) => part.replace(/[.+?^${}()|[\]\\]/gu, '\\$&'))
          .join('.+')}$`,
        'u',
      );
      if (!paths.some((file) => pattern.test(file))) {
        missing.push(entry);
      }
    } else if (entry !== null && typeof entry === 'object') {
      stack.push(...Object.values(entry));
    }
  }
  return missing.toSorted();
}

// The build of Ember's application reads no types, so it gets the data without them.
function placeData(name: Application, sources: string): void {
  if (name === 'ember') {
    fs.writeFileSync(path.join(sources, 'data.js'), stripTypeScriptTypes(fs.readFileSync(DATA, 'utf8')));
  } else if (name !== 'html') {
    fs.copyFileSync(DATA, path.join(sources, 'data.ts'));
  }
}

/** Makes one application in a folder and returns the folder to serve. */
export async function installApp(name: Application, packed: string, into: string): Promise<string> {
  const folder = path.join(into, name);
  fs.cpSync(path.join(import.meta.dirname, name), folder, { recursive: true });
  placeData(name, path.join(folder, 'src'));
  placeExample(name, folder);
  await npm(folder, ['install', '--no-audit', '--no-fund', '--save-dev', packed]);
  await npm(folder, ['run', 'library']);
  await npm(folder, ['run', 'build', '--if-present']);
  const bundled = path.join(folder, 'dist');
  return fs.existsSync(bundled) ? bundled : folder;
}
