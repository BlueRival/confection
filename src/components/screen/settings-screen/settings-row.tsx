import { Component, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

/**
 * A setting with a title, a description, and an action at its end, such as "Archive this project" with its button. The
 * title and the description are attributes. The action is the content between the tags.
 *
 * @slot - The action: a button.
 * @part base - The row.
 * @part text - The title and the description.
 * @part title - The title of the setting.
 * @part description - The line under the title.
 */
@Component({
  tag: 'cf-settings-row',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'settings-screen.css',
    '../../text-styles/caption-text/caption-text.css',
    'settings-row.host.css',
  ],
  shadow: true,
})
export class CfSettingsRow {
  /** The text of the heading. */
  @Prop() heading = '';
  /** The description of the setting, under its title. */
  @Prop() description = '';

  render(): VNode {
    return (
      <div part="base" class="cf-settings-screen__row">
        <div part="text" class="cf-settings-screen__row-text">
          <span part="title" class="cf-settings-screen__row-title">
            {this.heading}
          </span>
          {this.description ? (
            <span part="description" class="cf-caption-text">
              {this.description}
            </span>
          ) : null}
        </div>
        <slot></slot>
      </div>
    );
  }
}
