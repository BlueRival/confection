import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';

/** One menu of the bar: the word in the bar, and the entries it opens. */
export interface MenubarMenu {
  label: string;
  items: DropdownMenuItem[];
}
