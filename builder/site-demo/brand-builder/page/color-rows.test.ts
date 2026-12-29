// @vitest-environment happy-dom
// The colors of the visitor in the first step of the brand builder: a list in the order of their priority, which the visitor sorts.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { valueAt } from '../brand-file.ts';
import { useLine } from '../color-uses.ts';
import { announcedMove, handleName, INTRO, labelOf, moveDownName, moveUpName, removeName } from './color-words.ts';
import type { Place } from './color-words.ts';
import { find } from './dom.ts';
import { brandNow, button, enter, openBuilder, openFile, press, setPages, stepShown } from './test-page.ts';

const colorRows = (): readonly HTMLElement[] => [...document.querySelectorAll<HTMLElement>('.builder__color')];
const inRow = (index: number, selector: string): HTMLElement => find(selector, colorRows()[index]);
const opener = (index: number): HTMLElement => inRow(index, '.builder__color-open');
const handle = (index: number): HTMLElement => inRow(index, '.builder__handle');
const editors = (): readonly HTMLElement[] => colorRows().map((_, index) => inRow(index, '.builder__color-edit'));
/** The label, the code and the use that a row shows. */
const shownIn = (index: number): readonly string[] => ['name', 'code', 'use'].map((part) => inRow(index, `.builder__color-${part}`).textContent);
const useIn = (index: number): string => shownIn(index)[2] ?? '';
const codes = (): readonly string[] => colorRows().map((_, index) => shownIn(index)[1] ?? '');
/** The handle, the two buttons that move a row, and the one that removes it. */
const movers = (index: number): readonly HTMLElement[] =>
  ['.builder__handle', '.builder__color-up', '.builder__color-down', '.builder__color-remove'].map((selector) => inRow(index, selector));
const placeOf = (index: number, count: number): Place => ({ label: labelOf(index), place: index + 1, count });
const addColors = async (count: number): Promise<void> => {
  for (let added = 0; added < count; added += 1) {
    await press(button('Add a color'));
  }
};
const key = async (element: HTMLElement, name: string): Promise<void> => {
  element.dispatchEvent(new KeyboardEvent('keydown', { key: name, cancelable: true }));
  await vi.runAllTimersAsync();
};
const blocked = (name: string): boolean => Reflect.get(button(name), 'disabled') === true;

beforeEach(async () => {
  vi.useFakeTimers();
  await openBuilder(setPages());
});
afterEach(() => vi.useRealTimers());

describe('the colors of the visitor, in the first step', () => {
  it('start with one, which cannot be removed or moved', () => {
    expect(colorRows()).toHaveLength(1);
    expect(find('cf-color-picker', colorRows()[0])).toMatchObject({ label: labelOf(0), value: '#2557D6' });
    expect(shownIn(0)).toEqual([labelOf(0), '#2557D6', useLine('primary')]);
    expect(movers(0).every((one) => one.hidden)).toBe(true);
  });

  it('get one more, change, and lose one', async () => {
    await press(button('Add a color'));
    expect(colorRows()).toHaveLength(2);
    await enter(find('cf-color-picker', colorRows()[1]), '#aa2233');
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#2557D6' }, { hex: '#AA2233' }]);
    expect(shownIn(1).slice(0, 2)).toEqual([labelOf(1), '#AA2233']);
    await press(button(removeName(placeOf(0, 2))));
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#AA2233' }]);
    expect(colorRows()).toHaveLength(1);
  });

  it('say in each row what the pages use the color for, and why a gray has no use', async () => {
    await addColors(2);
    expect([useIn(0), useIn(1), useIn(2)]).toEqual([useLine('primary'), useLine('accent'), useLine('unused')]);
    await enter(find('cf-color-picker', colorRows()[2]), '#808080');
    expect(useIn(2)).toBe(useLine('no-hue'));
  });

  it('say that buttons and links use the main color of a brand file that lists its color families itself, and nothing for its other colors', async () => {
    await openFile('{"color":{"brand":[{"name":"red","hex":"#AA0000"},{"name":"sea","hex":"#0055AA"}],"families":[]}}');
    expect([useIn(0), useIn(1)]).toEqual([useLine('primary'), '']);
  });

  it('wait for a color code that is being typed', async () => {
    await enter(find('cf-color-picker', colorRows()[0]), '');
    expect(valueAt(brandNow(), 'color.seeds.keys.0.hex')).toBe('#2557D6');
  });

  it('open in their row, one at a time: the color area stands in the page with no popup, and Close closes it', async () => {
    await addColors(1);
    expect(editors().map((one) => one.hidden)).toEqual([true, true]);
    await press(opener(1));
    expect(editors().map((one) => one.hidden)).toEqual([true, false]);
    expect(opener(1).ariaExpanded).toBe('true');
    expect(find('cf-color-picker', colorRows()[1])).toMatchObject({ inline: true, label: labelOf(1) });
    await press(opener(0));
    expect(editors().map((one) => one.hidden)).toEqual([false, true]);
    await press(button('Close', colorRows()[0]));
    expect(editors().map((one) => one.hidden)).toEqual([true, true]);
    expect(opener(0).ariaExpanded).toBe('false');
  });

  it('close on a second press of the row', async () => {
    await press(opener(0));
    await press(opener(0));
    expect(editors()[0]?.hidden).toBe(true);
  });
});

