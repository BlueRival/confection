// What a part of the brand builder shows, and how it is kept up to date.
import type { Brand } from '../brand-file.ts';
import type { FontChoice } from '../fonts.ts';
import type { Preview } from '../preview-of.ts';

export interface View {
  readonly brand: Brand;
  /** The brand file that the visitor started with: a theme, a file that they opened, or a new brand. */
  readonly began: Brand;
  /** The preview of the brand file, as far as the file is right. */
  readonly preview?: Preview;
  readonly fonts: readonly FontChoice[];
}

export interface Part {
  readonly element: HTMLElement;
  /** Shows the brand file as it is now. */
  readonly show: (view: View) => void;
}
