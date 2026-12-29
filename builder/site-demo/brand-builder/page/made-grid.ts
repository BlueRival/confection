// The colors that confection makes, for one mode: a box for each, with a mark on one that the visitor set, and a warning on one that may not work with
// the others. Choosing a box opens its color under the row of that box: one panel in the page with the color area, the code and the warning. Nothing
// lies over the boxes or the samples, which change while the color moves.
import { PALETTE_COLORS } from '../../../config/names.ts';
import { MADE_LABELS, madeColors } from '../made-colors.ts';
import type { MadeColor, Mode, Place } from '../made-colors.ts';
import { heldBy, make, setAll } from './dom.ts';
import type { Part } from './view.ts';

const MODE_WORDS: Readonly<Record<Mode, string>> = { light: 'Light pages', dark: 'Dark pages' };

/** Sets one color, or with undefined lets confection make it again. */
export type SetMade = (place: Place, hex: string | undefined) => void;

/** The mark of a color that the visitor set: a pencil on a white disc. */
export const makeMark = (): HTMLElement =>
  make('span', { className: 'builder__made-mark', ariaHidden: 'true' }, make('span', { className: 'cf-icon cf-icon-edit' }));

interface Box {
  readonly item: HTMLElement;
  /** Gives the focus to the box, as when its panel closes. */
  readonly focus: () => void;
  readonly show: (color: MadeColor, chosen: boolean) => void;
}

function boxOf(name: (typeof PALETTE_COLORS)[number], choose: (name: string) => void): Box {
  const color = make('span', { className: 'builder__made-color' }, makeMark());
  const button = make(
    'button',
    { type: 'button', className: 'builder__made' },
    color,
    make('span', { className: 'builder__made-label' }, MADE_LABELS[name]),
  );
  button.addEventListener('click', () => choose(name));
  const warn = make('button', { type: 'button', className: 'builder__warn' }, '!');
  warn.addEventListener('click', () => choose(name));
  const tip = make('cf-tooltip', { className: 'builder__warn-tip' }, warn);
  const item = make('li', { className: 'builder__made-item' }, button, tip);
  return {
    item,
    focus: () => button.focus(),
    // A color that the brand does not have, such as the accent of a brand with one color, has no box.
    show: ({ label, hex, changed, clash }, chosen) => {
      color.style.backgroundColor = hex;
      button.classList.toggle('builder__made--changed', changed);
      button.ariaPressed = String(chosen);
      button.ariaLabel = `${label}, ${hex}${changed ? ', you changed this color' : ''}`;
      item.hidden = hex === '';
      tip.hidden = clash === undefined;
      setAll(tip, { text: clash ?? '' });
      warn.ariaLabel = `${label}: hard-to-see text or borders`;
    },
  };
}

interface Editor {
  readonly element: HTMLElement;
  readonly show: (color: MadeColor | undefined, mode: Mode) => void;
}

function editorOf(change: (hex: string | undefined) => void, close: () => void): Editor {
  const picker = make('cf-color-picker', { fullWidth: true, inline: true });
  const clash = make('p', { className: 'builder__clash', role: 'status' });
  const reset = make('cf-button', { variant: 'secondary', size: 'sm' }, 'Restore suggested color');
  const done = make('cf-button', { className: 'builder__editor-close', variant: 'tertiary', size: 'sm', iconStart: 'close' }, 'Close');
  // A code that is being typed has no value yet, and the color waits for it.
  const take = (): void => {
    const { value } = heldBy(picker);
    if (value !== '') {
      change(value.toUpperCase());
    }
  };
  picker.addEventListener('input', take);
  picker.addEventListener('change', take);
  reset.addEventListener('click', () => change(undefined));
  done.addEventListener('click', close);
  const element = make('li', { className: 'builder__editor', hidden: true }, done, picker, clash, make('div', { className: 'builder__row' }, reset));
  return {
    element,
    show: (color, mode) => {
      element.hidden = color === undefined;
      if (color !== undefined) {
        setAll(picker, { label: `${color.label}, ${MODE_WORDS[mode].toLowerCase()}`, value: color.hex });
        clash.textContent = color.clash ?? '';
        clash.hidden = color.clash === undefined;
        reset.hidden = !color.changed;
      }
    },
  };
}

const nothing = (): void => undefined;

/** The boxes of one mode with the editor of the chosen one. */
export function makeMadeGrid(mode: Mode, set: SetMade): Part {
  let chosen: string | undefined;
  let redraw = nothing;
  const choose = (name: string | undefined): void => {
    chosen = chosen === name ? undefined : name;
    redraw();
  };
  const boxes = new Map<string, Box>(PALETTE_COLORS.map((name) => [name, boxOf(name, choose)]));
  // The close button gives the focus back to the box of the color, which is where the visitor was.
  const close = (): void => {
    const box = boxes.get(chosen ?? '');
    choose(undefined);
    box?.focus();
  };
  const editor = editorOf((hex) => chosen !== undefined && set({ mode, name: chosen }, hex), close);
  const list = make('ul', { className: 'builder__made-list' }, ...[...boxes.values()].map(({ item }) => item), editor.element);
  const element = make(
    'section',
    { className: 'builder__made-group', ariaLabel: MODE_WORDS[mode] },
    make('h4', { className: 'builder__legend' }, MODE_WORDS[mode]),
    list,
  );
  return {
    element,
    show: ({ brand, began, preview }) => {
      redraw = (): void => {
        const colors = madeColors({ brand, began }, mode, preview?.palette[mode] ?? {});
        for (const color of colors) {
          boxes.get(color.name)?.show(color, color.name === chosen);
        }
        // The editor stands in the list after its box, and the styles move it under the row of the box. It moves only for another box: an
        // element that is put back where it stands leaves the page for a moment, and a press that it is in the middle of is lost.
        const item = boxes.get(chosen ?? '')?.item;
        if (item !== undefined && item.nextElementSibling !== editor.element) {
          item.after(editor.element);
        }
        editor.show(
          colors.find(({ name }) => name === chosen),
          mode,
        );
      };
      redraw();
    },
  };
}
