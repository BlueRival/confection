// The package.json of the library that a user builds. It follows from the package.json of Confection, which offers the same files for the default brand.
import { z } from 'zod';
import { BuilderError } from '../pipeline/builder-error.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

/** What a package.json of Confection holds that a library takes over. */
const confectionSchema = z.object({
  version: z.string(),
  type: z.literal('module'),
  exports: z.record(z.string(), z.union([z.string(), z.record(z.string(), z.string())])),
  sideEffects: z.array(z.string()),
  // Marks the package as an addon for Ember. `main` is the file that Ember's own tool reads.
  'ember-addon': z.object({ version: z.literal(2), type: z.literal('addon'), main: z.string() }),
  peerDependencies: z.record(z.string(), z.string()),
  peerDependenciesMeta: z.record(z.string(), z.object({ optional: z.literal(true) })),
});

/** What a user may set in the package.json of a library, which the next build keeps. */
const keptSchema = z.object({ version: z.string().default('0.0.0'), private: z.boolean().default(true) });

/** The key that marks a package as one that this command wrote, so a build may replace it. */
const MARK = 'confection';
// The mark also lists what the build wrote. Version 0.3 and before wrote one folder, and did not list it.
const FILES_BEFORE_LISTS = ['dist'];
const markedSchema = z.object({ [MARK]: z.object({ builtWith: z.string(), files: z.array(z.string().min(1)).default(FILES_BEFORE_LISTS) }) });

/** The packages that the Angular wrappers alone need. */
const OF_ANGULAR = new Set(['@angular/core', 'rxjs']);

// A package name as npm takes it: lower case, with an optional scope.
const nameSchema = z
  .string()
  .max(214)
  .regex(/^(?:@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/);

/** What the package.json of a library is made from. */
export interface PackageRequest {
  readonly name: string;
  /** The package.json of Confection, as read from its file. */
  readonly confection: JsonValue;
  /** The package.json of the last build of this library, or undefined for the first. */
  readonly previous: JsonValue | undefined;
  /** Whether the library has the Angular wrappers. */
  readonly angular: boolean;
}

/** The name, when npm takes it as the name of a package. */
export function packageName(name: string): string {
  if (name === MARK || !nameSchema.safeParse(name).success) {
    throw new BuilderError(
      `"${name}" cannot be the name of the package. Use lower case letters, digits and hyphens, such as acme-design-system, and not ${MARK}`,
    );
  }
  return name;
}

/** Whether the package.json was written by this command. */
export const isLibrary = (packageJson: JsonValue | undefined): boolean => markedSchema.safeParse(packageJson).success;

/** The package.json of a library while it is built. The files that it offers are in the folder dist, where the compilers write them. */
export function libraryPackage({ name, confection, previous, angular }: PackageRequest): Readonly<Record<string, JsonValue>> {
  const from = confectionSchema.parse(confection);
  const kept = keptSchema.parse(previous ?? {});
  const has = <Value>([key]: readonly [string, Value]): boolean => angular || !(OF_ANGULAR.has(key) || key === './angular');
  const only = <T>(record: Readonly<Record<string, T>>): Record<string, T> => Object.fromEntries(Object.entries(record).filter(has));
  return {
    name,
    ...kept,
    description: 'A component library built with Confection.',
    // Ember finds an addon by this keyword.
    keywords: ['ember-addon'],
    type: from.type,
    exports: only(from.exports),
    sideEffects: from.sideEffects,
    'ember-addon': from['ember-addon'],
    peerDependencies: only(from.peerDependencies),
    peerDependenciesMeta: only(from.peerDependenciesMeta),
    [MARK]: { builtWith: from.version },
  };
}

const deliveredSchema = z.looseObject({
  exports: confectionSchema.shape.exports,
  'ember-addon': confectionSchema.shape['ember-addon'],
  [MARK]: z.object({ builtWith: z.string() }),
});
const fromRoot = (file: string): string => file.replace(/^\.\/dist\//, './');

/** The package.json of a library as the user gets it: what was in the folder dist is in the folder of the library itself. `files` names each of them. */
export function deliveredPackage(packageJson: JsonValue, files: readonly string[]): Readonly<Record<string, JsonValue>> {
  const { exports, 'ember-addon': ember, [MARK]: mark, ...rest } = deliveredSchema.parse(packageJson);
  const offered = Object.entries(exports).map(([name, target]) => [
    name,
    typeof target === 'string'
      ? fromRoot(target)
      : Object.fromEntries(Object.entries(target).map(([condition, file]) => [condition, fromRoot(file)])),
  ]);
  return z.record(z.string(), z.json()).parse({
    ...rest,
    'ember-addon': { ...ember, main: fromRoot(ember.main) },
    exports: Object.fromEntries(offered),
    files,
    [MARK]: { ...mark, files },
  });
}

/** The names of what the last build wrote into the folder of a library, or none when there was no build. */
export function filesOfLibrary(packageJson: JsonValue | undefined): readonly string[] {
  const marked = markedSchema.safeParse(packageJson);
  return marked.success ? marked.data[MARK].files : [];
}
