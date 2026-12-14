// Makes one trial application the way a user does, from the file that npm would publish: install it, build the library of the brand with the command,
// install that library, and build the application. Each application is made in a folder outside this repository, so nothing it uses can come from here
// by accident. npm stays offline: a package that is not on this machine yet ends the trial with an error, and nothing is downloaded. A machine that
// starts empty sets npm_config_offline to false.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';

const run = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');
const OUTPUT = 64 * 1024 * 1024;

export const APPLICATIONS = ['react', 'vue', 'angular', 'html'] as const;
export type Application = (typeof APPLICATIONS)[number];

const packedSchema = z.array(z.object({ filename: z.string().min(1) })).length(1);
const failureSchema = z.object({ stdout: z.string(), stderr: z.string() });

const environment = { npm_config_offline: 'true', ...process.env };

async function npm(folder: string, args: readonly string[]): Promise<string> {
  try {
    return (await run('npm', [...args], { cwd: folder, maxBuffer: OUTPUT, env: environment })).stdout;
  } catch (error) {
    const said = failureSchema.safeParse(error);
    throw new Error(`npm ${args.join(' ')} failed in ${folder}\n${said.success ? said.data.stdout + said.data.stderr : String(error)}`, { cause: error });
  }
}

/** Writes the file that npm would publish into a folder, and returns its path. It packs the build that is there. */
export async function packLibrary(into: string): Promise<string> {
  const listed: unknown = JSON.parse(await npm(ROOT, ['pack', '--json', '--ignore-scripts', '--pack-destination', into]));
  const [packed] = packedSchema.parse(Array.isArray(listed) ? listed : Object.values(Object(listed)));
  return path.join(into, path.basename(packed?.filename ?? ''));
}

/** Makes one application in a folder and returns the folder to serve. */
export async function installApp(name: Application, packed: string, into: string): Promise<string> {
  const folder = path.join(into, name);
  fs.cpSync(path.join(import.meta.dirname, name), folder, { recursive: true });
  await npm(folder, ['install', '--no-audit', '--no-fund', '--save-dev', packed]);
  await npm(folder, ['run', 'library']);
  await npm(folder, ['run', 'build', '--if-present']);
  const bundled = path.join(folder, 'dist');
  return fs.existsSync(bundled) ? bundled : folder;
}
