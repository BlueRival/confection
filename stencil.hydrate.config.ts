// The build of the library together with the script that draws the components on a server. A library built this way takes over
// what the server drew. The build without it (stencil.config.ts) is the fast one for daily work.
import type { Config } from '@stencil/core';
import { config as library } from './stencil.config';

export const config: Config = { ...library, outputTargets: [...(library.outputTargets ?? []), { type: 'dist-hydrate-script', dir: 'dist/hydrate' }] };
