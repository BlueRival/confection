// The colors of the visitor as a list in the order of their priority: the first is the main color, the second the accent. A row moves by its
// handle, with a pointer or the arrow keys, and by its two buttons. Choosing a row opens its color in the row: the color area stands in the page,
// and nothing lies over the other rows or the samples, which change while the color moves.
import { useLine } from '../color-uses.ts';
import { announcedMove, handleName, labelOf, moveDownName, moveUpName, removeName } from './color-words.ts';
import { heldBy, make, setAll } from './dom.ts';
import { dragBy } from './sort-rows.ts';

export interface RowActions {
  readonly change: (index: number, hex: string) => void;
  readonly remove: (index: number) => void;
  readonly move: (from: number, to: number) => void;
}

/** One color of the visitor as the list shows it. */
export interface ShownColor {
  readonly hex: string;
  /** What the pages use the color for. Without it, the line that the row has stays. */
  readonly use: string | undefined;
}

/** The part of a row that takes the focus after the row moved. */
type Mover = 'handle' | 'up' | 'down';

interface ListActions extends RowActions {
  /** Moves a row by one place or more, and gives the focus to the same part of it at its new place. */
  readonly step: (from: number, to: number, part: Mover) => void;
  readonly toggle: (index: number) => void;
  readonly rows: () => readonly HTMLElement[];
}

interface RowState {
  readonly count: number;
  /** Whether colors can be added, removed and sorted: not in a brand file that lists its color families itself. */
  readonly listed: boolean;
  readonly open: boolean;
}

interface Row {
  readonly element: HTMLElement;
  readonly show: (color: ShownColor, state: RowState) => void;
  readonly focus: (part: Mover) => void;
}

const iconButton = (icon: string, className: string): HTMLElement =>
  make('cf-button', { iconStart: icon, show: 'icon', variant: 'tertiary', size: 'sm', className });

interface Editor {
  readonly element: HTMLElement;
  readonly picker: HTMLElement;
}

/** The panel of a row with its color: the area, the sliders and the code, in the page. */
function editorOf(index: number, { change, toggle }: ListActions): Editor {
  const picker = make('cf-color-picker', { label: labelOf(index), fullWidth: true, inline: true });
  const close = make('cf-button', { className: 'builder__editor-close', variant: 'tertiary', size: 'sm', iconStart: 'close' }, 'Close');
  // A code that is being typed has no value yet, and the color waits for it.
  const take = (): void => {
    const { value } = heldBy(picker);
    if (value !== '') {
      change(index, value.toUpperCase());
    }
  };
  picker.addEventListener('input', take);
  picker.addEventListener('change', take);
  close.addEventListener('click', () => toggle(index));
  return { element: make('div', { className: 'builder__color-edit', hidden: true }, close, picker), picker };
}

interface Movers {
  readonly handle: HTMLElement;
  readonly up: HTMLElement;
  readonly down: HTMLElement;
}

/** The handle and the two buttons that move a row. The handle moves it with a pointer, and with the arrow keys. */
function moversOf(index: number, { step }: ListActions): Movers {
  const handle = make('button', { type: 'button', className: 'builder__handle' }, make('span', { className: 'cf-icon cf-icon-drag-handle' }));
  const up = iconButton('arrow-up', 'builder__color-up');
  const down = iconButton('arrow-down', 'builder__color-down');
  const keys: Readonly<Record<string, number>> = { ArrowUp: -1, ArrowDown: 1 };
  handle.addEventListener('keydown', (event) => {
    const by = keys[event.key];
    if (by !== undefined) {
      // The page does not scroll under a row that moves.
      event.preventDefault();
      step(index, index + by, 'handle');
    }
  });
  up.addEventListener('click', () => step(index, index - 1, 'up'));
  down.addEventListener('click', () => step(index, index + 1, 'down'));
  return { handle, up, down };
}

interface Opener {
  readonly element: HTMLElement;
  readonly show: (color: ShownColor, open: boolean) => void;
}

