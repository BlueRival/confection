// The tests of the built library in a browser: the contact sheet loaded once for each way an application loads the library. Each page loads in a tab
// of its own, all at once in one browser, and has no error of any kind. They need a whole build (npm run build:all). Which pages fail says where to
// look: all four is the library itself, the plain page alone is how the page loads it, one framework alone is the wrappers of that framework.
import path from 'node:path';
import { chromium } from 'playwright';
import { beforeAll, describe, expect, it } from 'vitest';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { loadPage } from './load-page.ts';
import type { PageReport } from './load-page.ts';
import { TARGETS, writePage } from './pages.ts';
import type { Target } from './pages.ts';
import { leftOutOf } from '../builder/builders/prefix/left-out.ts';
import { values } from '../src/generated/values.ts';
import { readSamples } from './samples.ts';
import { readSheet } from './sheet.ts';
import type { Sheet } from './sheet.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
// Each run has a folder of its own for its pages, so two runs at once do not write the same files. The run removes it when it is done.
const PAGES = path.join(ROOT, '.frameworks', String(process.pid));
const ANGULAR_PACKAGES = path.join(ROOT, 'wrappers', 'angular', 'node_modules');

let sheet: Sheet;
const reports = new Map<Target, PageReport>();
const reportOf = (target: Target): PageReport => {
  const report = reports.get(target);
  if (report === undefined) throw new Error(`The ${target} page was not loaded`);
  return report;
};

beforeAll(async () => {
  const source = path.join(ROOT, 'src');
  sheet = readSheet(DIST, await readSamples(source, leftOutOf(values.brand, path.join(source, 'components'))));
  await Promise.all(TARGETS.map((target) => writePage(target, sheet, path.join(PAGES, target), { root: ROOT, angularPackages: ANGULAR_PACKAGES })));
  const browser = await chromium.launch();
  try {
    const loaded = await Promise.all(TARGETS.map((target) => loadPage(browser, { page: path.join(PAGES, target), dist: DIST, samples: sheet.samples.map((sample) => ({ settings: sample.settings, inner: sample.inner })) })));
    TARGETS.forEach((target, index) => reports.set(target, given(loaded[index])));
  } finally {
    await browser.close();
    removeInside(ROOT, PAGES);
  }
});

const given = (report: PageReport | undefined): PageReport => {
  if (report === undefined) throw new Error('A page gave no report');
  return report;
};

describe.each(TARGETS)('the contact sheet loaded with %s', (target) => {
  it('has no error of any kind', () => {
    expect(reportOf(target).errors).toEqual([]);
  });

  it('holds every token, every component, every class, and every sample of the sheet', () => {
    expect(reportOf(target).counts).toEqual({ token: sheet.tokens.length, component: sheet.components.length, class: sheet.classes.length, sample: sheet.samples.length });
  });

  it('gives every token a value', () => {
    expect(reportOf(target).tokensWithNoValue).toEqual([]);
  });

  it('defines and renders every component', () => {
    expect(reportOf(target).componentsNotDefined).toEqual([]);
    expect(reportOf(target).componentsNotRendered).toEqual([]);
  });

  it('gives every class of the stylesheet a box on the page', () => {
    expect(reportOf(target).classesWithNoBox).toEqual([]);
  });

  it('sets every setting of every sample on its component', () => {
    expect(reportOf(target).settingsNotSet).toEqual([]);
  });

  it('draws something for every sample', () => {
    expect(reportOf(target).samplesThatDrawNothing).toEqual([]);
  });
});
