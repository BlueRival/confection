// The grid with a side column in each engine: the side column takes a third or a quarter beside the main column, and goes under or above it when the grid is narrow.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, registerLibrary } from './open-library.ts';

const grid = (id: string, classes: string, cells: readonly string[]): string =>
  `<div id="${id}" class="cf-grid ${classes}">${cells.map((cell) => `<div data-cell="${cell}" style="height: 40px"></div>`).join('')}</div>`;
const BODY = `<div id="frame" class="cf-container cf-container--flush">
  ${grid('end', 'cf-grid--side-end', ['main', 'side'])}
  ${grid('start', 'cf-grid--side-start', ['side', 'main'])}
  ${grid('narrow', 'cf-grid--side-end cf-grid--side-narrow', ['main', 'side'])}
</div>`;

describe.each(ENGINE_NAMES)('a grid with a side column in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  /** The lines of a grid in a frame of this width, each with its cells as "name:share", the share of the width in percent. */
  const linesOf = (id: string, width: number): Promise<string[]> =>
    page.evaluate(
      ([name, size]) => {
        document.getElementById('frame')?.style.setProperty('width', `${size}px`);
        const lines = new Map<number, string[]>();
        for (const cell of document.getElementById(name)?.children ?? []) {
          const box = cell.getBoundingClientRect();
          const share = Math.round((box.width / size) * 100);
          lines.set(Math.round(box.top), [...(lines.get(Math.round(box.top)) ?? []), `${cell.getAttribute('data-cell')}:${share}`]);
        }
        return [...lines.entries()].toSorted(([one], [other]) => one - other).map(([, cells]) => cells.join(' '));
      },
      [id, width] as const,
    );

  it('gives the side column a third of a wide grid, at the end or at the start', async () => {
    expect([await linesOf('end', 1224), await linesOf('start', 1224)]).toEqual([['main:65 side:33'], ['side:33 main:65']]);
  });

  it('gives a narrow side column a quarter', async () => {
    expect(await linesOf('narrow', 1224)).toEqual(['main:74 side:25']);
  });

  it('puts the columns one under the other in the order of the page when the grid is narrow', async () => {
    expect([await linesOf('end', 640), await linesOf('start', 640)]).toEqual([
      ['main:100', 'side:100'],
      ['side:100', 'main:100'],
    ]);
  });
});
