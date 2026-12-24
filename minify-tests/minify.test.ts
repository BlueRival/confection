// A spot check of what the command `confection build` writes for a user, with minify and obfuscate on: four kinds of components on one page in a browser,
// with no error of any kind. What each
// component does is tested elsewhere, on the same source; this is for what the two options could break. The build holds these four components alone,
// so it takes seconds. It has a folder of its own, and dist of the library stays as it is.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { beforeAll, expect, it } from 'vitest';
import { z } from 'zod';
import { buildPackage } from '../builder/command/build-package.ts';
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
const LIBRARY = path.join(ROOT, 'library');
const DIST = path.join(LIBRARY, 'dist');

// The source with the scripts of these elements alone. The stylesheets of the others stay, because an element may use one.
const COMPONENTS = path.join(PROJECT, 'src', 'components') + path.sep;
const isPart = (file: string): boolean =>
  !(file.startsWith(COMPONENTS) && /\.(tsx|samples\.ts)$/.test(file) && !ELEMENTS.includes(path.basename(path.dirname(file))));

let sheet: Sheet;
let report: PageReport;

beforeAll(async () => {
  removeInside(PROJECT, ROOT);
  fs.mkdirSync(ROOT);
  fs.writeFileSync(path.join(ROOT, 'config.json'), JSON.stringify({ minify: true, obfuscate: true, sourceMaps: false }));
  await buildPackage({ confection: PROJECT, application: ROOT }, { config: 'config.json', out: 'library', isPart });

  const samples = (await readSamples(path.join(PROJECT, 'src'))).filter(({ element }) => ELEMENTS.includes(element));
  sheet = readSheet(DIST, samples);
  const page = path.join(ROOT, 'page');
  await writePage('plain', sheet, page, { root: LIBRARY, angularPackages: '' });
  const browser = await chromium.launch();
  try {
    report = await loadPage(browser, {
      page,
      dist: DIST,
      samples: sheet.samples.map(({ settings, inner }) => ({ settings, inner })),
      watched: false,
      alone: false,
      scheme: 'light',
    });
  } finally {
    await browser.close();
  }
});

it('has no private name of the source in the scripts', () => {
  const declared =
    /private (?:readonly )?(\w+) = /.exec(fs.readFileSync(path.join(PROJECT, 'src', 'components', 'inputs', 'select', 'select.tsx'), 'utf8'))?.[1] ??
    '';
  expect(declared).not.toBe('');
  expect(fs.readFileSync(path.join(DIST, 'components', `${sheet.prefix}-select.js`), 'utf8')).not.toContain(`this.${declared}`);
});

it('has no error of any kind on the page', () => {
  expect(report.errors).toEqual([]);
});

it('defines, sets and draws every component on the page', () => {
  expect(report.counts).toMatchObject({ component: ELEMENTS.length, sample: sheet.samples.length });
  expect([
    report.componentsNotDefined,
    report.componentsNotRendered,
    report.settingsNotSet,
    report.samplesThatDrawNothing,
    report.samplesThatLeaveTheirRoom,
  ]).toEqual([[], [], [], [], []]);
});

it('is a package of its own, with the name of its folder and with nothing to install besides', () => {
  const written = z
    .object({ name: z.string(), dependencies: z.unknown() })
    .partial()
    .parse(JSON.parse(fs.readFileSync(path.join(LIBRARY, 'package.json'), 'utf8')));
  expect(written).toEqual({ name: 'library' });
  const scripts = ['react', 'vue'].flatMap((framework) =>
    fs
      .readdirSync(path.join(DIST, framework))
      .filter((file) => file.endsWith('.js'))
      .map((file) => fs.readFileSync(path.join(DIST, framework, file), 'utf8')),
  );
  const packages = scripts.flatMap((script) => [...script.matchAll(/from\s*["'](\w+)/g)].map((found) => found[1] ?? ''));
  expect([...new Set(packages)].toSorted()).toEqual(['library', 'react', 'vue']);
});
