// The step after the Stencil build (finish-library.ts). Usage: node builder/after-build.ts.
import path from 'node:path';
import { finishLibrary } from './finish-library.ts';

await finishLibrary(path.resolve(import.meta.dirname, '..'));
