// Implements components/confidence-indicator/spec.md, spec version 0.2.0. Renders the css-elements confidence indicator inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { textOf } from '../../../shared/language/language';

const LEVELS: ReadonlySet<string> = new Set(['high', 'medium', 'low']);

/**
 * A confidence indicator shows how much to trust an estimate, as 3 segments and a word. The `level` attribute is
 * `high` (3 segments filled), `medium` (2), or `low` (1). The element writes the word, such as "High confidence". The
 * basis of the estimate is the `detail` attribute.
 *
 * @part base - The indicator.
 * @part segments - The group of 3 segments, hidden from assistive technology.
 * @part segment - One segment.
 * @part label - The level in words, such as "High confidence".
 * @part detail - The basis of the estimate, when `detail` is set.
 */
@Component({
  tag: 'cf-confidence-indicator',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'confidence-indicator.css',
    'confidence-indicator.host.css',
  ],
  shadow: true,
})
export class CfConfidenceIndicator {
  @Element() host!: HTMLElement;

  /** How much to trust the estimate: high, medium, or low. */
  @Prop({ reflect: true }) level: 'high' | 'medium' | 'low' = 'medium';
  /** The basis of the estimate. */
  @Prop() detail = '';

  render() {
    const level = LEVELS.has(this.level) ? this.level : 'medium';
    return (
      <span part="base" class={{ 'cf-confidence-indicator': true, [`cf-confidence-indicator--${level}`]: true }}>
        <span part="segments" class="cf-confidence-indicator__segments" aria-hidden="true">
          <span part="segment" class="cf-confidence-indicator__segment"></span>
          <span part="segment" class="cf-confidence-indicator__segment"></span>
          <span part="segment" class="cf-confidence-indicator__segment"></span>
        </span>
        <span part="label" class="cf-confidence-indicator__label">
          {textOf(this.host, 'levelConfidence', { level: textOf(this.host, level) })}
        </span>
        {this.detail ? (
          <span part="detail" class="cf-confidence-indicator__detail">
            {this.detail}
          </span>
        ) : null}
      </span>
    );
  }
}
