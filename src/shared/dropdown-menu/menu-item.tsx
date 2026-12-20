// How one item of a menu looks, and how the items stand in groups, in every menu.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { DropdownMenuEntry } from './dropdown-menu.types';
import { menuSections } from './menu-choice';

/** Every item of a menu, the ones that a person checks included. */
export const MENU_ITEMS = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

export const itemClasses = (item: DropdownMenuEntry): Record<string, boolean> => ({
  'cf-dropdown-menu__item': true,
  'cf-dropdown-menu__item--warning': Boolean(item.warning),
});

/** What a screen reader is told about an item: its kind, and whether it is checked or disabled. */
export const itemRole = (item: DropdownMenuEntry) => ({
  role: item.type ? `menuitem${item.type}` : 'menuitem',
  'aria-checked': item.type ? String(Boolean(item.checked)) : undefined,
  'aria-disabled': item.disabled ? 'true' : undefined,
});

/** Whether an item is a link. A disabled item and an item that a person checks are buttons. */
export const isLink = (item: DropdownMenuEntry): boolean => Boolean(item.href) && !item.disabled && !item.type;

const mark = (item: DropdownMenuEntry) => (
  <span part="mark" class={{ 'cf-dropdown-menu__icon': true, 'cf-dropdown-menu__mark': item.type === 'radio' && Boolean(item.checked) }}>
    {item.type === 'checkbox' && item.checked ? <Icon name="check" class="cf-dropdown-menu__icon" /> : null}
  </span>
);

export const itemContent = (item: DropdownMenuEntry) => (
  <Fragment>
    {item.type ? mark(item) : null}
    {item.icon ? <Icon name={item.icon} class="cf-dropdown-menu__icon" /> : null}
    <span>{item.label}</span>
    {item.shortcut ? <span part="shortcut" class="cf-dropdown-menu__shortcut">{` ${item.shortcut}`}</span> : null}
  </Fragment>
);

/** The items of a menu in their groups: a line above a group that asks for one, and the heading that names a group. */
export const menuItems = <Item extends DropdownMenuEntry>(items: readonly Item[], renderItem: (item: Item, index: number) => VNode) =>
  menuSections(items).map(({ heading, start, items: group }) => {
    const entries = group.map((item, place) => renderItem(item, start + place));
    return (
      <Fragment>
        {group[0]?.divider ? <div part="divider" class="cf-dropdown-menu__divider" role="separator"></div> : null}
        {heading ? (
          <div role="group" aria-label={heading}>
            <div part="heading" class="cf-dropdown-menu__heading" aria-hidden="true">
              {heading}
            </div>
            {entries}
          </div>
        ) : (
          entries
        )}
      </Fragment>
    );
  });