/** The button of a row that shows its color, its code and what the pages use it for, and opens the color. */
function openerOf(index: number, { toggle }: ListActions): Opener {
  const swatch = make('span', { className: 'builder__color-swatch' });
  const code = make('span', { className: 'builder__color-code' });
  // The main color has its use before the first preview is there.
  const use = make('span', { className: 'builder__color-use' }, index === 0 ? useLine('primary') : '');
  const name = make('span', { className: 'builder__color-name' }, labelOf(index));
  const text = make('span', { className: 'builder__color-text' }, name, code, use);
  const element = make('button', { type: 'button', className: 'builder__color-open' }, swatch, text);
  element.addEventListener('click', () => toggle(index));
  return {
    element,
    show: ({ hex, use: line }, open) => {
      swatch.style.backgroundColor = hex;
      code.textContent = hex;
      use.textContent = line ?? use.textContent;
      element.ariaExpanded = String(open);
    },
  };
}

function rowOf(index: number, actions: ListActions): Row {
  const label = labelOf(index);
  const movers = moversOf(index, actions);
  const opener = openerOf(index, actions);
  const editor = editorOf(index, actions);
  const remove = iconButton('trash', 'builder__color-remove');
  remove.addEventListener('click', () => actions.remove(index));
  const head = make('div', { className: 'builder__color-head' }, movers.handle, opener.element, movers.up, movers.down, remove);
  const element = make('li', { className: 'builder__color' }, head, editor.element);
  dragBy(movers.handle, element, { rows: actions.rows, move: (from, to) => actions.step(from, to, 'handle') });
  return {
    element,
    // A row at an end of the list has one button that does nothing, and the handle takes the focus in its place.
    focus: (part) => (Reflect.get(movers[part], 'disabled') === true ? movers.handle : movers[part]).focus(),
    show: (color, { count, listed, open }) => {
      const place = { label, place: index + 1, count };
      opener.show(color, open);
      setAll(editor.picker, { value: color.hex });
      editor.element.hidden = !open;
      for (const part of [movers.handle, movers.up, movers.down, remove]) {
        part.hidden = !listed || count < 2;
      }
      movers.handle.ariaLabel = handleName(place);
      setAll(movers.up, { label: moveUpName(place), disabled: index === 0 });
      setAll(movers.down, { label: moveDownName(place), disabled: index === count - 1 });
      setAll(remove, { label: removeName(place) });
    },
  };
}

export interface ColorList {
  readonly element: HTMLElement;
  /** Says a move to a visitor who hears the page. */
  readonly status: HTMLElement;
  readonly show: (colors: readonly ShownColor[], listed: boolean) => void;
}

const nothing = (): void => undefined;

/** The list of the colors of the visitor. */
export function makeColorList(actions: RowActions): ColorList {
  const element = make('ol', { className: 'builder__colors' });
  const status = make('p', { className: 'builder__heard', role: 'status' });
  let rows: readonly Row[] = [];
  let open: number | undefined;
  let redraw = nothing;
  const list: ListActions = {
    ...actions,
    rows: () => rows.map((row) => row.element),
    toggle: (index) => {
      open = open === index ? undefined : index;
      redraw();
    },
    step: (from, to, part) => {
      if (to >= 0 && to < rows.length && to !== from) {
        // The color that was open has another place now.
        open = undefined;
        actions.move(from, to);
        rows[to]?.focus(part);
        status.textContent = announcedMove({ label: labelOf(to), place: to + 1, count: rows.length });
      }
    },
  };
  return {
    element,
    status,
    show: (colors, listed) => {
      if (rows.length !== colors.length) {
        open = undefined;
        rows = colors.map((_, index) => rowOf(index, list));
        element.replaceChildren(...rows.map((row) => row.element));
      }
      redraw = (): void => {
        for (const [index, color] of colors.entries()) {
          rows[index]?.show(color, { count: colors.length, listed, open: open === index });
        }
      };
      redraw();
    },
  };
}
