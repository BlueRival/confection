// Implements components/user-menu/spec.md, spec version 0.1.0. Extends cf-dropdown-menu with an avatar trigger and an
// identity block above the list of account actions.
import type { TextKey } from '../../../shared/language/english';
import { Component, Element, Prop, h } from '@stencil/core';
import { CfDropdownMenuBase } from '../../../shared/dropdown-menu/dropdown-menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';
import type { MenuAlign, MenuButtonVariant } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

// The labels are keys of the language table. The element writes them in the language of the page when it loads.
const DEFAULT_ITEMS: (DropdownMenuItem & { label: TextKey })[] = [
  { label: 'settings', value: 'settings' },
  { label: 'signOut', value: 'sign-out', divider: true },
];

/**
 * The account button of the app header. It opens a menu with the name and account of the signed-in person and their
 * account actions. It extends `cf-dropdown-menu` and follows the Menu Button pattern of the WAI-ARIA Authoring Practices.
 *
 * @fires cf-select - When the user chooses an item. `detail.value` is the item's `value`. "Sign out" is `sign-out`.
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
  tag: 'cf-user-menu',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    '../dropdown-menu/dropdown-menu.css',
    'user-menu.css',
    'user-menu.host.css',
  ],
  shadow: true,
})
export class CfUserMenu extends CfDropdownMenuBase {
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

  componentWillLoad(): void {
    if (this.items === DEFAULT_ITEMS) {
      this.items = DEFAULT_ITEMS.map((item) => ({ ...item, label: textOf(this.host, item.label) }));
    }
  }

  private initials(): string {
    const words = this.name.trim().split(/\s+/).filter(Boolean);
    const first = words[0];
    const last = words.at(-1);
    if (!first || !last) {
      return '';
    }
    return (first.charAt(0) + (words.length > 1 ? last.charAt(0) : '')).toUpperCase();
  }

  private triggerButton() {
    const buttonClasses = {
      'cf-button': true,
      [`cf-button--${this.variant}`]: true,
      'cf-button--sm': this.size === 'sm',
      'cf-button--lg': this.size === 'lg',
    };
    return (
      <button
        part="trigger"
        id="trigger"
        type="button"
        class={buttonClasses}
        disabled={this.disabled}
        aria-haspopup="menu"
        aria-expanded={this.open ? 'true' : 'false'}
        aria-controls={`${this.uid}-menu`}
        onClick={this.handleTriggerClick}
        onKeyDown={this.handleTriggerKeydown}
      >
        <span part="avatar" class="cf-user-menu__avatar" aria-hidden="true">
          {this.initials()}
        </span>
        {/* The accessible name starts with the visible name, so speech input users can say what they see. */}
        <span class={this.avatarOnly ? 'cf-visually-hidden-text' : 'cf-user-menu__name'}>{this.name}</span>
        <span class="cf-visually-hidden-text">{textOf(this.host, 'thenAccountMenu')}</span>
        <Icon name="chevron-down" class="cf-button__icon cf-dropdown-menu__chevron" />
      </button>
    );
  }

  override render() {
    const wrapperClasses = {
      'cf-dropdown-menu': true,
      'cf-dropdown-menu--open': this.open,
      'cf-dropdown-menu--above': this._above,
      'cf-dropdown-menu--end': this._end,
    };
    return (
      <div class={wrapperClasses} onFocusout={this.handleFocusout}>
        {this.triggerButton()}
        <div id={`${this.uid}-menu-panel`} class="cf-dropdown-menu__menu cf-user-menu__panel">
          <div part="identity" class="cf-user-menu__identity">
            <span class="cf-user-menu__identity-name">{this.name}</span>
            {this.account ? <span class="cf-user-menu__identity-account">{this.account}</span> : null}
          </div>
          <div part="menu" id={`${this.uid}-menu`} role="menu" aria-labelledby="trigger" onKeyDown={this.list.handleKeydown}>
            {this.list.render()}
          </div>
        </div>
      </div>
    );
  }
}
