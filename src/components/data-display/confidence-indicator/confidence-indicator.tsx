// How much to trust an estimate, on any scale: a percentage as a bar, or named levels as segments, always with the words.
import { AttrDeserialize, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf, readerOf } from '../../../shared/language/language';
import { numberFormat } from '../../../shared/language/numbers';

const LEVELS = ['low', 'medium', 'high'] as const;

/** What the indicator draws: how full it is, in how many segments, and the words for it. */
interface Reading {
  /** The visible words. */
  readonly words: string;
  /** The words for a screen reader, when the visible ones do not say that this is a confidence. */
  readonly spoken?: string;
  /** From 0 to 1 for a percentage. */
  readonly share?: number;
  /** For levels: how many there are, and how many are filled. */
  readonly total: number;
  readonly filled: number;
}

/**
 * A confidence indicator shows how much to trust an estimate, on the scale that your company uses.
 *
 * For a percentage, set `percent`: it draws a bar and writes "72% confidence". For levels, set `level`: it draws a segment for each level and fills them
 * up to the one that is named. Without more, the levels are low, medium and high, and it writes them in the language of the page. For a scale of your
 * own, list the names in `levels` from the lowest to the highest, as many as you need. The basis of the estimate goes in `detail`.
 *
 * @part base - The indicator.
 * @part bar - The bar of a percentage, hidden from assistive technology.
 * @part segments - The group of segments, hidden from assistive technology.
 * @part segment - One segment.
 * @part label - The confidence in words, such as "High confidence".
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

  /** The confidence as a number from 0 to 100. It takes the place of a level. */
  @Prop() percent?: number;
  /** The level: low, medium, or high, or one of your own `levels`, written as it is there. */
  @Prop({ reflect: true }) level = '';
  /** The names of the levels of your own scale, from the lowest to the highest. The attribute is a comma-separated list. */
  @Prop() levels: string[] = [];
  /** The basis of the estimate. */
  @Prop() detail = '';

  // Reads the comma-separated attribute.
  @AttrDeserialize('levels')
  parseLevels(text: string | null): string[] {
    return (text ?? '')
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
  }

  private percentReading(percent: number): Reading {
    const share = Math.min(Math.max(percent, 0), 100) / 100;
    const level = numberFormat(readerOf(this.host), { style: 'percent', maximumFractionDigits: 1 }).format(share);
    return { words: textOf(this.host, 'levelConfidence', { level }), share, total: 0, filled: 0 };
  }

  private levelReading(): Reading {
    const own = this.levels ?? [];
    if (own.length > 0) {
      const spoken = this.level ? textOf(this.host, 'confidenceIs', { level: this.level }) : undefined;
      return { words: this.level || textOf(this.host, 'unknown'), spoken, total: own.length, filled: own.indexOf(this.level) + 1 };
    }
    const at = LEVELS.findIndex((name) => name === this.level);
    const known = LEVELS[at];
    const level = known ? textOf(this.host, known) : this.level || textOf(this.host, 'unknown');
    return { words: textOf(this.host, 'levelConfidence', { level }), total: LEVELS.length, filled: at + 1 };
  }

  private renderScale({ share, total, filled }: Reading): VNode {
    if (share !== undefined) {
      return <span part="bar" class="cf-confidence-indicator__bar" aria-hidden="true" style={{ '--_share': String(share) }}></span>;
    }
    return (
      <span part="segments" class="cf-confidence-indicator__segments" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span
            part="segment"
            class={{ 'cf-confidence-indicator__segment': true, 'cf-confidence-indicator__segment--filled': index < filled }}
          ></span>
        ))}
      </span>
    );
  }

  render() {
    const hasPercent = typeof this.percent === 'number' && !Number.isNaN(this.percent);
    const reading = hasPercent && this.percent !== undefined ? this.percentReading(this.percent) : this.levelReading();
    return (
      <span part="base" class="cf-confidence-indicator">
        {this.renderScale(reading)}
        <span part="label" class="cf-confidence-indicator__label">
          {reading.spoken
            ? [<span aria-hidden="true">{reading.words}</span>, <span class="cf-visually-hidden-text">{reading.spoken}</span>]
            : reading.words}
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