describe('the text over the colors of the visitor', () => {
  it('says how to sort them, in a paragraph and three points, none longer than a visitor reads in one go', () => {
    const texts = [...stepShown().querySelectorAll<HTMLElement>('.builder__step-body > .builder__hint:first-child, .builder__list li')].map(
      (one) => one.textContent,
    );
    expect(texts).toEqual([INTRO.lead, ...INTRO.points]);
    expect(texts.filter((text) => text.length > 260)).toEqual([]);
  });
});

describe('the order of the colors of the visitor', () => {
  it('is their priority: the first row is the main color and the second the accent', async () => {
    await addColors(2);
    expect(colorRows().map((_, index) => shownIn(index)[0])).toEqual([labelOf(0), labelOf(1), labelOf(2)]);
    expect(find('.builder__colors').tagName).toBe('OL');
  });

  it('changes with the two buttons of a row, and the brand file and the rows follow', async () => {
    await addColors(2);
    await press(button(moveDownName(placeOf(0, 3))));
    expect(codes()).toEqual(['#F2A33A', '#2557D6', '#1F9D8B']);
    expect(valueAt(brandNow(), 'color.seeds.keys')).toEqual([{ hex: '#F2A33A' }, { hex: '#2557D6' }, { hex: '#1F9D8B' }]);
    await press(button(moveUpName(placeOf(2, 3))));
    expect(codes()).toEqual(['#F2A33A', '#1F9D8B', '#2557D6']);
    expect([useIn(0), useIn(1)]).toEqual([useLine('primary'), useLine('accent')]);
  });

  it('has no way up for the first row and no way down for the last', async () => {
    await addColors(2);
    expect([0, 1, 2].map((index) => blocked(moveUpName(placeOf(index, 3))))).toEqual([true, false, false]);
    expect([0, 1, 2].map((index) => blocked(moveDownName(placeOf(index, 3))))).toEqual([false, false, true]);
  });

  it('changes with the arrow keys on the handle of a row, and the focus stays with the color at its new place', async () => {
    await addColors(2);
    await key(handle(0), 'ArrowDown');
    expect(codes()).toEqual(['#F2A33A', '#2557D6', '#1F9D8B']);
    expect(document.activeElement).toBe(handle(1));
    await key(handle(1), 'ArrowUp');
    expect(codes()).toEqual(['#2557D6', '#F2A33A', '#1F9D8B']);
    expect(document.activeElement).toBe(handle(0));
  });

  it('stays as it is for an arrow key at an end of the list and for any other key', async () => {
    await addColors(1);
    await key(handle(0), 'ArrowUp');
    await key(handle(1), 'ArrowDown');
    await key(handle(0), 'Enter');
    expect(codes()).toEqual(['#2557D6', '#F2A33A']);
  });

  it('keeps the page from scrolling under a row that an arrow key moves', async () => {
    await addColors(1);
    const event = new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true });
    handle(0).dispatchEvent(event);
    await vi.runAllTimersAsync();
    expect(event.defaultPrevented).toBe(true);
  });

  it('changes when a handle is dragged to another row and let go', async () => {
    await addColors(2);
    // The rows of the fake page have no height: every row has its middle above a pointer that is 10 pixels down.
    handle(0).dispatchEvent(new PointerEvent('pointerdown', { clientY: 0, pointerId: 1 }));
    handle(0).dispatchEvent(new PointerEvent('pointerup', { clientY: 10, pointerId: 1 }));
    await vi.runAllTimersAsync();
    expect(codes()).toEqual(['#F2A33A', '#1F9D8B', '#2557D6']);
    expect(document.activeElement).toBe(handle(2));
  });

  it('is said to a visitor who hears the page, after each move', async () => {
    await addColors(2);
    expect(find('.builder__heard')).toMatchObject({ role: 'status', textContent: '' });
    await press(button(moveDownName(placeOf(0, 3))));
    expect(find('.builder__heard').textContent).toBe(announcedMove(placeOf(1, 3)));
  });

  it('names each handle and button with the row it moves', async () => {
    await addColors(1);
    expect(handle(1).ariaLabel).toBe(handleName(placeOf(1, 2)));
    expect(Reflect.get(find('.builder__color-remove', colorRows()[1]), 'label')).toBe(removeName(placeOf(1, 2)));
  });

  it('closes the color that was open when a row moves', async () => {
    await addColors(1);
    await press(opener(0));
    await press(button(moveDownName(placeOf(0, 2))));
    expect(editors().map((one) => one.hidden)).toEqual([true, true]);
  });

  it('gives the focus to the handle when the button that was pressed has no way on', async () => {
    await addColors(1);
    await press(button(moveDownName(placeOf(0, 2))));
    expect(document.activeElement).toBe(handle(1));
  });

  it('cannot be changed in a brand file that lists its color families itself', async () => {
    await openFile('{"color":{"brand":[{"name":"red","hex":"#AA0000"},{"name":"sea","hex":"#0055AA"}],"families":[]}}');
    expect([...movers(0), ...movers(1)].every((one) => one.hidden)).toBe(true);
  });
});

