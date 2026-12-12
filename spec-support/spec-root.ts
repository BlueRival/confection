// Where the spec files find the library they test. Before the spec files run, the source is copied to a root of its own, what a build generates is
// written there for the config of the spec files (config.json: the names of the source, and every element), and the copy is compiled. So a run of the
// spec files writes nothing in the source and does not depend on the last build.
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const SOURCE = path.join(ROOT, 'src');
export const SPEC_ROOT = path.join(ROOT, '.spec');
/** The copy of the source, with the generated folder of the spec files in it. */
export const SPEC_SOURCE = path.join(SPEC_ROOT, 'src');
export const SPEC_GENERATED = path.join(SPEC_SOURCE, 'generated');
/** The compiled components: one module for each tag, which defines the tag when it is imported. */
export const SPEC_COMPILED = path.join(SPEC_ROOT, 'compiled');
/** The token files of the spec files, as the engines write them. */
export const SPEC_TOKEN_FILES = path.join(SPEC_ROOT, '.build', 'foundations', 'tokens');
/** The prefix the source is written with, which is the prefix of the config of the spec files. */
export const PREFIX = 'bx';
/** How the name of a spec file ends. */
export const SPEC_END = '.spec.ts';
/** How the name of the test of a module ends that is no element itself. */
export const TEST_END = '.test.ts';
