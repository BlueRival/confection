import { textOf } from '../../../shared/language/language';
// Implements components/progress-bar/spec.md, spec version 0.1.0. Renders the css-elements progress bar inside its
// shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

const isNumber = (value: number | null | undefined): value is number => value !== undefined && value !== null && !Number.isNaN(value);

/**
 * A bar that shows how much of a task is done, or, with `measure`, how much of a limit is used. Leave `value` out when
 * the amount of a task is not known. The page sets the look from its own thresholds, and `status` names the state in
 * words under the bar.
 *
 * @part container - The label, value text, and bar together.
 * @part label - The label above the bar.
 * @part value-text - The value text above the bar.
 * @part track - The bar track. It carries the progressbar role, or the meter role with `measure`.
 * @part fill - The filled part of the track.
 * @part status - The line under the bar that names the state.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-progress-bar',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'progress-bar.css', 'progress-bar.host.css'],
  shadow: true,
})
export class CfProgressBar {
  @Element() host!: HTMLElement;

  /** The text that names the task. */
  @Prop() label = '';
  /** The text shown beside the label, such as "7 of 14 workloads" or "42 GB of 100 GB". When empty, a determinate bar shows its percentage. */
  @Prop() valueText = '';
  /** How much is done, between `min` and `max`. Leave it out when the amount is not known. */
  @Prop() value?: number | null;
  /** The lowest value. */
  @Prop() min = 0;
  /** The highest value. */
  @Prop() max = 100;
  /** The kind of bar: default, success, warning, or error. */
  @Prop({ reflect: true }) variant: 'default' | 'success' | 'warning' | 'error' = 'default';
  /** The bar measures an amount against a limit, such as storage used. It is no task that advances, so a screen reader hears a meter. */
  @Prop({ reflect: true }) measure = false;
  /** A line under the bar that names the state, such as "Close to the limit". */
  @Prop() status = '';
  /** The height of the bar: sm or md. */
  @Prop({ reflect: true }) size: 'sm' | 'md' = 'md';

  // The filled share of the track, from 0 to 100.
  private percent(): number {
    const span = this.max - this.min;
    if (!isNumber(this.value) || span <= 0) {
      return 0;
    }
    return Math.min(100, Math.max(0, ((this.value - this.min) / span) * 100));
  }

  componentDidRender(): void {
    this.host.shadowRoot?.querySelector<HTMLElement>('.cf-progress-bar__fill')?.style.setProperty('--progress-bar-value', String(this.percent()));
  }

  // A task that ended shows a mark. A measure has no end, so its state is the color and the status line.
  private marker() {
    if (this.measure) {
      return null;
    }
    if (this.variant === 'success') {
      return <Icon name="success" class="cf-progress-bar__value-icon" label={textOf(this.host, 'complete')} />;
    }
    if (this.variant === 'error') {
      return <Icon name="error" class="cf-progress-bar__value-icon" label={textOf(this.host, 'failed')} />;
    }
    return null;
  }

  render() {
    const determinate = isNumber(this.value);
    const text = this.valueText || (determinate ? `${Math.round(this.percent())}%` : '');
    const marker = this.marker();
    return (
      <div
        part="container"
        class={{
          'cf-progress-bar': true,
          'cf-progress-bar--sm': this.size === 'sm',
          'cf-progress-bar--success': this.variant === 'success',
          'cf-progress-bar--warning': this.variant === 'warning',
          'cf-progress-bar--error': this.variant === 'error',
          'cf-progress-bar--indeterminate': !determinate && !this.measure,
        }}
      >
        <div class="cf-progress-bar__header">
          <span part="label" class="cf-progress-bar__label" id="label">
            {this.label}
          </span>
          <span part="value-text" class="cf-progress-bar__value-text" hidden={!text && !marker}>
            {marker}
            {text}
          </span>
        </div>
        <div
          part="track"
          class="cf-progress-bar__track"
          role={this.measure ? 'meter' : 'progressbar'}
          aria-labelledby="label"
          aria-valuemin={this.min}
          aria-valuemax={this.max}
          aria-valuenow={isNumber(this.value) ? this.value : undefined}
          aria-valuetext={text || undefined}
        >
          <div part="fill" class="cf-progress-bar__fill"></div>
        </div>
        {this.status ? (
          <p part="status" class="cf-progress-bar__status">
            {this.status}
          </p>
        ) : null}
      </div>
    );
  }
}
