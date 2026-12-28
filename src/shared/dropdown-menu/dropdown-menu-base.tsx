// What the dropdown menu and the user menu share: a button of the usual kinds and sizes that opens a menu. Each of the two says what its button holds.
import { Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { MenuAlign, MenuButtonVariant, Size } from '../setting-types';
import { CfMenuBase } from './menu-base';

export abstract class CfDropdownMenuBase extends CfMenuBase {
  /** The look of the button that opens the menu: primary, secondary, or tertiary. */
  @Prop({ reflect: true }) variant: MenuButtonVariant = 'secondary';
  /** The size of the button that opens the menu: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the trigger that the menu lines up with: start or end. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Turns the menu off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;

  protected override edge(): MenuAlign {
    return this.align;
  }

  protected override blocked(): boolean {
    return this.disabled;
  }

  /** What the button holds. */
  protected abstract renderTriggerContent(): Array<VNode | null>;

  /** The accessible name of a button that shows only an icon. */
  protected iconName(): string | undefined {
    return undefined;
  }

  /** What opens: the list of items, or a panel around it. */
  protected renderPanel(): VNode {
    return this.renderMenu();
  }

  render() {
    const name = this.iconName();
    const buttonClasses = {
      'cf-button': true,
      [`cf-button--${this.variant}`]: true,
      'cf-button--sm': this.size === 'sm',
      'cf-button--lg': this.size === 'lg',
      'cf-button--icon-only': name !== undefined,
    };
    return (
      <div class={this.wrapperClasses()} onFocusout={this.handleFocusout}>
        <button
          part="trigger"
          id="trigger"
          type="button"
          class={buttonClasses}
          disabled={this.disabled}
          aria-haspopup="menu"
          aria-expanded={this.open ? 'true' : 'false'}
          aria-controls={`${this.uid}-menu`}
          aria-label={name}
          onClick={this.handleTriggerClick}
          onKeyDown={this.handleTriggerKeydown}
        >
          {this.renderTriggerContent()}
        </button>
        {this.renderPanel()}
      </div>
    );
  }
}
