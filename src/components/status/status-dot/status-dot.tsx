// Implements components/status-dot/spec.md, spec version 0.2.0. Renders the css-elements status dot inside its shadow root.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';

const TONES = ['neutral', 'success', 'warning', 'error', 'info'];

/**
 * A status dot places a small colored circle before a word that states a state. The state word and the detail are
 * attributes. The `tone` attribute sets the dot color: `neutral`, `success`, `warning`, `error`, or `info`.
 *
 * @part base - The inline element that holds the dot, the label, and the detail.
 * @part label - The state word.
 * @part detail - The cause or the time, when `detail` is set.
 */
@Component({
  tag: 'cf-status-dot',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'status-dot.css', 'status-dot.host.css'],
  shadow: true,
})
export class CfStatusDot {
  @Element() host!: HTMLElement;

  /** The state word. */
  @Prop() label = '';
  /** The cause or the time. */
  @Prop() detail = '';
  /** The color of the dot: neutral, success, warning, error, or info. */
  @Prop({ reflect: true }) tone: 'neutral' | 'success' | 'warning' | 'error' | 'info' = 'neutral';

  render() {
    const tone = TONES.includes(this.tone) ? this.tone : 'neutral';
    const classes = { 'cf-status-dot': true, [`cf-status-dot--${tone}`]: tone !== 'neutral' };
    return (
      <span part="base" class={classes}>
        <span part="label" class="cf-status-dot__label">
          {this.label}
        </span>
        {this.detail ? (
          <Fragment>
            {' '}
            <span part="detail" class="cf-status-dot__detail">
              {this.detail}
            </span>
          </Fragment>
        ) : null}
      </span>
    );
  }
}
