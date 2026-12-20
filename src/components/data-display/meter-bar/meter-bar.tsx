// Implements components/meter-bar/spec.md, spec version 0.2.0. Renders the css-elements meter bar inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

/**
 * A meter bar shows how much of a limit is used: a label, the figures in words, a bar, and, for a warning or an error,
 * a line that names the state. The consumer sets the state from its own thresholds.
 *
 * @part base - The meter.
 * @part header - The row that holds the label and the value.
 * @part label - What is measured.
 * @part value - The figures in words.
 * @part track - The full limit.
 * @part fill - The used part.
 * @part status - The line that names the state. Drawn for a warning or an error.
 */
@Component({
  tag: 'cf-meter-bar',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'meter-bar.css', 'meter-bar.host.css'],
  shadow: true,
})
export class CfMeterBar {
  @Element() host!: HTMLElement;

  /** What is measured. */
  @Prop() label = '';
  /** The figures in words, such as "42 GB of 100 GB". */
  @Prop() value = '';
  /** The used part of the limit, from 0 to 100. */
  @Prop() percent = 0;
  /** The state of the meter: normal, warning, or error. */
  @Prop({ reflect: true }) state: 'normal' | 'warning' | 'error' = 'normal';
  /** The size of the meter: medium or small. */
  @Prop({ reflect: true }) size: 'medium' | 'small' = 'medium';
  /** The line that names the state. It is drawn for a warning or an error. */
  @Prop() status = '';

  // The fill width is the custom property --meter-bar-value, set on the fill after each render.
  componentDidRender(): void {
    this.host.shadowRoot?.querySelector<HTMLElement>('.cf-meter-bar__fill')?.style.setProperty('--meter-bar-value', String(this.percent));
  }

  render(): VNode {
    const alarming = this.state === 'warning' || this.state === 'error';
    const classes = {
      'cf-meter-bar': true,
      [`cf-meter-bar--${this.state}`]: alarming,
      'cf-meter-bar--sm': this.size === 'small',
    };
    return (
      <div part="base" class={classes}>
        <div part="header" class="cf-meter-bar__header">
          <span part="label" class="cf-meter-bar__label">
            {this.label}
          </span>
          <span part="value" class="cf-meter-bar__value">
            {this.value}
          </span>
        </div>
        <div part="track" class="cf-meter-bar__track" aria-hidden="true">
          <div part="fill" class="cf-meter-bar__fill"></div>
        </div>
        {this.status && alarming ? (
          <p part="status" class="cf-meter-bar__status">
            {this.status}
          </p>
        ) : null}
      </div>
    );
  }
}
