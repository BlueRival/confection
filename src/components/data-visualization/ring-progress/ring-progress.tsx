// Implements components/ring-progress/spec.md, spec version 0.1.0. Renders the css-elements ring progress classes
// inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import { SIZES, DEFAULT_SIZE } from './ring-progress.helpers';
import { paletteStyle } from '../../../shared/chart-palette';
import type { ChartPalette, Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * One value of a whole as a ring that fills clockwise from the top, with the percent in the center and the name of
 * the measure under it.
 *
 * @part container - The ring, the label, and the caption together.
 * @part ring - The ring with its percent. It carries the progressbar role.
 * @part value - The percent in the center.
 * @part label - The name of the measure.
 * @part caption - The amounts behind the percent, such as "41 of 50 systems".
 */
@Component({
  tag: 'cf-ring-progress',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'ring-progress.css', 'ring-progress.host.css'],
  shadow: true,
})
export class CfRingProgress {
  @Element() host!: HTMLElement;

  /** The part of the whole that is done, in the same unit as max. */
  @Prop() value = 0;
  /** The whole. The ring is full when the value reaches it. */
  @Prop() max = 100;
  /** The name of the measure, shown under the ring. */
  @Prop() label = '';
  /** The amounts behind the percent, such as "41 of 50 systems". */
  @Prop() caption = '';
  /** The size of the ring: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The set of colors that the ring takes its color from. Without one, it is `chart.defaultPalette` of the config. */
  @Prop() palette?: ChartPalette;
  /** The color of the ring, from 1 to 8. */
  @Prop() color = 1;

  // The share of the whole, from 0 to 100.
  private get percent(): number {
    const max = this.max > 0 ? this.max : 100;
    return Math.min(100, Math.max(0, (Number(this.value) / max) * 100)) || 0;
  }

  private renderRing(d: number, stroke: number, pct: number, text: string) {
    const r = (d - stroke) / 2;
    const c = d / 2;
    const slot = Math.min(8, Math.max(1, this.color));
    return (
      <div
        class="cf-ring-progress__ring"
        part="ring"
        role="progressbar"
        aria-label={this.label || textOf(this.host, 'progress')}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={pct}
        aria-valuetext={this.caption ? `${text}, ${this.caption}` : text}
      >
        <svg class="cf-ring-progress__svg" width={d} height={d} viewBox={`0 0 ${d} ${d}`} aria-hidden="true">
          <circle class={`cf-ring-progress__track cf-ring-progress__track--s${slot}`} cx={c} cy={c} r={r} stroke-width={stroke}></circle>
          {pct > 0 ? (
            <circle
              class={`cf-ring-progress__arc cf-ring-progress__arc--s${slot}`}
              cx={c}
              cy={c}
              r={r}
              stroke-width={stroke}
              pathLength="100"
              stroke-dasharray={`${pct} 100`}
              transform={`rotate(-90 ${c} ${c})`}
            ></circle>
          ) : null}
        </svg>
        <span class="cf-ring-progress__value" part="value">
          {text}
        </span>
      </div>
    );
  }

  render() {
    const size = SIZES[this.size] ? this.size : 'md';
    const { d, stroke } = SIZES[size] ?? DEFAULT_SIZE;
    const pct = this.percent;
    return (
      <div class={`cf-ring-progress cf-ring-progress--${size}`} part="container" style={paletteStyle(this.palette)}>
        {this.renderRing(d, stroke, pct, formatValue(pct, { format: 'percent' }))}
        {this.label ? (
          <p class="cf-ring-progress__label" part="label">
            {this.label}
          </p>
        ) : null}
        {this.caption ? (
          <p class="cf-ring-progress__caption" part="caption">
            {this.caption}
          </p>
        ) : null}
      </div>
    );
  }
}
