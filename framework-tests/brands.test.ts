// The tests of the built library in the look of six brands: two at the far ends of the four controls (color, font, corners, lines), and four ordinary
// ones. A brand changes the stylesheet and no component, so one framework shows it: the plain page. Each brand is checked for what a brand can
// break: a text its colors make hard to read, and a part that its font, its corners, or its lines push off the page. Every engine does the second.
// The first is about colors, which every engine computes the same, and it takes two whole pages for each brand, so Chromium alone does it.
import path from 'node:path';
import { beforeAll, describe, expect, inject, it } from 'vitest';
import { removeInside } from '../builder/pipeline/remove-tree.ts';
import { launch } from '../library-tests/engines.ts';
import { BRAND_NAMES, familiesOf, writeBrands } from './brands.ts';
import type { Brand } from './brands.ts';
import { loadBrandPage } from './load-page.ts';
import type { BrandReport, PageFolders } from './load-page.ts';
import { writeNarrowPage } from './pages.ts';
import { readSamples } from './samples.ts';
import { readSheet } from './sheet.ts';
import { WIDTHS, loadNarrowPage, samplesWithFaults } from './widths.ts';
import type { WidthReport } from './widths.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
// Each run has a folder of its own for its pages, so two runs at once do not write the same files. The run removes it when it is done.
const PAGES = path.join(ROOT, '.frameworks', `brands-${process.pid}`);

const SCHEMES = ['light', 'dark'] as const;
const READS_COLORS = inject('engine') === 'chromium';

interface Reports {
  /** One for each scheme, and none in an engine that does not read the colors. */
  readonly colors: readonly BrandReport[];
  readonly widths: WidthReport;
}
const reports = new Map<Brand, Reports>();
const reportOf = (brand: Brand): Reports => {
  const report = reports.get(brand);
  if (report === undefined) {
    throw new Error(`The pages of the brand ${brand} were not loaded`);
  }
  return report;
};

beforeAll(async () => {
  const { samples } = readSheet(DIST, await readSamples(path.join(ROOT, 'src')));
  const roots = { root: ROOT, angularPackages: path.join(ROOT, 'wrappers', 'angular', 'node_modules') };
  const [all, narrow, brands] = [path.join(PAGES, 'all'), path.join(PAGES, 'widths'), path.join(PAGES, 'brands')];
  const browser = await launch(inject('engine'));
  const load = async (name: Brand): Promise<void> => {
    const at = (page: string): PageFolders => ({ page, dist: DIST, brand: path.join(brands, name) });
    const schemes = READS_COLORS ? SCHEMES : [];
    const [colors, widths] = await Promise.all([
      Promise.all(schemes.map((scheme) => loadBrandPage(browser, at(all), scheme))),
      loadNarrowPage(browser, at(narrow)),
    ]);
    reports.set(name, { colors, widths });
  };
  try {
    await Promise.all([writeBrands(ROOT, brands), writeNarrowPage(samples, all, roots), writeNarrowPage(samplesWithFaults(samples), narrow, roots)]);
    await Promise.all(BRAND_NAMES.map(load));
  } finally {
    await browser.close();
    removeInside(ROOT, PAGES);
  }
});

describe.each(BRAND_NAMES)('the library in the look of the brand %s', (brand) => {
  it('has no error of any kind', () => {
    const { colors, widths } = reportOf(brand);
    expect([...colors, widths].flatMap((page) => page.errors)).toEqual([]);
  });

  if (READS_COLORS) {
    it('draws its code in the plain font of the brand, on the page of every sample', () => {
      expect(reportOf(brand).colors[0]?.fonts).toContain(familiesOf(brand).plain);
    });

    it.each(SCHEMES)('draws every text that is meant to be read with enough contrast in the %s theme', (scheme) => {
      const report = reportOf(brand).colors[SCHEMES.indexOf(scheme)];
      expect(report?.checked).toBeGreaterThan(0);
      expect(report?.below).toEqual([]);
    });
  }

  it('draws its headings and its text in the font families of the brand', () => {
    const { headings, body } = familiesOf(brand);
    expect(reportOf(brand).widths.fonts).toEqual(expect.arrayContaining([headings, body]));
  });

  it.each(WIDTHS)('runs nothing off the window and lets no two boxes touch at %i pixels', (width) => {
    expect(reportOf(brand).widths.faults[String(width)]).toEqual([]);
  });
});
