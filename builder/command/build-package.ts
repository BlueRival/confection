// Builds the library of a config as a package in a folder of the user. The folder changes only after every step succeeded.
import fs from 'node:fs';
import path from 'node:path';
import { buildLibrary } from '../build-library.ts';
import { readConfig } from '../config/read-config.ts';
import { checkBuilt } from '../custom/check-built-library.ts';
import { readComponents } from '../custom/read-components.ts';
import { readSourceNames } from '../custom/source-names.ts';
import { writeComponents } from '../custom/write-components.ts';
import { finishLibrary } from '../finish-library.ts';
import { removeInside, removeWhole } from '../pipeline/remove-tree.ts';
import { compileComponents, compileWrappers } from './compile-library.ts';
import { libraryPackage, packageName } from './library-package.ts';
import { previousLibrary, replaceLibrary } from './out-folder.ts';
import { makeWorkFolder, packageFolder } from './work-folder.ts';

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
  /** What the builder chose for what the config leaves open, and what it could not follow. */
  readonly report: readonly string[];
}

/** Builds the package and gives what it built. */
export async function buildPackage({ confection, application }: Places, request: BuildRequest): Promise<BuiltPackage> {
  const { config, references } = readConfig(request.config, application);
  const roots = config.components.map((folder) => path.resolve(references, folder));
  const names = readSourceNames(path.join(confection, 'src'), config.prefix);
  const components = await readComponents(roots, { prefix: config.prefix, names, application });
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
    writeComponents(work, components, config.prefix);
    const report = await buildLibrary(work, config, references);
    await compileComponents(confection, work);
    checkBuilt(work, components, { prefix: config.prefix, application });
    await finishLibrary(work);
    await compileWrappers(confection, work, angularCompiler);
    for (const file of NOT_DELIVERED) {
      removeInside(work, path.join(work, file));
    }
    replaceLibrary(work, out);
    return { name, out, prefix: config.prefix, angular: angularCompiler !== undefined, report };
  } finally {
    removeWhole(work);
  }
}
