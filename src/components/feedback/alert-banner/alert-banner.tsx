import { textOf } from '../../../shared/language/language';
// Implements components/alert-banner/spec.md, spec version 0.1.0. Renders the css-elements alert banner inside its
// shadow root.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { marked } from '../../../shared/text-kinds';
import { targetOf } from '../../../shared/event-target';
import { CfInteractive } from '../../../shared/interactive';

type Variant = CfAlertBanner['variant'];

const ICONS: Record<Variant, IconName> = { info: 'info', success: 'success', warning: 'warning', error: 'error', emergency: 'emergency' };
const LABELS: Record<Variant, string> = { info: 'information', success: 'success', warning: 'warning', error: 'error', emergency: 'emergency' };

const isVariant = (value: string): value is Variant => Object.hasOwn(ICONS, value);

/**
 * A message for a whole page or service, full width at the top of the content.
 *
 * @slot - The message body.
 * @slot actions - Links or buttons for the next step.
 * @part container - The banner surface.
 * @part icon - The variant icon.
 * @part heading - The title text.
 * @part body - The message body.
 * @part actions - The actions row.
 * @part dismiss - The dismiss button.
 */
@Component({
  tag: 'cf-alert-banner',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'alert-banner.css', 'alert-banner.host.css'],
  shadow: true,
})
export class CfAlertBanner extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The kind of message: info, success, warning, error, or emergency. */
  @Prop({ reflect: true }) variant: 'info' | 'success' | 'warning' | 'error' | 'emergency' = 'info';
  /** The title of the message. */
  @Prop() heading = '';
  /** Shows a button that dismisses the banner. */
  @Prop({ reflect: true }) dismissible = false;
  /** Announces the banner to assistive technology as an alert, in place of a status. */
  @Prop({ reflect: true }) live = false;
  /** For a banner from one edge of the window to the other, such as one above the header: square corners and no line at the end. */
  @Prop({ reflect: true }) edgeToEdge = false;

  @State() hasActions = false;

  private readonly handleActionsChange = (event: Event): void => {
    const slot = targetOf(event, HTMLSlotElement);
    this.hasActions = slot.assignedNodes({ flatten: true }).length > 0;
  };

  /** When the user is about to dismiss the banner. `preventDefault()` keeps it. */
  @Event({ eventName: 'cf-before-close', bubbles: true, composed: true, cancelable: true }) cfBeforeClose!: EventEmitter<{ reason: 'close-button' }>;
  /** When the user has dismissed the banner. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ reason: 'close-button' }>;

  private readonly dismiss = (): void => {
    if (!this.cfBeforeClose.emit({ reason: 'close-button' }).defaultPrevented) {
      this.host.hidden = true;
      this.cfClose.emit({ reason: 'close-button' });
    }
  };

  private message(variant: Variant) {
    const label = <span class="cf-visually-hidden-text">{textOf(this.host, LABELS[variant])}: </span>;
    return (
      <div class="cf-alert-banner__message">
        {this.heading ? (
          <p part="heading" class="cf-alert-banner__title">
            {label}
            {marked(this.heading)}
          </p>
        ) : (
          label
        )}
        <div part="body" class="cf-alert-banner__body">
          <slot></slot>
        </div>
      </div>
    );
  }

  render() {
    const variant = isVariant(this.variant) ? this.variant : 'info';
    const classes = {
      'cf-alert-banner': true,
      [`cf-alert-banner--${variant}`]: variant !== 'info',
      'cf-alert-banner--edge-to-edge': this.edgeToEdge,
    };
    return (
      <div part="container" class={classes} role={this.live ? 'alert' : 'status'}>
        <Icon name={ICONS[variant]} class="cf-alert-banner__icon" />
        <div class="cf-alert-banner__content">
          {this.message(variant)}
          <div part="actions" class="cf-alert-banner__actions" hidden={!this.hasActions}>
            <slot name="actions" onSlotchange={this.handleActionsChange}></slot>
          </div>
        </div>
        {this.dismissible ? (
          <button part="dismiss" class="cf-alert-banner__dismiss" type="button" aria-label={textOf(this.host, 'dismiss')} onClick={this.dismiss}>
            <Icon name="close" class="cf-alert-banner__dismiss-icon" />
          </button>
        ) : null}
      </div>
    );
  }
}
