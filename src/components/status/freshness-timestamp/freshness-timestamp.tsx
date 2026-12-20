// Implements components/freshness-timestamp/spec.md, spec version 0.2.0. Renders the css-elements freshness timestamp inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';

const STATES = ['fresh', 'stale', 'failed'];

/**
 * A freshness timestamp states when data was last updated, and shows that the data is stale or that a refresh failed.
 * The label, the time, the machine-readable time, and the note are attributes. The consumer sets `state` from the age
 * of the data. The note is drawn for `stale` and `failed` only.
 *
 * @part base - The line that holds the label, the time, and the note.
 * @part label - The word before the time, such as "Updated".
 * @part time - The time element.
 * @part note - The state in words, for `stale` and `failed`.
 */
@Component({
  tag: 'cf-freshness-timestamp',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'freshness-timestamp.css',
    'freshness-timestamp.host.css',
  ],
  shadow: true,
})
export class CfFreshnessTimestamp {
  @Element() host!: HTMLElement;

  /** The word before the time, such as "Updated". */
  @Prop() label = '';
  /** The time as the text to show. */
  @Prop() time = '';
  /** The time in a form a program can read. */
  @Prop() datetime = '';
  /** How old the data is: fresh, stale, or failed. */
  @Prop({ reflect: true }) state: 'fresh' | 'stale' | 'failed' = 'fresh';
  /** The state in words, shown for stale and failed. */
  @Prop() note = '';

  render() {
    const state = STATES.includes(this.state) ? this.state : 'fresh';
    const classes = { 'cf-freshness-timestamp': true, [`cf-freshness-timestamp--${state}`]: state !== 'fresh' };
    return (
      <p part="base" class={classes}>
        <span part="label" class="cf-freshness-timestamp__label">
          {this.label}
        </span>
        <time part="time" class="cf-freshness-timestamp__time" dateTime={this.datetime || undefined}>
          {this.time}
        </time>
        {state !== 'fresh' && this.note ? (
          <span part="note" class="cf-freshness-timestamp__note">
            {this.note}
          </span>
        ) : null}
      </p>
    );
  }
}
