// Implements components/status-indicator/spec.md, spec version 0.1.0. Renders the css-elements status indicator inside
// its shadow root.
import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { stateWord } from '../../../shared/language/state-words';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';

interface StatusEntry {
  readonly word: string;
  readonly glyph: IconName;
}

// Each status has its own word and its own glyph shape, so the status never depends on color.
const STATUSES: Readonly<Record<string, StatusEntry>> = {
  operational: { word: 'Operational', glyph: 'success' },
  degraded: { word: 'Degraded', glyph: 'warning' },
  outage: { word: 'Outage', glyph: 'error' },
  maintenance: { word: 'Maintenance', glyph: 'clock' },
  unknown: { word: 'Unknown', glyph: 'help' },
};
const UNKNOWN: StatusEntry = { word: 'Unknown', glyph: 'help' };
const PULSE_MS = 1100;

/**
 * The current state of one service or item as a glyph and a word. A change after the first render is announced
 * politely and pulses the glyph once.
 *
 * @part container - The glyph and the text together.
 * @part mark - The box that holds the glyph and the pulse.
 * @part glyph - The status icon.
 * @part name - The service name, when set.
 * @part label - The status word.
 * @part detail - The detail line, when set.
 * @part announcer - The visually hidden live region.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-status-indicator',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'status-indicator.css', 'status-indicator.host.css'],
  shadow: true,
})
export class CfStatusIndicator {
  @Element() host!: HTMLElement;

  /** The state: operational, degraded, outage, maintenance, or unknown. */
  @Prop({ reflect: true }) status: 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown' = 'unknown';
  /** The name of the service or item. */
  @Prop() name = '';
  /** Replaces the word of the status. */
  @Prop() label = '';
  /** A line of detail under the word. */
  @Prop() detail = '';

  @State() announcement = '';
  @State() changed = false;

  private ready = false;
  private pulseTimer = 0;

  private entry(): StatusEntry {
    return STATUSES[this.status] ?? UNKNOWN;
  }

  private word(): string {
    return this.label || stateWord(this.host, this.entry().word);
  }

  componentDidLoad(): void {
    // Changes before this point are the first render, which stays silent.
    this.ready = true;
  }

  @Watch('status')
  onStatusChange(): void {
    if (!this.ready) {
      return;
    }
    this.announcement = `${this.name ? `${this.name}: ` : ''}${this.word()}`;
    this.changed = true;
    clearTimeout(this.pulseTimer);
    this.pulseTimer = window.setTimeout(() => {
      this.changed = false;
    }, PULSE_MS);
  }

  disconnectedCallback(): void {
    clearTimeout(this.pulseTimer);
  }

  render() {
    const status = STATUSES[this.status] ? this.status : 'unknown';
    return (
      <span
        part="container"
        class={{ 'cf-status-indicator': true, [`cf-status-indicator--${status}`]: true, 'cf-status-indicator--changed': this.changed }}
      >
        <span part="mark" class="cf-status-indicator__mark">
          <Icon name={this.entry().glyph} class="cf-status-indicator__glyph" />
        </span>
        <span class="cf-status-indicator__text">
          <span>
            {this.name ? <span part="name" class="cf-status-indicator__name">{`${this.name}: `}</span> : null}
            <span part="label" class="cf-status-indicator__label">
              {this.word()}
            </span>
          </span>
          {this.detail ? (
            <span part="detail" class="cf-status-indicator__detail">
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
