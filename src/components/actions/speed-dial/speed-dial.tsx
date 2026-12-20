// A floating action button that opens a few related actions.
import { Component, Element, Prop, h } from '@stencil/core';
import { CfMenuBase } from '../../../shared/dropdown-menu/menu-base';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { MenuAlign } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * A floating button that opens 2 to 5 related actions above it, each with an icon and a name. It stays in the bottom corner of the window like
 * `cf-floating-action-button`, and follows the Menu Button pattern of the WAI-ARIA Authoring Practices. Place it last in the page. It needs a `label`:
 * the accessible name, and the text of the tooltip.
 *
 * Each entry of `items` is `{ label, value, icon, href, disabled }`.
 *
 * @fires cf-select - When the user chooses an action. `detail.value` is the action's `value`, or its `label` when it has no value.
 * @part trigger - The floating button.
 * @part menu - The list of actions.
 * @part item - One action.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-speed-dial',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../button/button.css',
    '../../navigation/dropdown-menu/dropdown-menu.css',
    '../floating-action-button/floating-action-button.css',
    'speed-dial.css',
    '../floating-action-button/floating-action-button.host.css',
    'speed-dial.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class CfSpeedDial extends CfMenuBase {
  @Element() host!: HTMLElement;

  /** The accessible name of the button. It is also the text of the tooltip. */
  @Prop() override label = '';
  /** The icon of the button while the actions are hidden. */
  @Prop() icon: IconName = 'plus';

  private warned = false;

  override componentWillRender(): void {
    super.componentWillRender();
    if ((this.label ?? textOf(this.host, 'actions')) || this.warned) {
      return;
    }
    this.warned = true;
    console.warn('cf-speed-dial needs a label: it is the accessible name of the button.', this.host);
  }

  // The button is in the end corner of the window, so the actions grow toward the middle.
  protected override edge(): MenuAlign {
    return 'end';
  }

  render() {
    return (
      <div class={{ ...this.wrapperClasses(), 'cf-speed-dial': true }} onFocusout={this.handleFocusout}>
        <cf-tooltip text={this.label ?? textOf(this.host, 'actions')} placement="top" decorative disabled={this.open}>
          <button
            part="trigger"
            id="trigger"
            type="button"
            class="cf-button cf-button--primary cf-floating-action-button"
            aria-label={(this.label ?? textOf(this.host, 'actions')) || undefined}
            aria-haspopup="menu"
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls={`${this.uid}-menu`}
            onClick={this.handleTriggerClick}
            onKeyDown={this.handleTriggerKeydown}
          >
            <Icon name={this.open ? 'close' : this.icon} class="cf-floating-action-button__icon" />
          </button>
        </cf-tooltip>
        {this.renderMenu()}
      </div>
    );
  }
}
