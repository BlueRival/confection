// A floating action button that opens a few related actions.
import { Component, Element, Prop, h } from '@stencil/core';
import { BxMenuBase } from '../../../shared/dropdown-menu/menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { MenuAlign } from '../../../shared/setting-types';

/**
 * A floating button that opens 2 to 5 related actions above it, each with an icon and a name. It stays in the bottom corner of the window like
 * `bx-floating-action-button`, and follows the Menu Button pattern of the WAI-ARIA Authoring Practices. Place it last in the page. It needs a `label`:
 * the accessible name, and the text of the tooltip.
 *
 * Each entry of `items` is `{ label, value, icon, href, disabled }`.
 *
 * @fires bx-select - When the user chooses an action. `detail.value` is the action's `value`, or its `label` when it has no value.
 * @part trigger - The floating button.
 * @part menu - The list of actions.
 * @part item - One action.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-speed-dial',
  styleUrls: [
    '../../../shared/shadow-base.css', '../button/button.css', '../../navigation/dropdown-menu/dropdown-menu.css',
    '../floating-action-button/floating-action-button.css', 'speed-dial.css', '../floating-action-button/floating-action-button.host.css',
    'speed-dial.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class BxSpeedDial extends BxMenuBase {
  @Element() host!: HTMLElement;

  /** The accessible name of the button. It is also the text of the tooltip. */
  @Prop() override label = '';
  /** The icon of the button while the actions are hidden. */
  @Prop() icon: IconName = 'plus';

  private warned = false;

  override componentWillRender(): void {
    super.componentWillRender();
    if (this.label || this.warned) return;
    this.warned = true;
    console.warn('bx-speed-dial needs a label: it is the accessible name of the button.', this.host);
  }

  // The button is in the end corner of the window, so the actions grow toward the middle.
  protected override edge(): MenuAlign {
    return 'end';
  }

  render() {
    return (
      <div class={{ ...this.wrapperClasses(), 'bx-speed-dial': true }} onFocusout={this.handleFocusout}>
        <bx-tooltip text={this.label} placement="top" decorative disabled={this.open}>
          <button part="trigger" id="trigger" type="button" class="bx-button bx-button--primary bx-floating-action-button"
            aria-label={this.label || undefined} aria-haspopup="menu" aria-expanded={this.open ? 'true' : 'false'} aria-controls={`${this.uid}-menu`}
            onClick={this.handleTriggerClick} onKeyDown={this.handleTriggerKeydown}>
            <Icon name={this.open ? 'close' : this.icon} class="bx-floating-action-button__icon" />
          </button>
        </bx-tooltip>
        {this.renderMenu()}
      </div>
    );
  }
}
