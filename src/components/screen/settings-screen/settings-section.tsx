import { Component, Element, Method, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';

/**
 * One section of a settings screen: a heading, a description, and the settings. The content between the tags is the
 * settings: `cf-switch` tags (each saves at once), `cf-settings-row` tags (a setting with an action), or a `form` with
 * its fields and a `cf-settings-actions` row at the end. The `name` is the id that the navigation links to. The
 * `status` is a message announced politely, such as the result of a switch. An `irreversible` section marks the actions
 * that cannot be undone with a warning border and a warning heading.
 *
 * @slot - The settings of the section.
 * @part base - The section surface.
 * @part header - The region of the heading and the description.
 * @part title - The heading of the section, which takes focus when the navigation chooses the section.
 * @part description - The line under the heading that says what the section does.
 * @part body - The region of the settings.
 * @part status - The status line under the settings.
 */
@Component({
  tag: 'cf-settings-section',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'settings-screen.css',
    '../../text-styles/section-heading/section-heading.css',
    'settings-section.host.css',
  ],
  shadow: true,
})
export class CfSettingsSection {
  @Element() host!: HTMLElement;

  /** The id of the section, which its link in the navigation points to. */
  @Prop() name = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** The paragraph under the heading of the section. */
  @Prop() description = '';
  /** The icon of the section in the navigation. */
  @Prop() icon = '';
  /** Marks a section of actions that cannot be undone. */
  @Prop({ reflect: true }) irreversible = false;
  /** The status line of the section, such as "Budget alerts saved.". */
  @Prop() status = '';
  /** Shows that the changes of the section were saved. With `saved`, the status shows the check mark and the success color. */
  @Prop({ reflect: true }) saved = false;

  /** Moves focus to the heading of the section. */
  @Method()
  async focusHeading(): Promise<void> {
    const title = this.host.shadowRoot?.querySelector('[part="title"]');
    if (title instanceof HTMLElement) {
      title.focus({ preventScroll: true });
    }
  }

  render(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    const statusClasses = {
      'cf-settings-screen__status': Boolean(this.status),
      'cf-settings-screen__status--saved': this.saved,
      'cf-settings-screen__status--block': true,
    };
    return (
      <section
        part="base"
        class={{ 'cf-settings-screen__section': true, 'cf-settings-screen__section--irreversible': this.irreversible }}
        aria-labelledby="title"
      >
        <div part="header" class="cf-settings-screen__section-header">
          <Title part="title" class="cf-section-heading cf-settings-screen__heading" id="title" tabindex="-1">
            {this.heading}
          </Title>
          {this.description ? (
            <p part="description" class="cf-settings-screen__description">
              {this.description}
            </p>
          ) : null}
        </div>
        <div part="body" class="cf-settings-screen__group">
          <slot></slot>
          <p part="status" class={statusClasses} role="status">
            {this.status && this.saved ? <Icon name="check" class="cf-settings-screen__status-icon" /> : null}
            {this.status || null}
          </p>
        </div>
      </section>
    );
  }
}
