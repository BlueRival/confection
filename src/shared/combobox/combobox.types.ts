// The types shared by the combobox, the multiselect, and the time picker.
import type { IconName } from '../icon/icon-paths';

/** One choice in the list. */
export interface ComboOption {
  value: string;
  label: string;
  hint?: string;
  group?: string;
  disabled?: boolean;
  /** The icon before the label. */
  icon?: IconName;
  /** Other words people may type to find the choice. They are not shown. */
  keywords?: string;
}

/** A heading with the choices that sit under it. */
export interface ComboGroup {
  group: string;
  options: ComboOption[];
}

/** An entry of the `options` list: one choice, or a group of choices. */
export type ComboEntry = ComboOption | ComboGroup;

/** What the `filter` function returns, now or as a Promise. */
export type ComboResults = ComboEntry[] | null | undefined;

/** The function that finds the choices for the typed text on a server. */
export type ComboFilter = (query: string) => ComboResults | Promise<ComboResults>;

/** The option to highlight when the list opens. */
export type ActiveStart = 'selected' | 'last' | 'none';
