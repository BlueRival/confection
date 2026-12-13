import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { itemsAfter } from '../../../shared/dropdown-menu/menu-choice';
import type { MenubarItem, MenubarMenu } from './menubar.types';

/** Where a submenu opens: after its entry, before it, or inside the menu when neither side has room. */
export type SubmenuSide = 'after' | 'before' | 'inside';

export interface SubmenuPlace {
  readonly side: SubmenuSide;
  /** The submenu ends level with its entry, because it would run past the bottom of the window from there down. */
  readonly up: boolean;
}

export const opensSubmenu = (item: MenubarItem | undefined): boolean => Boolean(item && !item.disabled && item.items?.length);

/** The menus after a person checked an item of a menu or of a submenu. */
export const menusAfter = (menus: readonly MenubarMenu[], chosen: DropdownMenuItem): MenubarMenu[] => menus.map((menu) => ({
  ...menu,
  items: itemsAfter(menu.items, chosen).map((item) => (item.items ? { ...item, items: itemsAfter(item.items, chosen) } : item)),
}));

/** The place of a submenu of this size beside its entry. */
export function placeSubmenu(entry: DOMRect, width: number, height: number): SubmenuPlace {
  const up = entry.top + height > window.innerHeight && entry.bottom - height >= 0;
  if (entry.right + width <= window.innerWidth) return { side: 'after', up };
  if (entry.left - width >= 0) return { side: 'before', up };
  return { side: 'inside', up: false };
}
