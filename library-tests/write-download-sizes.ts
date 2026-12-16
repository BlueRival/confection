// Records the download sizes of the current build in download-sizes.json, for the test of download sizes. Run it after a whole build.
import fs from 'node:fs';
import path from 'node:path';
import { measureDownloads } from './download-size.ts';

const sizes = measureDownloads(path.resolve(import.meta.dirname, '..', 'dist', 'components'));
fs.writeFileSync(path.join(import.meta.dirname, 'download-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);
console.log(`Recorded ${Object.keys(sizes.components).length} components; the whole library is ${sizes.total} KB.`);
