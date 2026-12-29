// The choices of corners, lines and shadows in the brand builder. Each is shown as a picture of itself.
import { textAt } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

export interface ShapeChoice {
  readonly value: string;
  readonly label: string;
}

export interface Shape {
  /** The setting of the brand file. */
  readonly path: string;
  readonly label: string;
  readonly choices: readonly ShapeChoice[];
  /** The value that holds when the brand file leaves the setting out. */
  readonly unset: string;
  /** Whether the brand file holds the value as a number. */
  readonly number: boolean;
}

export const SHAPES: readonly Shape[] = [
  {
    path: 'shape.corners',
    label: 'Corner shape',
    choices: [
      { value: '0', label: 'Square' },
      { value: '4', label: 'Slightly round' },
      { value: '8', label: 'Round' },
      { value: '16', label: 'Very round' },
      { value: '24', label: 'Roundest' },
    ],
    unset: '4',
    number: true,
  },
  {
    path: 'shape.lines',
    label: 'Line and border thickness',
    choices: [
      { value: 'fine', label: 'Thin' },
      { value: 'regular', label: 'Medium' },
      { value: 'strong', label: 'Thick' },
    ],
    unset: 'regular',
    number: false,
  },
  {
    path: 'shape.elevation',
    label: 'Shadow strength',
    choices: [
      { value: 'flat', label: 'None' },
      { value: 'soft', label: 'Faint' },
      { value: 'layered', label: 'Strong' },
    ],
    unset: 'soft',
    number: false,
  },
];

/** The value of a shape in a brand file, or the one that holds without it. */
export const shapeOf = (brand: Brand, { path, unset }: Shape): string => textAt(brand, path) || unset;

/** The choices of a shape for a brand file. A value of the file that is none of them is a choice too, so that it is not lost. */
export function choicesFor(brand: Brand, shape: Shape): readonly ShapeChoice[] {
  const value = shapeOf(brand, shape);
  const known = shape.choices.some((choice) => choice.value === value);
  return known ? shape.choices : [...shape.choices, { value, label: `${value} (from brand file)` }];
}