describe('the colors of the visitor, as many as a brand file holds and from a logo', () => {
  it('are no more than a brand file holds', async () => {
    for (let count = 1; count < 8; count += 1) {
      await press(button('Add a color'));
    }
    expect(colorRows()).toHaveLength(8);
    expect(button('Add a color').hidden).toBe(true);
  });

  it('come from a logo that the visitor chooses', async () => {
    const field = find('input[type="file"]', stepShown());
    const logo = new File(['<svg xmlns="http://www.w3.org/2000/svg"><rect fill="#0B5FA5"/><circle fill="#F2A33A"/></svg>'], 'logo.svg');
    Object.defineProperty(field, 'files', { value: [logo], configurable: true });
    field.dispatchEvent(new Event('change'));
    await vi.runAllTimersAsync();
    expect(colorRows().map((row) => Reflect.get(find('cf-color-picker', row), 'value'))).toEqual(['#F2A33A', '#0B5FA5']);
  });

  it('say why a logo gave no colors', async () => {
    const field = find('input[type="file"]', stepShown());
    Object.defineProperty(field, 'files', { value: [new File(['x'], 'logo.gif')], configurable: true });
    field.dispatchEvent(new Event('change'));
    await vi.runAllTimersAsync();
    expect(find('#problems')).toMatchObject({ hidden: false, heading: 'Cannot read logo colors' });
    expect(colorRows()).toHaveLength(1);
  });

  it('can be changed and not listed in a brand file that lists its color families itself', async () => {
    await openFile('{"color":{"brand":[{"hex":"#AA0000","name":"red"}],"families":[]}}');
    expect(find('.builder__note').textContent).toContain('lists its color families itself');
    expect(button('Add a color').hidden).toBe(true);
    await enter(find('cf-color-picker', colorRows()[0]), '#00AA00');
    expect(valueAt(brandNow(), 'color.brand.0')).toEqual({ hex: '#00AA00', name: 'red' });
  });
});
