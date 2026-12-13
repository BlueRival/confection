// How one item of a menu looks, in every menu.
import { Fragment, h } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { DropdownMenuItem } from './dropdown-menu.types';

export const itemClasses = (item: DropdownMenuItem): Record<string, boolean> =>
  ({ 'bx-dropdown-menu__item': true, 'bx-dropdown-menu__item--warning': Boolean(item.warning) });

export const itemContent = (item: DropdownMenuItem) =>
  <Fragment>{item.icon ? <Icon name={item.icon} class="bx-dropdown-menu__icon" /> : null}<span>{item.label}</span></Fragment>;

/** The line above an item that starts a group. */
export const itemDivider = (item: DropdownMenuItem) =>
  (item.divider ? <div part="divider" class="bx-dropdown-menu__divider" role="separator"></div> : null);
