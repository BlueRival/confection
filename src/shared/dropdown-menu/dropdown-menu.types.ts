import type { IconName } from '../icon/icon-paths';

/**
 * One entry of a menu. `value` defaults to `label`. `divider` draws a line above the item. `heading` shows a heading above the item, for the items from this one to
 * the next heading or line. `shortcut` is the text at the end of the item: the page listens for the keys. `type` makes the item one that a person checks: any number
 * of the items with a checkbox, or one of the items with a radio between two headings or lines.
 */
export interface DropdownMenuEntry {
  label: string;
  value?: string;
  icon?: IconName;
  href?: string;
  warning?: boolean;
  disabled?: boolean;
  divider?: boolean;
  heading?: string;
  shortcut?: string;
  type?: 'checkbox' | 'radio';
  checked?: boolean;
}

/** One item of a menu. An item with `items` opens a submenu, and does nothing else. */
export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}

/** What a menu tells the page about a choice. `checked` is there for an item that a person checks. */
export interface MenuChoice {
  value: string;
  checked?: boolean;
}
