// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { make } from './dom.ts';
import { dragBy, placeAt } from './sort-rows.ts';

describe('the place of a dragged row', () => {
  const middles = [10, 30, 50];

  it.each([
    [0, 5, 0],
    [0, 25, 0],
    [0, 40, 1],
    [0, 60, 2],
    [2, 45, 2],
    [2, 20, 1],
    [2, 5, 0],
    [1, 30, 1],
    [1, 55, 2],
    [1, 0, 0],
  ])('of row %d with the pointer at %d is %d', (from, y, place) => {
    expect(placeAt(middles, from, y)).toBe(place);
  });

  it('is the only place of a list with one row', () => {
    expect(placeAt([10], 0, 500)).toBe(0);
  });
});

// Three rows of 20 pixels each, with a handle in each.
function listOf(move: (from: number, to: number) => void): { readonly rows: readonly HTMLElement[]; readonly handles: readonly HTMLElement[] } {
  const handles = [0, 1, 2].map(() => make('button', { type: 'button' }));
  const rows = handles.map((handle, index) => {
    const row = make('li', {}, handle);
    row.getBoundingClientRect = (): DOMRect => new DOMRect(0, index * 20, 100, 20);
    return row;
  });
  document.body.replaceChildren(make('ul', {}, ...rows));
  for (const [index, handle] of handles.entries()) {
    const row = rows[index];
    if (row !== undefined) {
      dragBy(handle, row, { rows: () => rows, move });
    }
  }
  return { rows, handles };
}
const pointer = (type: string, clientY: number, button = 0): PointerEvent =>
  new PointerEvent(type, { clientY, button, pointerId: 1, cancelable: true });
const classes = (rows: readonly HTMLElement[]): readonly string[] => rows.map((row) => row.className);

describe('a handle that drags its row', () => {
  it('moves the row to the place under the pointer when the pointer lets go', () => {
    const move = vi.fn<(from: number, to: number) => void>();
    const { handles } = listOf(move);
    handles[0]?.dispatchEvent(pointer('pointerdown', 10));
    handles[0]?.dispatchEvent(pointer('pointermove', 55));
    handles[0]?.dispatchEvent(pointer('pointerup', 55));
    expect(move.mock.calls).toEqual([[0, 2]]);
  });

  it('lets the row follow the pointer, and marks the row whose place it would take on the side where it would land', () => {
    const { rows, handles } = listOf(vi.fn<(from: number, to: number) => void>());
    handles[0]?.dispatchEvent(pointer('pointerdown', 10));
    handles[0]?.dispatchEvent(pointer('pointermove', 55));
    expect(rows[0]?.style.transform).toBe('translateY(45px)');
    expect(classes(rows)).toEqual(['builder__color--dragged', '', 'builder__color--drop-after']);
    handles[0]?.dispatchEvent(pointer('pointerup', 55));
    handles[2]?.dispatchEvent(pointer('pointerdown', 50));
    handles[2]?.dispatchEvent(pointer('pointermove', 5));
    expect(classes(rows)).toEqual(['builder__color--drop-before', '', 'builder__color--dragged']);
  });

  it('leaves no mark and no shift on the rows after the pointer lets go', () => {
    const { rows, handles } = listOf(vi.fn<(from: number, to: number) => void>());
    handles[1]?.dispatchEvent(pointer('pointerdown', 30));
    handles[1]?.dispatchEvent(pointer('pointermove', 0));
    handles[1]?.dispatchEvent(pointer('pointerup', 0));
    expect(classes(rows)).toEqual(['', '', '']);
    expect(rows[1]?.style.transform).toBe('');
  });

  it('moves nothing when the browser takes the pointer away, as when a finger starts to scroll', () => {
    const move = vi.fn<(from: number, to: number) => void>();
    const { rows, handles } = listOf(move);
    handles[0]?.dispatchEvent(pointer('pointerdown', 10));
    handles[0]?.dispatchEvent(pointer('pointermove', 55));
    handles[0]?.dispatchEvent(pointer('pointercancel', 55));
    handles[0]?.dispatchEvent(pointer('pointerup', 55));
    expect(move).not.toHaveBeenCalled();
    expect(classes(rows)).toEqual(['', '', '']);
  });

  it('does not start with another button of the mouse than the main one, and ignores a pointer that moves without a drag', () => {
    const move = vi.fn<(from: number, to: number) => void>();
    const { rows, handles } = listOf(move);
    handles[0]?.dispatchEvent(pointer('pointerdown', 10, 2));
    handles[0]?.dispatchEvent(pointer('pointermove', 55));
    handles[0]?.dispatchEvent(pointer('pointerup', 55));
    expect(move).not.toHaveBeenCalled();
    expect(rows[0]?.style.transform).toBe('');
  });

  it('keeps the page from selecting text while the row moves', () => {
    const { handles } = listOf(vi.fn<(from: number, to: number) => void>());
    const down = pointer('pointerdown', 10);
    handles[0]?.dispatchEvent(down);
    expect(down.defaultPrevented).toBe(true);
  });
});
