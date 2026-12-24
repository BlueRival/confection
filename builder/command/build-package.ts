// Builds the library of a config as a package in a folder of the user. The folder changes only after every step succeeded.
import fs from 'node:fs';
import path from 'node:path';
import { buildLibrary } from '../build-library.ts';
import { parseConfig } from '../config/parse-config.ts';
import { finishLibrary } from '../finish-library.ts';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { removeInside, removeWhole } from '../pipeline/remove-tree.ts';
import { compileComponents, compileWrappers } from './compile-library.ts';
import { libraryPackage, packageName } from './library-package.ts';
import { previousLibrary, replaceLibrary } from './out-folder.ts';
import { makeWorkFolder, packageFolder } from './work-folder.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

/** What the build of Confection itself reads, and no application does. */
const NOT_DELIVERED = ['dist/docs.json', 'dist/docs.d.ts'];

/** Where a build happens: the folder of Confection, and the folder of the application, which the paths of the user start from. */
export interface Places {
  readonly confection: string;
  readonly application: string;
}

/** What to build. */
export interface BuildRequest {
  readonly config: string;
  readonly out: string;
  readonly name?: string | undefined;
  /** Whether a file of the source is part of the build. All of them are, unless a test builds a few components alone. */
  readonly isPart?: (file: string) => boolean;
}

/** What was built. */
export interface BuiltPackage {
  readonly name: string;
  readonly out: string;
  readonly prefix: string;
  readonly angular: boolean;
}

function readConfig(file: string): JsonValue {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new BuilderError(`The config file ${file} cannot be read: ${messageOf(error)}`);
  }
}

/** Builds the package and gives what it built. */
export async function buildPackage({ confection, application }: Places, request: BuildRequest): Promise<BuiltPackage> {
  const configFile = path.resolve(application, request.config);
  const config = parseConfig(readConfig(configFile));
  const out = path.resolve(application, request.out);
  const name = packageName(request.name ?? path.basename(out));
  const previous = previousLibrary(out);
  const angularCompiler = packageFolder('@angular/compiler-cli', path.join(application, 'package.json'));
  const packageJson = libraryPackage({
    name,
    confection: JSON.parse(fs.readFileSync(path.join(confection, 'package.json'), 'utf8')),
    previous,
    angular: angularCompiler !== undefined,
  });
  const work = makeWorkFolder({ confection, packageJson, angularCompiler, isPart: request.isPart ?? (() => true) });
  try {
    await buildLibrary(work, config, path.dirname(configFile));
    await compileComponents(confection, work);
    await finishLibrary(work);
    await compileWrappers(confection, work, angularCompiler);
    for (const file of NOT_DELIVERED) {
      removeInside(work, path.join(work, file));
    }
    replaceLibrary(work, out);
  } finally {
    removeWhole(work);
  }
  return { name, out, prefix: config.prefix, angular: angularCompiler !== undefined };
}
