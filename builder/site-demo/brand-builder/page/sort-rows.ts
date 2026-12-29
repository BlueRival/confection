// Sorting the rows of a list by dragging a handle with a mouse, a pen or a finger. It uses the pointer events of the browser and no library.
// The keys and the buttons that move a row belong to the list that uses this.

/** The place that a dragged row takes: as many of the other rows have their middle above the pointer. */
export const placeAt = (middles: readonly number[], from: number, y: number): number =>
  middles.filter((middle, index) => index !== from && middle < y).length;

export interface Sorting {
  /** The rows of the list now, in their order. */
  readonly rows: () => readonly HTMLElement[];
  readonly move: (from: number, to: number) => void;
}

interface Drag {
  readonly from: number;
  readonly startY: number;
  /** The middle of each row when the drag began, from the top of the window. */
  readonly middles: readonly number[];
}

const DRAGGED = 'builder__color--dragged';
const BEFORE = 'builder__color--drop-before';
const AFTER = 'builder__color--drop-after';

function middleOf(row: HTMLElement): number {
  const { top, height } = row.getBoundingClientRect();
  return top + height / 2;
}

/** Marks the row that the dragged one would take the place of, on the side where it would land. Without a place, no row is marked. */
function mark(rows: readonly HTMLElement[], from: number, to: number | undefined): void {
  for (const [index, row] of rows.entries()) {
    row.classList.toggle(BEFORE, index === to && to < from);
    row.classList.toggle(AFTER, index === to && to > from);
  }
}

/** Lets a handle drag its row to another place of the list. The row follows the pointer, and a line shows where it would land. */
export function dragBy(handle: HTMLElement, row: HTMLElement, { rows, move }: Sorting): void {
  let drag: Drag | undefined;
  const end = (): void => {
    drag = undefined;
    row.classList.remove(DRAGGED);
    row.style.transform = '';
    mark(rows(), 0, undefined);
  };
  handle.addEventListener('pointerdown', (event) => {
    if (event.button === 0) {
      drag = { from: rows().indexOf(row), startY: event.clientY, middles: rows().map(middleOf) };
      handle.setPointerCapture(event.pointerId);
      row.classList.add(DRAGGED);
      // No text of the page is selected while the row moves.
      event.preventDefault();
    }
  });
  handle.addEventListener('pointermove', (event) => {
    if (drag !== undefined) {
      row.style.transform = `translateY(${event.clientY - drag.startY}px)`;
      mark(rows(), drag.from, placeAt(drag.middles, drag.from, event.clientY));
    }
  });
  handle.addEventListener('pointerup', (event) => {
    const held = drag;
    end();
    if (held !== undefined) {
      move(held.from, placeAt(held.middles, held.from, event.clientY));
    }
  });
  handle.addEventListener('pointercancel', end);
}
