// An item that opens a submenu, in every menu that has them: which items do, where the submenu opens, and how both look.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { DropdownMenuEntry, DropdownMenuItem } from './dropdown-menu.types';
import { itemClasses, itemContent, menuItems } from './menu-item';

/** Where a submenu opens: after its item, before it, or inside the menu when neither side has room. */
export type SubmenuSide = 'after' | 'before' | 'inside';

export interface SubmenuPlace {
  readonly side: SubmenuSide;
  /** The submenu ends level with its item, because it would run past the bottom of the window from there down. */
  readonly up: boolean;
}

/** How long the pointer rests on an item before its submenu opens, so that a pointer on its way to an open submenu can cross other items. */
export const REST_MS = 200;

export const opensSubmenu = (item: DropdownMenuItem | undefined): boolean => Boolean(item && !item.disabled && item.items?.length);

/** The place of the submenu beside its item. After the item is to its right, and to its left in a language written right to left. */
export function placeSubmenu(item: DOMRect, submenu: HTMLElement): SubmenuPlace {
  const [width, height] = [submenu.offsetWidth, submenu.offsetHeight];
  const up = item.top + height > window.innerHeight && item.bottom - height >= 0;
  const [right, left] = [item.right + width <= window.innerWidth, item.left - width >= 0];
  const [after, before] = getComputedStyle(submenu).direction === 'rtl' ? [left, right] : [right, left];
  if (after) {
    return { side: 'after', up };
  }
  if (before) {
    return { side: 'before', up };
  }
  return { side: 'inside', up: false };
}

export interface SubmenuView {
  readonly item: DropdownMenuItem;
  /** The end of every id in the submenu: the item is `item-<id>`, the submenu `submenu-<id>`, and its first item `item-<id>-0`. */
  readonly id: string;
  /** The place of the submenu while it is open. */
  readonly place: SubmenuPlace | null;
  readonly open: () => void;
  /** The pointer comes onto the item that opens the submenu. */
  readonly enterItem: (event: PointerEvent) => void;
  /** The pointer comes into the submenu. */
  readonly enterSubmenu: () => void;
  readonly renderEntry: (item: DropdownMenuEntry, id: string) => VNode;
}

const submenuClasses = (place: SubmenuPlace | null): Record<string, boolean> => ({
  'cf-dropdown-menu__submenu': true,
  'cf-dropdown-menu__submenu--open': place !== null,
  'cf-dropdown-menu__submenu--before': place?.side === 'before',
  'cf-dropdown-menu__submenu--inside': place?.side === 'inside',
  'cf-dropdown-menu__submenu--up': Boolean(place?.up),
});

/** An item with its submenu. */
export const submenuItem = ({ item, id, place, open, enterItem, enterSubmenu, renderEntry }: SubmenuView) => (
  <div role="none" class="cf-dropdown-menu__entry">
    <button
      part="item"
      id={`item-${id}`}
      type="button"
      role="menuitem"
      class={itemClasses(item)}
      tabindex="-1"
      aria-haspopup="menu"
      aria-expanded={place ? 'true' : 'false'}
      onClick={open}
      onPointerEnter={enterItem}
    >
      {itemContent(item)}
      <Icon name="chevron-right" class="cf-dropdown-menu__more" />
    </button>
    <div part="menu" id={`submenu-${id}`} class={submenuClasses(place)} role="menu" aria-labelledby={`item-${id}`} onPointerEnter={enterSubmenu}>
      {menuItems(item.items ?? [], (entry, index) => renderEntry(entry, `item-${id}-${index}`))}
    </div>
  </div>
);
