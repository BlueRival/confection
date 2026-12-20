// The tests of the built library in a browser: the contact sheet loaded once for each way an application loads the library. Each page loads in a tab
// of its own, all at once in one browser, and has no error of any kind. They need a whole build (npm run build:all). Which pages fail says where to
// look: all four is the library itself, the plain page alone is how the page loads it, one framework alone is the wrappers of that framework.
// All of it runs once in each engine, and the pages of one engine are compared with each other, never with those of another.
import path from 'node:path';
import { beforeAll, describe, expect, inject, it } from 'vitest';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { launch } from '../library-tests/engines.ts';
import { loadPage } from './load-page.ts';
import type { PageReport } from './load-page.ts';
import { differences } from './drawing.ts';
import { TARGETS, writeNarrowPage, writePage } from './pages.ts';
import type { Target } from './pages.ts';
import { readSamples } from './samples.ts';
import { readSheet } from './sheet.ts';
import { WIDTHS, loadNarrowPage, samplesWithFaults } from './widths.ts';
import type { WidthReport } from './widths.ts';
import { readShow } from './show.ts';
import type { Sheet } from './sheet.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
// Each run has a folder of its own for its pages, so two runs at once do not write the same files. The run removes it when it is done.
const PAGES = path.join(ROOT, '.frameworks', String(process.pid));
const ANGULAR_PACKAGES = path.join(ROOT, 'wrappers', 'angular', 'node_modules');

// The page that does what comes out the same on every page: it shows each modal window of the samples alone, and reads the contrast of every text.
// The window and the colors are the library's own, so one page does them.
const ALONE: Target = 'plain';
const FRAMEWORKS = TARGETS.filter((target) => target !== ALONE);

// The dark theme changes colors only, so one page shows it: the plain page, with the system of the reader asking for dark.
let dark: PageReport;

// The contact sheet of the elements that have had a fault at some width of the window, at each of the widths.
let widths: WidthReport;

let sheet: Sheet;
const reports = new Map<Target, PageReport>();
const reportOf = (target: Target): PageReport => {
  const report = reports.get(target);
  if (report === undefined) {
    throw new Error(`The ${target} page was not loaded`);
  }
  return report;
};

beforeAll(async () => {
  const source = path.join(ROOT, 'src');
  sheet = readSheet(DIST, await readSamples(source));
  const roots = { root: ROOT, angularPackages: ANGULAR_PACKAGES };
  const narrow = path.join(PAGES, 'widths');
  await Promise.all([
    ...TARGETS.map((target) => writePage(target, sheet, path.join(PAGES, target), roots)),
    writeNarrowPage(samplesWithFaults(sheet.samples), narrow, roots),
  ]);
  const show = readShow(process.env);
  const browser = await launch(inject('engine'), { headless: !show.watched, slowMo: show.pause });
  try {
    const samples = sheet.samples.map((sample) => ({ settings: sample.settings, inner: sample.inner }));
    const load = (target: Target, scheme: 'light' | 'dark' = 'light'): Promise<PageReport> =>
      loadPage(browser, { page: path.join(PAGES, target), dist: DIST, samples, watched: show.watched, alone: target === ALONE, scheme });
    if (show.watched) {
      for (const target of TARGETS) {
        reports.set(target, await load(target));
      }
      dark = await load(ALONE, 'dark');
      widths = await loadNarrowPage(browser, { page: narrow, dist: DIST });
    } else {
      const [light, darkPage, narrowPage] = await Promise.all([
        Promise.all(TARGETS.map((target) => load(target))),
        load(ALONE, 'dark'),
        loadNarrowPage(browser, { page: narrow, dist: DIST }),
      ]);
      light.forEach((report, index) => reports.set(given(TARGETS[index]), report));
      dark = darkPage;
      widths = narrowPage;
    }
  } finally {
    await browser.close();
    removeInside(ROOT, PAGES);
  }
});

const given = (target: Target | undefined): Target => {
  if (target === undefined) {
    throw new Error('A report has no page');
  }
  return target;
};

describe.each(TARGETS)('the contact sheet loaded with %s', (target) => {
  it('has no error of any kind', () => {
    expect(reportOf(target).errors).toEqual([]);
  });

  it('holds every token, every component, every class, and every sample of the sheet', () => {
    expect(reportOf(target).counts).toEqual({
      token: sheet.tokens.length,
      component: sheet.components.length,
      class: sheet.classes.length,
      sample: sheet.samples.length,
    });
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

  it('keeps what each sample draws inside the room of that sample, so no sample covers another', () => {
    expect(reportOf(target).samplesThatLeaveTheirRoom).toEqual([]);
  });

  it('opens the modal windows of the samples that have one, the same ones as every other page', () => {
    expect(reportOf(target).modals.length).toBeGreaterThan(0);
    expect(reportOf(target).modals).toEqual(reportOf(ALONE).modals);
  });
});

it('shows each modal window of the samples alone, inside the window of the browser, and closes it', () => {
  expect(reportOf(ALONE).modalsNotShown).toEqual([]);
});

it('draws every text that is meant to be read with enough contrast against what is behind it', () => {
  expect(reportOf(ALONE).textsChecked).toBeGreaterThan(0);
  expect(reportOf(ALONE).textsBelowContrast).toEqual([]);
});

it('keeps a sentence given to a component together when it has a link or a bold word in it', () => {
  expect(reportOf(ALONE).brokenSentences).toEqual([]);
});

it('has a space between two words on a line that look apart, so a screen reader does not read them as one', () => {
  expect(reportOf(ALONE).wordsReadAsOne).toEqual([]);
});

it('turns every arrow to the left or right around in a page written right to left', () => {
  expect(reportOf(ALONE).arrows.checked).toBeGreaterThan(0);
  expect(reportOf(ALONE).arrows.notTurned).toEqual([]);
});

it('lays out what is in a slot for the width that is there, and not for the width of the page', () => {
  expect(reportOf(ALONE).slotWidths.asked).toBeGreaterThan(0);
  expect(reportOf(ALONE).slotWidths.wrong).toEqual([]);
});

describe.each(FRAMEWORKS)('the samples drawn with %s', (target) => {
  it('look the same as on the plain page', () => {
    expect(differences(reportOf(ALONE).drawings, reportOf(target).drawings)).toEqual([]);
  });
});

describe('the contact sheet of the elements that have had a fault at some width', () => {
  it('has no error of any kind', () => {
    expect(widths.errors).toEqual([]);
  });

  it.each(WIDTHS)('runs nothing off the window and lets no two boxes touch at %i pixels', (width) => {
    expect(widths.faults[String(width)]).toEqual([]);
  });
});

describe('the contact sheet in the dark theme', () => {
  it('shows the dark theme', () => {
    expect(dark.background).not.toEqual(reportOf(ALONE).background);
  });

  it('has no error of any kind', () => {
    expect(dark.errors).toEqual([]);
  });

  it('shows each modal window of the samples alone, inside the window of the browser, and closes it', () => {
    expect(dark.modalsNotShown).toEqual([]);
  });

  it('draws every text that is meant to be read with enough contrast against what is behind it', () => {
    expect(dark.textsChecked).toBeGreaterThan(0);
    expect(dark.textsBelowContrast).toEqual([]);
  });
});
