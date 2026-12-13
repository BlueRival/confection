// Implements components/user-menu/spec.md, spec version 0.1.0. Extends bx-dropdown-menu with an avatar trigger and an
// identity block above the list of account actions.
import { Component, Element, Prop, h } from '@stencil/core';
import { BxDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';
import type { MenuAlign, MenuButtonVariant } from '../../../shared/setting-types';

const DEFAULT_ITEMS: DropdownMenuItem[] = [
  { label: 'Settings', value: 'settings' },
  { label: 'Sign out', value: 'sign-out', divider: true },
];

/**
 * The account button of the app header. It opens a menu with the name and account of the signed-in person and their
 * account actions. It extends `bx-dropdown-menu` and follows the Menu Button pattern of the WAI-ARIA Authoring Practices.
 *
 * @fires bx-select - When the user chooses an item. `detail.value` is the item's `value`. "Sign out" is `sign-out`.
 * @part trigger - The button that opens the menu.
 * @part avatar - The circle with the initials.
 * @part identity - The name and account at the top of the menu.
 * @part menu - The list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-user-menu',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../actions/button/button.css',
    '../dropdown-menu/dropdown-menu.css', 'user-menu.css', 'user-menu.host.css',
  ],
  shadow: true,
})
export class BxUserMenu extends BxDropdownMenuBase {
  @Element() host!: HTMLElement;

  /** The edge of the trigger that the menu lines up with: start or end. */
  @Prop({ reflect: true }) override align: MenuAlign = 'end';
  /** The look of the button that opens the menu: primary, secondary, or tertiary. */
  @Prop({ reflect: true }) override variant: MenuButtonVariant = 'tertiary';
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) override items: DropdownMenuItem[] = DEFAULT_ITEMS;
  /** The name of the signed-in person. The initials and the identity block come from it. */
  @Prop() name = '';
  /** The account of the signed-in person, shown under the name in the menu. */
  @Prop() account = '';
  /** Hides the name beside the avatar. The name stays as the accessible name. */
  @Prop({ reflect: true }) avatarOnly = false;

  private initials(): string {
    const words = this.name.trim().split(/\s+/).filter(Boolean);
    const first = words[0];
    const last = words.at(-1);
    if (!first || !last) return '';
    return (first.charAt(0) + (words.length > 1 ? last.charAt(0) : '')).toUpperCase();
  }

  private triggerButton() {
    const buttonClasses = {
      'bx-button': true,
      [`bx-button--${this.variant}`]: true,
      'bx-button--sm': this.size === 'sm',
      'bx-button--lg': this.size === 'lg',
    };
    return (
      <button part="trigger" id="trigger" type="button" class={buttonClasses} disabled={this.disabled}
        aria-haspopup="menu" aria-expanded={this.open ? 'true' : 'false'} aria-controls={`${this.uid}-menu`}
        onClick={this.handleTriggerClick} onKeyDown={this.handleTriggerKeydown}>
        <span part="avatar" class="bx-user-menu__avatar" aria-hidden="true">{this.initials()}</span>
        {/* The accessible name starts with the visible name, so speech input users can say what they see. */}
        <span class={this.avatarOnly ? 'bx-visually-hidden-text' : 'bx-user-menu__name'}>{this.name}</span><span class="bx-visually-hidden-text">, account menu</span>
        <Icon name="chevron-down" class="bx-button__icon bx-dropdown-menu__chevron" />
      </button>
    );
  }

  override render() {
    const wrapperClasses = {
      'bx-dropdown-menu': true,
      'bx-dropdown-menu--open': this.open,
      'bx-dropdown-menu--above': this._above,
      'bx-dropdown-menu--end': this._end,
    };
    return (
      <div class={wrapperClasses} onFocusout={this.handleFocusout}>
        {this.triggerButton()}
        <div id={`${this.uid}-menu-panel`} class="bx-dropdown-menu__menu bx-user-menu__panel">
          <div part="identity" class="bx-user-menu__identity">
            <span class="bx-user-menu__identity-name">{this.name}</span>
            {this.account ? <span class="bx-user-menu__identity-account">{this.account}</span> : null}
          </div>
          <div part="menu" id={`${this.uid}-menu`} role="menu" aria-labelledby="trigger" onKeyDown={this.list.handleKeydown}>
            {this.list.render()}
          </div>
        </div>
      </div>
    );
  }
}
