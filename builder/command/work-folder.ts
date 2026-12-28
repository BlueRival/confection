// The folder that a build works in: a project with the source of Confection, in the temporary folder of the system. Nothing is written to the installed
// package, and the source is outside node_modules, where Node runs TypeScript.
import fs from 'node:fs';
import { findPackageJSON } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { COMPILED_FOLDER } from '../pipeline/compiled-folder.ts';
import { removeWhole } from '../pipeline/remove-tree.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

/** What the build reads of Confection, besides what is compiled. The same places hold them in the repository and in the installed package. */
export const SOURCE: readonly string[] = [
  'src',
  'spec-support/sample.ts',
  'tsconfig.json',
  'tsconfig.build.json',
  'wrappers.tsconfig.json',
  'wrappers/angular/tsconfig.json',
  'LICENSE',
  'NOTICE',
];
const COMPILED = ['stencil.config.js', 'angular-component-lib'];
/** The packages that the source and the Stencil build import, which are installed with Confection. */
const PACKAGES = ['@stencil/core', 'echarts', 'esbuild', 'zod'];
/** The packages that the Angular wrappers are compiled against, which the application has. */
const ANGULAR_PACKAGES = ['@angular/core', 'rxjs', 'tslib'];

/** The folder of a package, as the module at `from` finds it, or undefined when it is not installed there. */
export function packageFolder(name: string, from: string): string | undefined {
  try {
    const file = findPackageJSON(name, pathToFileURL(from));
    return file === undefined ? undefined : path.dirname(fs.realpathSync(file));
  } catch {
    return undefined;
  }
}

// Links each package into the node_modules folder of `project`. A junction needs no special right on Windows, and other systems make a plain link.
function linkPackages(names: readonly string[], from: string, project: string): void {
  for (const name of names) {
    const folder = packageFolder(name, from);
    if (folder === undefined) {
      throw new Error(`The package ${name} is not installed beside ${from}`);
    }
    const link = path.join(project, 'node_modules', name);
    fs.mkdirSync(path.dirname(link), { recursive: true });
    fs.symlinkSync(folder, link, 'junction');
  }
}

/** What a work folder is made from. */
export interface WorkRequest {
  /** The folder of Confection: the repository or the installed package. */
  readonly confection: string;
  readonly packageJson: Readonly<Record<string, JsonValue>>;
  /** The compiler of Angular in the application, or undefined when the library gets no Angular wrappers. */
  readonly angularCompiler: string | undefined;
  /** Whether a file of the source is part of the build. */
  readonly isPart: (file: string) => boolean;
}

// Fills the folder with the source, the package.json and the links to the packages.
function fill(work: string, { confection, packageJson, angularCompiler, isPart }: WorkRequest): void {
  const generated = path.join(confection, 'src', 'generated');
  const copy = (from: string, name: string): void =>
    fs.cpSync(path.join(from, name), path.join(work, name), { recursive: true, filter: (file) => file !== generated && isPart(file) });
  for (const name of SOURCE) {
    copy(confection, name);
  }
  for (const name of COMPILED) {
    copy(COMPILED_FOLDER, name);
  }
  fs.writeFileSync(path.join(work, 'package.json'), `${JSON.stringify(packageJson, null, 2)}\n`);
  linkPackages(PACKAGES, path.join(confection, 'package.json'), work);
  if (angularCompiler !== undefined) {
    linkPackages(ANGULAR_PACKAGES, path.join(angularCompiler, 'package.json'), path.join(work, 'wrappers', 'angular'));
  }
}

/** Makes the folder and gives its path. The caller removes it. Nothing is left of a folder that could not be filled. */
export function makeWorkFolder(request: WorkRequest): string {
  const work = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'confection-'));
  try {
    fill(work, request);
    return work;
  } catch (error) {
    removeWhole(work);
    throw error;
  }
}
