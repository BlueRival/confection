// What the dropdown menu and the menu button share: a button of the usual kinds and sizes that opens a menu. The two components extend it; the menu
// button changes only what the button holds.
import { Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { MenuAlign, MenuButtonVariant, Size } from '../setting-types';
import { BxMenuBase } from './menu-base';

export abstract class BxDropdownMenuBase extends BxMenuBase {
  /** The look of the button that opens the menu: primary, secondary, or tertiary. */
  @Prop({ reflect: true }) variant: MenuButtonVariant = 'secondary';
  /** The size of the button that opens the menu: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the trigger that the menu lines up with: start or end. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Shows an icon in place of the label. The label stays as the accessible name. */
  @Prop({ reflect: true }) iconOnly = false;
  /** Turns the menu off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;

  protected override edge(): MenuAlign {
    return this.align;
  }

  protected override blocked(): boolean {
    return this.disabled;
  }

  // What the trigger button holds. The menu button replaces it.
  protected renderTriggerContent(): VNode | VNode[] {
    if (this.iconOnly) return <Icon name="more-horizontal" class="bx-button__icon bx-dropdown-menu__dots" />;
    return [<span>{this.label}</span>, <Icon name="chevron-down" class="bx-button__icon bx-dropdown-menu__chevron" />];
  }

  render() {
    const buttonClasses = {
      'bx-button': true,
      [`bx-button--${this.variant}`]: true,
      'bx-button--sm': this.size === 'sm',
      'bx-button--lg': this.size === 'lg',
      'bx-button--icon-only': this.iconOnly,
    };
    return (
      <div class={this.wrapperClasses()} onFocusout={this.handleFocusout}>
        <button part="trigger" id="trigger" type="button" class={buttonClasses} disabled={this.disabled}
          aria-haspopup="menu" aria-expanded={this.open ? 'true' : 'false'} aria-controls={`${this.uid}-menu`}
          aria-label={this.iconOnly ? this.label : undefined}
          onClick={this.handleTriggerClick} onKeyDown={this.handleTriggerKeydown}>
          {this.renderTriggerContent()}
        </button>
        {this.renderMenu()}
      </div>
    );
  }
}
