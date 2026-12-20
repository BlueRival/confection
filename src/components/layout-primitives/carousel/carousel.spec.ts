import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, click, heard, inside } from '../../../../spec-support/user.ts';
import { moveFrom, rangeAt } from './carousel.helpers.ts';
import './carousel.tsx';
import '../../cards/link-card/link-card.tsx';
import '../../media/image/image.tsx';
import { samples } from './carousel.samples.ts';

const doNothing = (): void => undefined;

// Items of 100 pixels with a gap of 10, in a row that shows three of them and a half.
const measures = { view: 370, item: 100, step: 110, count: 8 };

describe('the items that show', () => {
  it('counts only the items that show whole, and forgives a rounded place', () => {
    expect(rangeAt(0, measures)).toEqual({ first: 1, last: 3 });
    expect(rangeAt(109.2, measures)).toEqual({ first: 2, last: 4 });
    expect(rangeAt(50, measures)).toEqual({ first: 2, last: 3 });
    expect(rangeAt(500, measures)).toEqual({ first: 6, last: 8 });
  });

  it('names one item when the row is narrower than an item', () => {
    expect(rangeAt(110, { ...measures, view: 60 })).toEqual({ first: 2, last: 2 });
  });
});

describe('where a button goes', () => {
  it('goes on to the first item that does not show yet, and back by as many as fit', () => {
    expect(moveFrom(0, 'next', measures)).toBe(330);
    expect(moveFrom(330, 'previous', measures)).toBe(0);
  });

  it('stops at both ends', () => {
    expect(moveFrom(330, 'next', measures)).toBe(500);
    expect(moveFrom(110, 'previous', measures)).toBe(0);
  });
});

const stopped = (host: HTMLElement): (string | null)[] =>
  ['previous', 'next'].map((name) => inside(host, `[part=${name}-button]`).getAttribute('aria-disabled'));

const position = (host: HTMLElement): string | null | undefined => host.shadowRoot?.querySelector('[part=position]')?.textContent;

// The page of a spec file does not scroll, so the test puts the row where the browser would.
async function scrolledTo(host: HTMLElement, left: number): Promise<void> {
  const row = inside(host, '[part=row]');
  row.scrollLeft = left;
  row.dispatchEvent(new Event('scroll'));
  await rendered();
}

const items = (count: number): string => Array.from({ length: count }, (_, index) => `<p>Item ${index + 1}</p>`).join('');

