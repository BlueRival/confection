// A primary action joined to a menu of related actions.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { BxMenuButtonBase } from '../../../shared/split-button/split-button-base';

/**
 * A primary action joined to a menu of related actions. The main button fires the native `click` event on the host.
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider }`.
 *
 * @slot - The label of the main button.
 * @fires click - Native click on the main button. Not fired while disabled or loading. Clicks inside the menu button
 *   and the menu do not reach the host.
 * @fires bx-select - When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.
 * @part container - The wrapper that the menu is positioned against.
 * @part main - The main action button.
 * @part toggle - The button that opens the menu.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-split-button',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../button/button.css',
    'split-button.css', 'split-button.host.css',
  ],
  shadow: true,
})
export class BxSplitButton extends BxMenuButtonBase {
  @Element() host!: HTMLElement;

  /** The icon before the label of the main button. */
  @Prop() iconStart?: IconName;
  /** The accessible name of the menu. */
  @Prop() menuLabel = 'More actions';

  private readonly handleMainClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  private mainContent() {
    const start = this.loading
      ? <span class="bx-button__spinner" aria-hidden="true"></span>
      : this.iconStart && <Icon name={this.iconStart} class="bx-button__icon" />;
    return [start, <slot></slot>, this.loading && <span class="bx-visually-hidden-text">Loading</span>];
  }

  render() {
    const inert = this.disabled || this.loading;
    const size = this.size === 'sm' ? 'bx-button--sm' : this.size === 'lg' ? 'bx-button--lg' : '';
    const base = `bx-button bx-button--${this.variant}`;
    const wrapper = {
      'bx-split-button': true,
      [`bx-split-button--${this.variant}`]: true,
      'bx-split-button--sm': this.size === 'sm',
      'bx-split-button--lg': this.size === 'lg',
      'bx-split-button--open': this.open,
      'bx-split-button--above': this._above,
      'bx-split-button--end': this._end,
    };
    return (
      <div part="container" class={wrapper} onFocusout={this.handleFocusout}>
        <div class="bx-split-button__group">
          <button part="main" type="button" class={`${base} bx-split-button__main ${size} ${this.loading ? 'bx-button--loading' : ''}`}
            disabled={this.disabled} aria-disabled={this.loading ? 'true' : undefined} aria-busy={this.loading ? 'true' : undefined}
            onClick={this.handleMainClick}>{this.mainContent()}</button>
          <button part="toggle" id="toggle" type="button" class={`${base} bx-split-button__toggle ${size}`} disabled={inert}
            aria-haspopup="menu" aria-expanded={this.open ? 'true' : 'false'} aria-controls={this.menuId()}
            aria-label={this.menuLabel} onClick={this.onTriggerClick} onKeyDown={this.onTriggerKeydown}>
            <Icon name="chevron-down" class="bx-button__icon bx-split-button__chevron" />
          </button>
        </div>
        {this.renderMenu()}
      </div>
    );
  }
}
