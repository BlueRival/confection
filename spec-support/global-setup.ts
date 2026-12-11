// Runs once before the spec files: it copies the source to the root of the spec files, writes there what a build generates, and compiles the copy.
// The compile reads the whole source, because a component may extend a class of another file. It is skipped when the copy is the one that was
// compiled last.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { buildLibrary } from '../builder/build-library.ts';
import { parseConfig } from '../builder/config/parse-config.ts';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { SAMPLES_END } from './sample.ts';
import { ROOT, SOURCE, SPEC_COMPILED, SPEC_END, SPEC_ROOT, SPEC_SOURCE } from './spec-root.ts';

const COMPILER = path.join(ROOT, 'node_modules', '.bin', 'stencil');
const COMPILER_CONFIG = 'stencil.spec.config.ts';
const TSCONFIG = { extends: '../tsconfig.json', include: ['src'], exclude: [] };
// The file that says which source the compiled components were made from.
const COMPILED_FROM = path.join(SPEC_ROOT, 'compiled-from.txt');
const run = promisify(execFile);

// The source without its spec files and without what the last build generated in it.
function copySource(): void {
  removeInside(ROOT, SPEC_SOURCE);
  removeInside(ROOT, path.join(SPEC_ROOT, '.build'));
  fs.cpSync(SOURCE, SPEC_SOURCE, { recursive: true, filter: (from) => from !== path.join(SOURCE, 'generated') && !from.endsWith(SPEC_END) && !from.endsWith(SAMPLES_END) });
  fs.writeFileSync(path.join(SPEC_ROOT, 'tsconfig.json'), `${JSON.stringify(TSCONFIG, null, 2)}\n`);
}

// One value for the whole copy: the name and the content of every file in it, and the config of the compile.
function sourceMark(): string {
  const hash = createHash('sha256').update(fs.readFileSync(path.join(ROOT, COMPILER_CONFIG)));
  const files = fs.readdirSync(SPEC_SOURCE, { recursive: true, encoding: 'utf8' }).sort();
  for (const file of files.filter((one) => fs.statSync(path.join(SPEC_SOURCE, one)).isFile())) hash.update(file).update(fs.readFileSync(path.join(SPEC_SOURCE, file)));
  return hash.digest('hex');
}

const textOrNothing = (file: string): string | undefined => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined);

async function compile(mark: string): Promise<void> {
  removeInside(ROOT, SPEC_COMPILED);
  fs.rmSync(COMPILED_FROM, { force: true });
  await run(COMPILER, ['build', '--config', COMPILER_CONFIG], { cwd: ROOT });
  fs.writeFileSync(COMPILED_FROM, mark);
}

export default async function setup(): Promise<void> {
  copySource();
  const config: unknown = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'config.json'), 'utf8'));
  await buildLibrary(SPEC_ROOT, parseConfig(config));
  const mark = sourceMark();
  if (textOrNothing(COMPILED_FROM) !== mark) await compile(mark);
}
