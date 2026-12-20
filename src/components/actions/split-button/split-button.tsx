// A primary action joined to a menu of related actions.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { CfMenuButtonBase } from '../../../shared/split-button/split-button-base';
import { textOf } from '../../../shared/language/language';

/**
 * A primary action joined to a menu of related actions. The main button fires the native `click` event on the host.
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider }`.
 *
 * @slot - The label of the main button.
 * @fires click - Native click on the main button. Not fired while disabled or loading. Clicks inside the menu button
 *   and the menu do not reach the host.
 * @fires cf-select - When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`.
 * @part container - The wrapper that the menu is positioned against.
 * @part main - The main action button.
 * @part toggle - The button that opens the menu.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-split-button',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../button/button.css',
    'split-button.css',
    'split-button.host.css',
  ],
  shadow: true,
})
export class CfSplitButton extends CfMenuButtonBase {
  @Element() host!: HTMLElement;

  /** The icon before the label of the main button. */
  @Prop() iconStart?: IconName;
  /** The accessible name of the menu. Without it, the text `moreActions` of the language of the page: "More actions" in English. */
  @Prop() menuLabel?: string;

  private readonly handleMainClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  private mainContent() {
    const start = this.loading ? (
      <span class="cf-button__spinner" aria-hidden="true"></span>
    ) : (
      this.iconStart && <Icon name={this.iconStart} class="cf-button__icon" />
    );
    return [start, <slot></slot>, this.loading && <span class="cf-visually-hidden-text">{textOf(this.host, 'loading')}</span>];
  }

  render() {
    const inert = this.disabled || this.loading;
    const size = this.size === 'sm' ? 'cf-button--sm' : this.size === 'lg' ? 'cf-button--lg' : '';
    const base = `cf-button cf-button--${this.variant}`;
    const wrapper = {
      'cf-split-button': true,
      [`cf-split-button--${this.variant}`]: true,
      'cf-split-button--sm': this.size === 'sm',
      'cf-split-button--lg': this.size === 'lg',
      'cf-split-button--open': this.open,
      'cf-split-button--above': this._above,
      'cf-split-button--end': this._end,
    };
    return (
      <div part="container" class={wrapper} onFocusout={this.handleFocusout}>
        <div class="cf-split-button__group">
          <button
            part="main"
            type="button"
            class={`${base} cf-split-button__main ${size} ${this.loading ? 'cf-button--loading' : ''}`}
            disabled={this.disabled}
            aria-disabled={this.loading ? 'true' : undefined}
            aria-busy={this.loading ? 'true' : undefined}
            onClick={this.handleMainClick}
          >
            {this.mainContent()}
          </button>
          <button
            part="toggle"
            id="toggle"
            type="button"
            class={`${base} cf-split-button__toggle ${size}`}
            disabled={inert}
            aria-haspopup="menu"
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls={this.menuId()}
            aria-label={this.menuLabel ?? textOf(this.host, 'moreActions')}
            onClick={this.onTriggerClick}
            onKeyDown={this.onTriggerKeydown}
          >
            <Icon name="chevron-down" class="cf-button__icon cf-split-button__chevron" />
          </button>
        </div>
        {this.renderMenu()}
      </div>
    );
  }
}
