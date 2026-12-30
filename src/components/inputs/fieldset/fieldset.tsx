// A fieldset groups the fields that answer one question. It renders the fieldset inside its shadow root.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { headingTag } from '../../../shared/heading';
import { SlotWatcher } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

type Disableable = Element & { disabled: boolean };

const isDisableable = (element: Element): element is Disableable => 'disabled' in element && typeof element.disabled === 'boolean';

/**
 * A fieldset groups the fields that answer one question or belong together under one legend. The legend, hint, and
 * error are attributes. The fields are the content between the tags. A native `fieldset` in a shadow root does not
 * group the controls that a page puts between the tags, so this element is a group named by the legend, and the
 * hint and error describe it. The group names every field inside it for assistive technology. With `disabled`, every
 * control between the tags is disabled, as a native fieldset does.
 *
 * @slot - The fields.
 * @slot row - Fields that are one answer, such as a start time and an end time. They sit in a row from the default range.
 * @part base - The group.
 * @part legend - The question or the name of the group.
 * @part heading - The heading element inside the legend, with `size="page-heading"`.
 * @part body - The region after the legend.
 * @part hint - The help the user needs before answering.
 * @part error - The error message.
 * @part row - The row of the fields of one answer.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-fieldset',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'fieldset.css',
    '../../feedback/inline-message/inline-message.css',
    'fieldset.host.css',
  ],
  shadow: true,
})
export class CfFieldset {
  @Element() host!: HTMLElement;

  /** The question or the name of the group. */
  @Prop() legend = '';
  /** The look of the legend: normal, or page-heading to draw it as the heading of the page. */
  @Prop({ reflect: true }) size: 'normal' | 'page-heading' = 'normal';
  /** The help the user needs before answering. */
  @Prop() hint = '';
  /** States the problem and the fix. Makes the field invalid. */
  @Prop({ reflect: true }) error = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** Turns the item off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;

  private readonly slots = new SlotWatcher(() => this.host);
  // The controls this fieldset disabled, so a later change of `disabled` enables only these.
  private readonly disabledHere = new Set<Disableable>();

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentDidLoad(): void {
    this.applyDisabled();
  }

  @Watch('disabled')
  onDisabledChange(): void {
    this.applyDisabled();
  }

  // A native fieldset disables the controls inside it. The controls here sit between the tags, so this does it.
  private readonly applyDisabled = (): void => {
    if (this.disabled) {
      for (const control of Array.from(this.host.querySelectorAll('*'))) {
        if (isDisableable(control) && !control.disabled) {
          control.disabled = true;
          this.disabledHere.add(control);
        }
      }
    } else {
      for (const control of this.disabledHere) {
        control.disabled = false;
      }
      this.disabledHere.clear();
    }
  };

  private renderLegend() {
    const Heading = headingTag(this.headingLevel, 1);
    const pageHeading = this.size === 'page-heading';
    return (
      <div part="legend" id="legend" class={{ 'cf-fieldset__legend': true, 'cf-fieldset__legend--page-heading': pageHeading }}>
        {pageHeading ? (
          <Heading part="heading" class="cf-fieldset__heading">
            {this.legend}
          </Heading>
        ) : (
          this.legend
        )}
      </div>
    );
  }

  private renderError() {
    return this.error ? (
      <p part="error" role="paragraph" class="cf-inline-message cf-inline-message--error cf-inline-message--plain" id="error">
        <Icon name="error" class="cf-inline-message__icon" />
        <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
        {this.error}
      </p>
    ) : null;
  }

  render() {
    const describedBy = [this.hint ? 'hint' : '', this.error ? 'error' : ''].filter(Boolean).join(' ');
    return (
      <div
        part="base"
        class={{ 'cf-fieldset': true, 'cf-fieldset--error': Boolean(this.error) }}
        role="group"
        aria-labelledby="legend"
        aria-describedby={describedBy || undefined}
      >
        {this.renderLegend()}
        <div part="body" class="cf-fieldset__body">
          {this.hint ? (
            <p part="hint" class="cf-fieldset__hint" id="hint">
              {this.hint}
            </p>
          ) : null}
          {this.renderError()}
          <slot onSlotchange={this.applyDisabled}></slot>
          {this.slots.has('row') ? (
            <div part="row" class="cf-fieldset__row">
              <slot name="row"></slot>
            </div>
          ) : null}
        </div>
      </div>
    );
  }
}
