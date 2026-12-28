// The types of the select.

/** One choice in the list. */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** The font that the label is drawn in, as a CSS font-family, for a list of fonts. It is loaded once the option is on the screen. */
  font?: string;
}

/** A heading with the choices that sit under it. */
export interface SelectGroup {
  group: string;
  options: SelectOption[];
}

/** An entry of the `options` list: one choice, or a group of choices. */
export type SelectItem = SelectOption | SelectGroup;

/** One choice in the flat list the select works on. `index` is its place in that list. */
export interface SelectEntry extends SelectOption {
  group?: string;
  placeholder?: boolean;
  index: number;
}
