// A button with other ways to do its action in a menu.
import { Component, Element, Prop, h } from '@stencil/core';
import { CfMenuBase } from '../../../shared/dropdown-menu/menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { textOf } from '../../../shared/language/language';
import { announce } from '../../../shared/live-region-announcer/live-region-announcer.helpers';
import type { MenuAlign, MenuButtonVariant, Size } from '../../../shared/setting-types';

const stopClick = (event: Event): void => event.stopPropagation();

/**
 * A button with other ways to do the same action in a menu, such as Save with Save as draft, or Export with a list of file
 * formats. The main part acts at once and the arrow beside it opens the menu. With `menuOnly` the whole button opens the menu.
 *
 * Each entry of `items` is an entry of the dropdown menu: `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`.
 *
 * @slot - The text of the main part. It takes the place of `label`.
 * @fires click - Native click on the main part. Not fired while disabled or loading, or with `menuOnly`. Clicks on the arrow and in the menu do not
 *   reach the host.
 * @fires cf-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.
 * @part container - The wrapper that the menu is positioned against.
 * @part main - The main part. With `menuOnly` it opens the menu.
 * @part toggle - The arrow that opens the menu. Not drawn with `menuOnly`.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-combo-button',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../button/button.css',
    '../../navigation/dropdown-menu/dropdown-menu.css',
    'combo-button.css',
    'combo-button.host.css',
  ],
  shadow: true,
})
export class CfComboButton extends CfMenuBase {
  @Element() host!: HTMLElement;

  /** The text of the main part when there is none between the tags. */
  @Prop() override label = '';
  /** Opens the menu from the whole button: the main part has no action of its own. */
  @Prop({ reflect: true }) menuOnly = false;
  /** The icon before the text of the main part. */
  @Prop() iconStart?: IconName;
  /** The accessible name of the arrow. Without it, the text `moreActions` of the language of the page: "More actions" in English. */
  @Prop() menuLabel?: string;
  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: MenuButtonVariant = 'primary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the button that the menu lines up with. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Blocks the button and the menu. */
  @Prop({ reflect: true }) disabled = false;
  /** Shows a spinner and blocks the button while an action runs. */
  @Prop({ reflect: true }) loading = false;
  /** What a screen reader says while an action runs, such as "Preparing the file". Without it, the text `loading` of the language of the page. */
  @Prop() loadingLabel?: string;

  private wasLoading: boolean | null = null;

  protected override edge(): MenuAlign {
    return this.align;
  }

  protected override blocked(): boolean {
    return this.disabled || this.loading;
  }

  protected override trigger(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('#trigger') ?? null;
  }

  protected override anchor(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-combo-button') ?? null;
  }

  override componentWillRender(): void {
    super.componentWillRender();
    if (this.loading) {
      this.open = false;
    }
  }

  // The announcement is made when `loading` turns on after the first render.
  override componentDidRender(): void {
    super.componentDidRender();
    if (this.loading && this.wasLoading === false) {
      announce(this.busyText());
    }
    this.wasLoading = this.loading;
  }

  private busyText(): string {
    return this.loadingLabel ?? textOf(this.host, 'loading');
  }

  private readonly handleMainClick = (event: MouseEvent): void => {
    if (this.blocked()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  // A click on the host means the main action, so the click that opens the menu does not reach it.
  private readonly handleOpen = (event: MouseEvent): void => {
    event.stopPropagation();
    this.handleTriggerClick();
  };

  private buttonClasses(part: 'main' | 'toggle'): Record<string, boolean> {
    return {
      'cf-button': true,
      [`cf-button--${this.variant}`]: true,
      [`cf-button--${this.size}`]: this.size !== 'md',
      'cf-button--loading': this.loading && part === 'main',
      [`cf-combo-button__${part}`]: !this.menuOnly,
    };
  }

  // What a button that opens the menu has, whichever of the two it is.
  private opener() {
    return {
      id: 'trigger',
      'aria-haspopup': 'menu',
      'aria-expanded': this.open ? 'true' : 'false',
      'aria-controls': `${this.uid}-menu`,
      onClick: this.handleOpen,
      onKeyDown: this.handleTriggerKeydown,
    };
  }

  private mainContent() {
    return [
      this.loading ? <span class="cf-button__spinner" aria-hidden="true"></span> : null,
      this.iconStart && !this.loading ? <Icon name={this.iconStart} class="cf-button__icon" /> : null,
      <slot>{this.label}</slot>,
      this.loading ? <span class="cf-visually-hidden-text">{this.busyText()}</span> : null,
      this.menuOnly ? <Icon name="chevron-down" class="cf-button__icon cf-dropdown-menu__chevron" /> : null,
    ];
  }

  private main() {
    return (
      <button
        part="main"
        type="button"
        class={this.buttonClasses('main')}
        disabled={this.disabled}
        aria-disabled={this.loading ? 'true' : undefined}
        aria-busy={this.loading ? 'true' : undefined}
        {...(this.menuOnly ? this.opener() : { onClick: this.handleMainClick })}
      >
        {this.mainContent()}
      </button>
    );
  }

  private toggle() {
    return (
      <button
        part="toggle"
        type="button"
        class={this.buttonClasses('toggle')}
        disabled={this.blocked()}
        aria-label={this.menuLabel ?? textOf(this.host, 'moreActions')}
        {...this.opener()}
      >
        <Icon name="chevron-down" class="cf-button__icon cf-dropdown-menu__chevron" />
      </button>
    );
  }

  render() {
    const classes = {
      ...this.wrapperClasses(),
      'cf-combo-button': true,
      [`cf-combo-button--${this.variant}`]: true,
      [`cf-combo-button--${this.size}`]: this.size !== 'md',
    };
    return (
      <div part="container" class={classes} onFocusout={this.handleFocusout}>
        <div class="cf-combo-button__group">
          {this.main()}
          {this.menuOnly ? null : this.toggle()}
        </div>
        <div onClick={stopClick}>{this.renderMenu()}</div>
      </div>
    );
  }
}
