// The state of one thing in a word, as text with an icon, as a dot, or as a pill. It says a change of the word while the page is open.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { stateWord } from '../../../shared/language/state-words';
import type { HealthState, StatusForm, StatusTone } from '../../../shared/setting-types';

// Each tone has an icon of its own shape, so the state never depends on color.
const ICONS: Readonly<Record<StatusTone, IconName>> = { neutral: 'help', success: 'success', warning: 'warning', error: 'error', info: 'info' };
const TONES: Readonly<Record<HealthState, StatusTone>> = {
  operational: 'success',
  degraded: 'warning',
  outage: 'error',
  maintenance: 'info',
  unknown: 'neutral',
};
const PULSE_MS = 1100;

/**
 * Names the state of one thing, such as a service or a request, in a word with a mark in the color of the state. `form` draws it as text with an icon,
 * as a dot for a dense list, or as a pill that stands out in a table.
 *
 * `state` takes a health state and brings its word in the language of the page, its color and its icon. For any other state, write the word in `label`
 * and choose the `tone`. When the word changes while the page is open, a screen reader says the new one.
 *
 * @part base - The name, the mark and the words together.
 * @part mark - The box that holds the icon or the dot. A pill draws its own shape.
 * @part name - The name of the thing, when `name` is set.
 * @part label - The word for the state. It is the pill with `form="pill"`.
 * @part detail - The cause or the time, when `detail` is set.
 * @part announcer - The visually hidden text that a screen reader hears after a change.
 * @part icon - The icon, with `form="text"`.
 */
@Component({
  tag: 'cf-status',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/status-pill.css',
    'status.css',
    'status.host.css',
  ],
  shadow: true,
})
export class CfStatus {
  @Element() host!: HTMLElement;

  /** How it looks: text (with an icon), dot (with a small dot), or pill (a filled shape around the word). */
  @Prop({ reflect: true }) form: StatusForm = 'text';
  /** A health state, which brings its word, color and icon: operational, degraded, outage, maintenance, or unknown. */
  @Prop({ reflect: true }) state: HealthState = 'unknown';
  /** The word for the state, in place of the word that `state` brings. */
  @Prop() label = '';
  /** The meaning of the state, which sets the color and the icon: neutral, success, warning, error, or info. Without it, `state` sets them. */
  @Prop({ reflect: true }) tone?: StatusTone;
  /** The name of the thing that has the state. It stands before the word. */
  @Prop() name = '';
  /** The cause or the time. */
  @Prop() detail = '';

  @State() announcement = '';
  @State() changed = false;

  private lastWord = '';
  private ready = false;
  private pulseTimer = 0;

  private get word(): string {
    return this.label || stateWord(this.host, this.state);
  }

  // The first word is part of the page and stays silent. A word and its tone may change together, so the change is told once, before the drawing.
  componentWillRender(): void {
    const { word } = this;
    if (this.ready && word !== this.lastWord) {
      this.announcement = this.name ? `${this.name}: ${word}` : word;
      this.changed = true;
      clearTimeout(this.pulseTimer);
      this.pulseTimer = window.setTimeout(() => {
        this.changed = false;
      }, PULSE_MS);
    }
    this.lastWord = word;
  }

  componentDidLoad(): void {
    this.ready = true;
  }

  disconnectedCallback(): void {
    clearTimeout(this.pulseTimer);
  }

  private renderMark(tone: StatusTone): VNode | null {
    if (this.form === 'pill') {
      return null;
    }
    const icon = !this.label && this.state === 'maintenance' ? 'clock' : ICONS[tone];
    return (
      <span part="mark" class="cf-status__mark" aria-hidden="true">
        {this.form === 'dot' ? <span class="cf-status__dot"></span> : <Icon name={icon} class="cf-status__icon" />}
      </span>
    );
  }

  render() {
    const chosen = this.tone ?? TONES[this.state] ?? 'neutral';
    const tone = ICONS[chosen] ? chosen : 'neutral';
    const form = this.form === 'dot' || this.form === 'pill' ? this.form : 'text';
    const classes = { 'cf-status': true, [`cf-status--${form}`]: true, [`cf-status--${tone}`]: true, 'cf-status--changed': this.changed };
    const labelClass = {
      'cf-status__label': form !== 'pill',
      'cf-status-pill': form === 'pill',
      [`cf-status-pill--${tone}`]: form === 'pill' && tone !== 'neutral',
    };
    return (
      <span part="base" class={classes}>
        {this.renderMark(tone)}
        <span class="cf-status__text">
          <span>
            {this.name ? <span part="name" class="cf-status__name">{`${this.name}: `}</span> : null}
            <span part="label" class={labelClass}>
              {this.word}
            </span>
          </span>
          {this.detail ? (
            <span part="detail" class="cf-status__detail">
              {this.detail}
            </span>
          ) : null}
        </span>
        <span part="announcer" class="cf-visually-hidden-text" role="status">
          {this.announcement}
        </span>
      </span>
    );
  }
}
