import { afterEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside } from '../../../../spec-support/user.ts';
import { placeItems } from './masonry.helpers.ts';
import './masonry.tsx';
import { samples } from './masonry.samples.ts';

const doNothing = (): void => undefined;

describe('placing the items', () => {
  it('puts each item in the shortest column, and in the first one when several are as short', () => {
    expect(placeItems([100, 50, 80, 20], 3, 10)).toEqual([
      { column: 0, top: 0 },
      { column: 1, top: 0 },
      { column: 2, top: 0 },
      { column: 1, top: 60 },
    ]);
    expect(placeItems([30, 30, 30], 2, 10).map(({ column }) => column)).toEqual([0, 1, 0]);
  });

  it('never starts an item above the one before it', () => {
    const tops = placeItems([300, 20, 180, 20, 20, 400, 90, 10, 10, 60], 4, 16).map(({ top }) => top);
    expect(tops).toEqual([...tops].toSorted((a, b) => a - b));
  });

  it('puts the items under each other, with the gap between them, when there is one column', () => {
    expect(placeItems([100, 50, 80], 1, 10).map(({ top }) => top)).toEqual([0, 110, 170]);
  });
});

const placesOf = (host: HTMLElement): string[] =>
  allInside(host, '[part=item]').map((item) => `${item.style.getPropertyValue('--_column')} at ${item.style.getPropertyValue('--_top')}`);

// The page of a spec file computes no grid, so the columns and the gap that the stylesheet gives are stated here. Like a browser, this counts the columns that
// placed items are in as well.
const columns = (count: number): void => {
  vi.spyOn(window, 'getComputedStyle').mockImplementation((grid) => {
    const used = [...grid.querySelectorAll<HTMLElement>('.cf-masonry__item')].map((item) => Number(item.style.getPropertyValue('--_column')));
    const all = grid.classList.contains('cf-masonry--placed') ? Math.max(count, ...used) : count;
    return { gridTemplateColumns: Array(all).fill('280px').join(' '), rowGap: '24px' } as CSSStyleDeclaration;
  });
};

describe('a masonry on the page', () => {
  let restore = doNothing;
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    restore();
  });

  async function laidOut(
    count: number,
  ): Promise<{ host: HTMLElement; resized: () => Promise<void>; places: ReturnType<typeof placeBoxes>['places'] }> {
    const resized = mockResizes();
    columns(count);
    const layout = placeBoxes({
      '.cf-masonry': [0, 0, 600, 500],
      '.cf-masonry__item:first-child': [0, 0, 280, 200],
      '.cf-masonry__item': [0, 0, 280, 100],
    });
    restore = layout.restore;
    return { host: await mountElement('cf-masonry', {}, '<p>One</p><p>Two</p><p>Three</p>'), resized, places: layout.places };
  }

  it('draws the items in the order of the page, each in a column', async () => {
    const { host } = await laidOut(2);
    expect(allInside(host, 'slot').map((slot) => (slot as HTMLSlotElement).assignedElements()[0]?.textContent)).toEqual(['One', 'Two', 'Three']);
    expect(placesOf(host)).toEqual(['1 at 0px', '2 at 0px', '2 at 124px']);
  });

  it('places the items again when the number of columns changes, and when an item grows', async () => {
    const { host, resized, places } = await laidOut(2);
    columns(1);
    await resized();
    expect(placesOf(host)).toEqual(['1 at 0px', '1 at 224px', '1 at 348px']);
    places['.cf-masonry__item:first-child'] = [0, 0, 280, 300];
    await resized();
    expect(placesOf(host)).toEqual(['1 at 0px', '1 at 324px', '1 at 448px']);
  });

  it('gives an added item its place, and takes away the place of a removed one', async () => {
    const { host } = await laidOut(3);
    host.insertAdjacentHTML('beforeend', '<p>Four</p>');
    await rendered();
    await rendered();
    expect(placesOf(host)).toEqual(['1 at 0px', '2 at 0px', '3 at 0px', '2 at 124px']);
    host.firstElementChild?.remove();
    await rendered();
    await rendered();
    expect(allInside(host, 'slot').map((slot) => (slot as HTMLSlotElement).assignedElements()[0]?.textContent)).toEqual(['Two', 'Three', 'Four']);
  });

  it('goes in rows of one height when the page asks for that, and then puts no item in a column', async () => {
    const resized = mockResizes();
    columns(2);
    const layout = placeBoxes({ '.cf-masonry': [0, 0, 600, 500], '.cf-masonry__item': [0, 0, 280, 100] });
    restore = layout.restore;
    const host = await mountElement('cf-masonry', { direction: 'rows', rowHeight: 'lg' }, '<p>One</p><p>Two</p><p>Three</p>');
    await resized();
    expect(inside(host, '[part=grid]').className).toBe('cf-masonry cf-masonry--rows cf-masonry--row-lg');
    expect(placesOf(host)).toEqual([' at ', ' at ', ' at ']);
    expect(allInside(host, 'slot').map((slot) => (slot as HTMLSlotElement).assignedElements()[0]?.textContent)).toEqual(['One', 'Two', 'Three']);
  });

  it('takes the places of the columns away when the direction changes to rows', async () => {
    const { host } = await laidOut(2);
    host.setAttribute('direction', 'rows');
    await rendered();
    expect(inside(host, '[part=grid]').className).toBe('cf-masonry cf-masonry--rows');
    expect(placesOf(host)).toEqual([' at ', ' at ', ' at ']);
  });

  it('stays a plain grid while it is hidden', async () => {
    const host = await mountElement('cf-masonry', {}, '<p>One</p>');
    expect(inside(host, '[part=grid]').className).toBe('cf-masonry');
  });
});

// The height of a row shows in rows only, and the first sample goes in columns.
checkContract(import.meta.dirname, samples, {
  classes: ['cf-masonry--placed', 'cf-masonry--row-lg'],
  settings: ['rowHeight'],
  slots: [''],
});
