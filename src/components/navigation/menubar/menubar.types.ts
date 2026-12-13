import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';

/** One entry of a menu in the bar. An entry with `items` opens a submenu, and does nothing else. */
export interface MenubarItem extends DropdownMenuItem {
  items?: DropdownMenuItem[];
}

/** One menu of the bar: the word in the bar, and the entries it opens. */
export interface MenubarMenu {
  label: string;
  items: MenubarItem[];
}
