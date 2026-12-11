// Implements components/menu-button/spec.md, spec version 0.1.0. The general menu button. It extends bx-dropdown-menu
// and changes only the trigger: a leading icon, and no chevron.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { BxDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';

/**
 * A button that opens a menu, with a leading icon. It follows the Menu Button pattern of the WAI-ARIA Authoring
 * Practices and works like `bx-dropdown-menu`. Use it for the menu of a narrow header. Use `bx-dropdown-menu` for a group
 * of actions on a page.
 *
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider }`.
 *
 * @fires bx-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label`.
 * @part trigger - The button that opens the menu.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-menu-button',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../actions/button/button.css',
    '../dropdown-menu/dropdown-menu.css', 'menu-button.css', 'menu-button.host.css',
  ],
  shadow: true,
})
export class BxMenuButton extends BxDropdownMenuBase {
  @Element() host!: HTMLElement;

  /** The text of the button that opens the menu. */
  @Prop() override label = 'Menu';
  /** The icon before the label. */
  @Prop() leadingIcon: IconName = 'menu';

  protected override renderTriggerContent(): VNode[] {
    const glyph: IconName = this.open && this.leadingIcon === 'menu' ? 'close' : this.leadingIcon;
    return [
      <Icon name={glyph} class="bx-button__icon bx-menu-button__icon" />,
      this.iconOnly ? null : <span>{this.label}</span>,
    ];
  }
}
