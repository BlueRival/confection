// Implements components/dropdown-menu/spec.md, spec version 0.1.0. Renders the css-elements dropdown menu and the
// button inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';

/**
 * A button that opens a list of actions. Follows the Menu Button pattern of the WAI-ARIA Authoring Practices.
 *
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a
 * submenu. `divider: true` draws a line above the item.
 *
 * `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end
 * of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.
 *
 * @fires cf-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has
 *   no value.
 * @part trigger - The button that opens the menu.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-dropdown-menu',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'dropdown-menu.css',
    'dropdown-menu.host.css',
  ],
  shadow: true,
})
export class CfDropdownMenu extends CfDropdownMenuBase {
  @Element() host!: HTMLElement;
}
