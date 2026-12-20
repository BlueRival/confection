// Runs Orca in containers. Orca reads one page at a time, with one keyboard and one voice, so the pages are dealt out over several containers.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';

const run = promisify(execFile);
const IMAGE = 'confection-screen-reader';
const FOLDER = import.meta.dirname;
// The size of the screen. listen.cjs opens a window of the same size and says why it is so tall.
const SCREEN = '1280x32000x24';
// Ends a container that hangs, in seconds. A whole run takes a small part of it.
const HANGS = 600;

const packageSchema = z.object({ devDependencies: z.object({ playwright: z.string() }) });

/** Builds the image, with the Playwright that package.json names. Docker keeps the image, so only a change of the Dockerfile or of a version takes time. */
export async function buildImage(root: string): Promise<void> {
  const { playwright } = packageSchema.parse(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))).devDependencies;
  await run('docker', ['build', '--quiet', '--tag', IMAGE, '--build-arg', `PLAYWRIGHT_VERSION=${playwright}`, FOLDER]);
}

/** Where the pages are, where the library is that they load, and where the answers go. */
export interface Folders {
  readonly pages: string;
  readonly dist: string;
  readonly heard: string;
}

/** Has Orca read the named pages in so many containers at once. Each page has its answer in the folder `heard` afterwards. */
export async function listen(pages: readonly string[], containers: number, at: Folders): Promise<void> {
  fs.mkdirSync(at.heard, { recursive: true });
  const dealt = Array.from({ length: Math.min(containers, pages.length) }, (_, turn) => pages.filter((_page, index) => index % containers === turn));
  const mounts = [`${at.pages}:/pages:ro`, `${at.dist}:/dist:ro`, `${at.heard}:/heard`, `${path.join(FOLDER, 'listen.cjs')}:/listen.cjs:ro`].flatMap(
    (mount) => ['--volume', mount],
  );
  await Promise.all(
    dealt.map((some) =>
      run(
        'docker',
        [
          'run',
          '--rm',
          '--init',
          '--shm-size',
          '1g',
          ...mounts,
          IMAGE,
          'timeout',
          String(HANGS),
          'xvfb-run',
          '-a',
          '-s',
          `-screen 0 ${SCREEN}`,
          'dbus-run-session',
          '--',
          'node',
          '/listen.cjs',
          some.join(','),
        ],
        { maxBuffer: 64 * 1024 * 1024 },
      ),
    ),
  );
}