describe('cf-carousel', () => {
  let restore = doNothing;
  let resized: () => Promise<void>;
  let places: ReturnType<typeof placeBoxes>['places'];
  let scrolls: ReturnType<typeof vi.fn<(to: ScrollToOptions) => void>>;

  beforeEach(() => {
    resized = mockResizes();
    const layout = placeBoxes({
      '.cf-carousel__row': [0, 0, 370, 100],
      '.cf-carousel__item:nth-child(2)': [110, 0, 100, 100],
      '.cf-carousel__item': [0, 0, 100, 100],
    });
    ({ places, restore } = layout);
    scrolls = vi.fn<(to: ScrollToOptions) => void>();
    vi.spyOn(Element.prototype, 'scrollTo').mockImplementation(scrolls as typeof Element.prototype.scrollTo);
  });

  afterEach(() => {
    restore();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  async function withItems(count: number, settings: Record<string, SettingValue> = { heading: 'Guides' }): Promise<HTMLElement> {
    const host = await mountElement('cf-carousel', settings, items(count));
    await resized();
    return host;
  }

  it('draws each item in a list, in the order of the page, under a name', async () => {
    const host = await withItems(3);
    expect(allInside(host, 'li slot').map((slot) => (slot as HTMLSlotElement).assignedElements()[0]?.textContent)).toEqual([
      'Item 1',
      'Item 2',
      'Item 3',
    ]);
    expect(inside(host, '[role=group]').getAttribute('aria-label')).toBe('Guides');
    expect(inside(host, 'h2').textContent).toBe('Guides');
    expect(inside(await withItems(3, { label: 'Pictures' }), '[role=group]').getAttribute('aria-label')).toBe('Pictures');
  });

  it('shows the buttons only when some items do not fit, also after an item is added', async () => {
    const host = await withItems(3);
    expect(position(host)).toBeUndefined();
    host.insertAdjacentHTML('beforeend', '<p>Item 4</p>');
    await rendered();
    await resized();
    expect(position(host)).toBe('1 to 3 of 4');
  });

  it('waits for items that arrive after it, and needs no buttons for only one', async () => {
    places['.cf-carousel__row'] = [0, 0, 90, 100];
    const host = await withItems(0, {});
    const seen = [position(host)];
    for (const item of ['Item 1', 'Item 2']) {
      host.insertAdjacentHTML('beforeend', `<p>${item}</p>`);
      await rendered();
      await resized();
      seen.push(position(host));
    }
    expect(seen).toEqual([undefined, undefined, '1 of 2']);
  });

  it('follows a swipe: the text, the buttons and one event for each change', async () => {
    const host = await withItems(8);
    const changes = heard(host, 'cf-items-change');
    expect(stopped(host)).toEqual(['true', null]);
    await scrolledTo(host, 110);
    await scrolledTo(host, 111);
    expect(position(host)).toBe('2 to 4 of 8');
    expect(stopped(host)).toEqual([null, null]);
    await scrolledTo(host, 500);
    expect(stopped(host)).toEqual([null, 'true']);
    expect(changes).toEqual([
      { first: 2, last: 4 },
      { first: 6, last: 8 },
    ]);
  });

  it('scrolls and says what shows after a press, and does nothing at the end', async () => {
    const host = await withItems(8);
    expect(inside(host, '[role=status]').textContent).toBe('');
    await click(inside(host, '[part=previous-button]'));
    expect(scrolls).not.toHaveBeenCalled();
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).toHaveBeenLastCalledWith({ left: 330 });
    expect(inside(host, '[role=status]').textContent).toBe('4 to 6 of 8');
  });

  it('counts a quick second press from where the first one goes, and a later one from where the reader is', async () => {
    const host = await withItems(8);
    await click(inside(host, '[part=next-button]'));
    await scrolledTo(host, 40);
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).toHaveBeenLastCalledWith({ left: 500 });
    await scrolledTo(host, 500);
    await scrolledTo(host, 110);
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).toHaveBeenLastCalledWith({ left: 440 });
  });

  it('counts from where the reader stopped the scroll of a press', async () => {
    const host = await withItems(8);
    await click(inside(host, '[part=next-button]'));
    await scrolledTo(host, 110);
    inside(host, '[part=row]').dispatchEvent(new Event('scrollend'));
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).toHaveBeenLastCalledWith({ left: 440 });
  });

  it('does nothing on a press when the row has lost its size since it was drawn', async () => {
    const host = await withItems(8);
    places['.cf-carousel__row'] = [0, 0, 0, 100];
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).not.toHaveBeenCalled();
    expect(inside(host, '[role=status]').textContent).toBe('');
  });

  it('scrolls the other way in a page that reads from right to left', async () => {
    const host = await withItems(8);
    inside(host, '[part=row]').style.direction = 'rtl';
    await scrolledTo(host, -110);
    expect(position(host)).toBe('2 to 4 of 8');
    await click(inside(host, '[part=next-button]'));
    expect(scrolls).toHaveBeenLastCalledWith({ left: -440 });
  });

  it('counts again when the row changes its width', async () => {
    const host = await withItems(8);
    places['.cf-carousel__row'] = [0, 0, 210, 100];
    await resized();
    expect(position(host)).toBe('1 to 2 of 8');
  });
});

checkContract(import.meta.dirname, samples, {
  // The buttons show only where there is a layout to measure, and the label is used only without a heading. Both have tests above.
  slots: [''],
  parts: ['icon', 'next-button', 'position', 'previous-button'],
  settings: ['label'],
  classes: ['cf-carousel__controls', 'cf-carousel__position'],
});
