// Where the spec files find what a build generates. Before the spec files run, the step before the Stencil build runs once for the config of the
// spec files (config.json: the names of the source, and every element) in a root of its own. That root holds links to the source and its own
// generated folder, so a run of the spec files writes nothing in the source and does not depend on the last build.
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const SOURCE = path.join(ROOT, 'src');
/** The generated folder that a build writes in the source. The spec files never read it. */
export const SOURCE_GENERATED = path.join(SOURCE, 'generated');
export const SPEC_ROOT = path.join(ROOT, '.spec');
/** The generated folder of the spec files. */
export const SPEC_GENERATED = path.join(SPEC_ROOT, 'src', 'generated');
/** The token files of the spec files, as the engines write them. */
export const SPEC_TOKEN_FILES = path.join(SPEC_ROOT, '.build', 'foundations', 'tokens');
/** The prefix the source is written with, which is the prefix of the config of the spec files. */
export const PREFIX = 'bx';

/** A path in the generated folder of the source as the same path in the generated folder of the spec files. Any other path is given back. */
export const inSpecRoot = (file: string): string => (file.startsWith(SOURCE_GENERATED + path.sep) ? path.join(SPEC_GENERATED, path.relative(SOURCE_GENERATED, file)) : file);
