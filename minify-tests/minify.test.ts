// A spot check of the library built with minify and obfuscate: four kinds of components on one page in a browser, with no error of any kind. What each
// component does is tested elsewhere, on the same source; this is for what the two options could break. The build holds these four components alone,
// so it takes seconds. It has a folder of its own, and dist of the library stays as it is.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { chromium } from 'playwright';
import { beforeAll, expect, it } from 'vitest';
import { buildLibrary } from '../builder/build-library.ts';
import { parseConfig } from '../builder/config/parse-config.ts';
import { finishLibrary } from '../builder/finish-library.ts';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { loadPage } from '../framework-tests/load-page.ts';
import type { PageReport } from '../framework-tests/load-page.ts';
import { writePage } from '../framework-tests/pages.ts';
import { readSamples } from '../framework-tests/samples.ts';
import { readSheet } from '../framework-tests/sheet.ts';
import type { Sheet } from '../framework-tests/sheet.ts';

// An action, a form field, a window and a chart.
const ELEMENTS = ['button', 'select', 'modal-dialog', 'bar-chart'];

const PROJECT = path.resolve(import.meta.dirname, '..');
const ROOT = path.join(PROJECT, '.minify');
const DIST = path.join(ROOT, 'dist');
const run = promisify(execFile);

// The source with the scripts of these elements alone. The stylesheets of the others stay, because an element may use one.
const COMPONENTS = path.join(PROJECT, 'src', 'components') + path.sep;
const GENERATED = path.join(PROJECT, 'src', 'generated');
const isOfAnother = (file: string): boolean => file.startsWith(COMPONENTS) && /\.(tsx|samples\.ts)$/.test(file) && !ELEMENTS.includes(path.basename(path.dirname(file)));

let sheet: Sheet;
let report: PageReport;

beforeAll(async () => {
  removeInside(PROJECT, ROOT);
  fs.cpSync(path.join(PROJECT, 'src'), path.join(ROOT, 'src'), { recursive: true, filter: (file) => file !== GENERATED && !isOfAnother(file) });
  for (const file of ['package.json', 'tsconfig.json', 'tsconfig.build.json']) fs.copyFileSync(path.join(PROJECT, file), path.join(ROOT, file));
  fs.copyFileSync(path.join(import.meta.dirname, 'stencil.config.ts'), path.join(ROOT, 'stencil.config.ts'));
  await buildLibrary(ROOT, parseConfig({ minify: true, obfuscate: true, sourceMaps: false }));
  await run(path.join(PROJECT, 'node_modules', '.bin', 'stencil'), ['build'], { cwd: ROOT });
  await finishLibrary(ROOT);

  sheet = readSheet(DIST, await readSamples(path.join(ROOT, 'src'), () => false));
  const page = path.join(ROOT, 'page');
  await writePage('plain', sheet, page, { root: ROOT, angularPackages: '' });
  const browser = await chromium.launch();
  try {
    report = await loadPage(browser, { page, dist: DIST, samples: sheet.samples.map(({ settings, inner }) => ({ settings, inner })), watched: false, alone: false, scheme: 'light' });
  } finally {
    await browser.close();
  }
});

it('has no private name of the source in the scripts', () => {
  const declared = /private (?:readonly )?(\w+) = /.exec(fs.readFileSync(path.join(PROJECT, 'src', 'components', 'inputs', 'select', 'select.tsx'), 'utf8'))?.[1] ?? '';
  expect(declared).not.toBe('');
  expect(fs.readFileSync(path.join(DIST, 'components', `${sheet.prefix}-select.js`), 'utf8')).not.toContain(`this.${declared}`);
});

it('has no error of any kind on the page', () => {
  expect(report.errors).toEqual([]);
});

it('defines, sets and draws every component on the page', () => {
  expect(report.counts).toMatchObject({ component: ELEMENTS.length, sample: sheet.samples.length });
  expect([report.componentsNotDefined, report.componentsNotRendered, report.settingsNotSet, report.samplesThatDrawNothing, report.samplesThatLeaveTheirRoom]).toEqual([[], [], [], [], []]);
});
