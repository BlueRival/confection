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
  peerDependencies: z.record(z.string(), z.string()),
  peerDependenciesMeta: z.record(z.string(), z.object({ optional: z.literal(true) })),
});

/** What a user may set in the package.json of a library, which the next build keeps. */
const keptSchema = z.object({ version: z.string().default('0.0.0'), private: z.boolean().default(true) });

/** The key that marks a package as one that this command wrote, so a build may replace it. */
const MARK = 'confection';
const markedSchema = z.object({ [MARK]: z.object({ builtWith: z.string() }) });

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

/** The package.json of a library. */
export function libraryPackage({ name, confection, previous, angular }: PackageRequest): Readonly<Record<string, JsonValue>> {
  const from = confectionSchema.parse(confection);
  const kept = keptSchema.parse(previous ?? {});
  const has = <Value>([key]: readonly [string, Value]): boolean => angular || !(OF_ANGULAR.has(key) || key === './angular');
  const only = <T>(record: Readonly<Record<string, T>>): Record<string, T> => Object.fromEntries(Object.entries(record).filter(has));
  return {
    name,
    ...kept,
    description: 'A component library built with Confection.',
    type: from.type,
    exports: only(from.exports),
    sideEffects: from.sideEffects,
    files: ['dist'],
    peerDependencies: only(from.peerDependencies),
    peerDependenciesMeta: only(from.peerDependenciesMeta),
    [MARK]: { builtWith: from.version },
  };
}
