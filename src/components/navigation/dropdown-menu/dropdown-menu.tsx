// Implements components/dropdown-menu/spec.md, spec version 0.1.0. Renders the css-elements dropdown menu and the
// button inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import type { ButtonShow } from '../../../shared/setting-types';

/**
 * A button that opens a list of actions. Follows the Menu Button pattern of the WAI-ARIA Authoring Practices.
 *
 * The button shows its label and a chevron. `icon-start` puts an icon before the label, and `show="icon"` shows only the icon: 3 dots when there is no other.
 * With `icon-start="menu"`, for the navigation of a narrow header, the button is named "Menu" and its icon becomes a cross while the menu is open.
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

  /** What the button shows: both, icon, or label. The label stays the accessible name. */
  @Prop({ reflect: true }) show: ButtonShow = 'both';
  /** The icon before the label. With `show="icon"` it is the icon of the button. */
  @Prop() iconStart?: IconName;

  private get shownLabel(): string {
    return this.label ?? textOf(this.host, this.iconStart === 'menu' ? 'menu' : 'actions');
  }

  protected override iconName(): string | undefined {
    return this.show === 'icon' ? this.shownLabel : undefined;
  }

  // The menu icon says by itself that the button opens a menu, so it has no chevron, and it shows a cross while the menu is open.
  protected override renderTriggerContent(): Array<VNode | null> {
    const hasMenuIcon = this.iconStart === 'menu';
    const glyph = hasMenuIcon && this.open ? 'close' : this.iconStart;
    if (this.show === 'icon') {
      return [<Icon name={glyph ?? 'more-horizontal'} class={`cf-button__icon${glyph ? '' : ' cf-dropdown-menu__dots'}`} />];
    }
    const hasIcons = this.show !== 'label';
    return [
      hasIcons && glyph ? <Icon name={glyph} class="cf-button__icon" /> : null,
      <span>{this.shownLabel}</span>,
      hasIcons && !hasMenuIcon ? <Icon name="chevron-down" class="cf-button__icon cf-dropdown-menu__chevron" /> : null,
    ];
  }
}
