// A choice between a few things, each shown as a picture of itself: a group of radio buttons, so the keyboard and a screen reader work as they do everywhere.
import { make } from './dom.ts';

export interface TileChoice {
  readonly value: string;
  readonly label: string;
}

export interface Tiles {
  readonly element: HTMLElement;
  readonly show: (choices: readonly TileChoice[], value: string) => void;
}

export interface TilesOf {
  /** The question, which names the group. */
  readonly label: string;
  /** The name that the radio buttons of the group share. */
  readonly name: string;
  /** The picture of one choice. */
  readonly picture: (value: string) => HTMLElement;
  readonly pick: (value: string) => void;
}

function tileOf({ name, picture }: TilesOf, { value, label }: TileChoice): HTMLElement {
  const input = make('input', { type: 'radio', name, value, className: 'builder__tile-input' });
  return make('label', { className: 'builder__tile' }, input, picture(value), make('span', { className: 'builder__tile-label' }, label));
}

/** A group of picture choices. */
export function makeTiles(of: TilesOf): Tiles {
  const grid = make('div', { className: 'builder__tile-grid' });
  const element = make('fieldset', { className: 'builder__tiles' }, make('legend', { className: 'builder__legend' }, of.label), grid);
  let drawn = '';
  element.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.checked) {
      of.pick(event.target.value);
    }
  });
  return {
    element,
    show: (choices, value) => {
      const key = JSON.stringify(choices);
      if (key !== drawn) {
        drawn = key;
        grid.replaceChildren(...choices.map((choice) => tileOf(of, choice)));
      }
      for (const input of grid.querySelectorAll('input')) {
        input.checked = input.value === value;
      }
    },
  };
}
