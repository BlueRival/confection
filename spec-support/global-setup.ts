// Runs once before the spec files: it builds what a build generates, for the config of the spec files, in the root of the spec files.
import fs from 'node:fs';
import path from 'node:path';
import { buildLibrary } from '../builder/build-library.ts';
import { parseConfig } from '../builder/config/parse-config.ts';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { ROOT, SOURCE, SPEC_ROOT } from './spec-root.ts';

export default async function setup(): Promise<void> {
  removeInside(ROOT, SPEC_ROOT);
  fs.mkdirSync(path.join(SPEC_ROOT, 'src'), { recursive: true });
  for (const name of fs.readdirSync(SOURCE).filter((one) => one !== 'generated')) fs.symlinkSync(path.join(SOURCE, name), path.join(SPEC_ROOT, 'src', name));
  const config: unknown = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'config.json'), 'utf8'));
  await buildLibrary(SPEC_ROOT, parseConfig(config));
}
