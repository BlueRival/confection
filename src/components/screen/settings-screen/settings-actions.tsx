import { Component, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

/**
 * The actions row at the end of a settings form: the Save and Cancel buttons, and a status line that says whether the
 * form has unsaved changes or was saved. The buttons are the content between the tags. The status is an attribute and
 * is announced politely.
 *
 * @slot - The buttons: Save, then Cancel.
 * @part base - The row, set apart from the fields by a rule.
 * @part status - The status line.
 */
@Component({
  tag: 'cf-settings-actions',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'settings-screen.css', 'settings-actions.host.css'],
  shadow: true,
})
export class CfSettingsActions {
  /** The status line beside the buttons, such as "Unsaved changes". */
  @Prop() status = '';
  /** Shows that the changes were saved. With `saved`, the status shows the check mark and the success color. */
  @Prop({ reflect: true }) saved = false;

  render(): VNode {
    const statusClasses = {
      'cf-settings-screen__status': Boolean(this.status),
      'cf-settings-screen__status--saved': this.saved && Boolean(this.status),
    };
    return (
      <div part="base" class="cf-settings-screen__footer">
        <slot></slot>
        <span part="status" class={statusClasses} role="status">
          {this.status && this.saved ? <Icon name="check" class="cf-settings-screen__status-icon" /> : null}
          {this.status || null}
        </span>
      </div>
    );
  }
}
