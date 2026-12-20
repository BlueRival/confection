// Implements components/menu-button/spec.md, spec version 0.1.0. The general menu button. It extends cf-dropdown-menu
// and changes only the trigger: a leading icon, and no chevron.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';

/**
 * A button that opens a menu, with a leading icon. It follows the Menu Button pattern of the WAI-ARIA Authoring Practices and works like `cf-dropdown-menu`.
 * Use it for the menu of a narrow header. Use `cf-dropdown-menu` for a group of actions on a page.
 *
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a
 * submenu.
 *
 * `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end
 * of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.
 *
 * @fires cf-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label`.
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
  tag: 'cf-menu-button',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    '../dropdown-menu/dropdown-menu.css',
    'menu-button.css',
    'menu-button.host.css',
  ],
  shadow: true,
})
export class CfMenuButton extends CfDropdownMenuBase {
  @Element() host!: HTMLElement;

  /** The icon before the label. */
  @Prop() leadingIcon: IconName = 'menu';

  protected override get labelWord(): string {
    return textOf(this.host, 'menu');
  }

  protected override renderTriggerContent(): VNode[] {
    const glyph: IconName = this.open && this.leadingIcon === 'menu' ? 'close' : this.leadingIcon;
    return [<Icon name={glyph} class="cf-button__icon cf-menu-button__icon" />, this.iconOnly ? null : <span>{this.label ?? this.labelWord}</span>];
  }
}
