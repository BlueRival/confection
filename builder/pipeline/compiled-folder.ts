// What the repository compiles once for every library (builder/compile): the command, the Stencil config, the runtimes of the wrappers and the licenses.
import path from 'node:path';

/** The folder that builder/compile writes. The compiled command is in it too, so the path is the same from the source and from the command. */
export const COMPILED_FOLDER = path.join(import.meta.dirname, '..', 'compiled');
/** The folder in it with the runtime of the wrappers of each framework, as the module and its types that go into a library. */
export const RUNTIMES_FOLDER = 'runtimes';
/** The folder in it with the modules of the browser of a library, which Storybook loads. */
export const BROWSER_MODULES = 'storybook';
/** The licenses of the software that a library contains, in a library and in the folder of what is compiled. */
export const LICENSES_FILE = 'THIRD-PARTY-LICENSES.txt';
/** What goes with every copy of a library: the license of Confection, its copyright notice, and the licenses of the software in the library. */
export const LICENSE_FILES = ['LICENSE', 'NOTICE', LICENSES_FILE] as const;
