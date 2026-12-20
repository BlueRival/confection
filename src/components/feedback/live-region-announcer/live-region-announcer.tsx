// Implements components/live-region-announcer/spec.md, spec version 0.1.0. Renders the css-elements live regions
// inside its shadow root.
import { Component, Element, Method, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { Politeness } from '../../../shared/live-region-announcer/live-region-announcer.types';

// Milliseconds between clearing a region and writing the next message. The empty text in between makes a screen
// reader treat a repeated message as a new change.
const SET_DELAY = 100;
// Milliseconds a message stays alone in its region before the next queued message replaces it.
const QUEUE_GAP = 150;
// Milliseconds a new announcer waits after it first renders before it writes anything. A region must exist before
// its text changes, or some screen readers ignore the first change.
const PRIME_DELAY = 150;
// Milliseconds after the last message before a region is emptied, so old text is not left for a reading cursor.
const CLEAR_AFTER = 5000;

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Announces short messages to screen readers through two visually hidden live regions. Place one on the page, near the
 * end of the body, or call the `announce` function of `live-region-announcer.helpers` and the first call places it.
 *
 * @fires cf-announce - When a message is written to a region. `detail.message` and `detail.politeness`.
 * @part polite - The region with `role="status"` and `aria-live="polite"`.
 * @part assertive - The region with `role="alert"` and `aria-live="assertive"`.
 */
@Component({
  tag: 'cf-live-region-announcer',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'live-region-announcer.css',
    'live-region-announcer.host.css',
  ],
  shadow: true,
})
export class CfLiveRegionAnnouncer {
  @Element() host!: HTMLElement;
  /** When a message is written to a region. `detail.message` and `detail.politeness`. */
  @Event({ eventName: 'cf-announce', bubbles: true, composed: true, cancelable: false }) cfAnnounce!: EventEmitter<{
    message: string;
    politeness: Politeness;
  }>;

  private readonly queues: Record<Politeness, string[]> = { polite: [], assertive: [] };
  private readonly draining: Record<Politeness, boolean> = { polite: false, assertive: false };
  private readonly clearTimers: Record<Politeness, number> = { polite: 0, assertive: 0 };
  // Resolved by componentDidLoad: the regions exist from then on.
  private markLoaded!: () => void;
  private readonly loaded = new Promise<void>((resolve) => {
    this.markLoaded = resolve;
  });
  private ready: Promise<void> = this.loaded.then(() => sleep(PRIME_DELAY));

  connectedCallback(): void {
    this.ready = this.loaded.then(() => sleep(PRIME_DELAY));
  }

  componentDidLoad(): void {
    this.markLoaded();
  }

  disconnectedCallback(): void {
    clearTimeout(this.clearTimers.polite);
    clearTimeout(this.clearTimers.assertive);
  }

  private region(politeness: Politeness): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`[part="${politeness}"]`) ?? null;
  }

  private write(level: Politeness, text: string): void {
    const region = this.region(level);
    if (region) {
      region.textContent = text;
    }
  }

  /**
   * Queues a message on the region for its politeness and returns at once, without waiting for the queue to drain. An
   * unknown politeness is read as polite.
   */
  @Method()
  async announce(message: string, politeness = 'polite'): Promise<void> {
    const level: Politeness = politeness === 'assertive' ? 'assertive' : 'polite';
    this.queues[level].push(message);
    if (!this.draining[level]) {
      void this.drain(level);
    }
  }

  private async drain(level: Politeness): Promise<void> {
    this.draining[level] = true;
    await this.ready;
    clearTimeout(this.clearTimers[level]);
    for (let message = this.queues[level].shift(); message !== undefined; message = this.queues[level].shift()) {
      this.write(level, '');
      await sleep(SET_DELAY);
      this.write(level, message);
      this.cfAnnounce.emit({ message, politeness: level });
      await sleep(QUEUE_GAP);
    }
    this.draining[level] = false;
    this.clearTimers[level] = window.setTimeout(() => this.write(level, ''), CLEAR_AFTER);
  }

  render() {
    return (
      <div class="cf-live-region-announcer">
        <div part="polite" class="cf-live-region-announcer__region" role="status" aria-live="polite" aria-atomic="true"></div>
        <div part="assertive" class="cf-live-region-announcer__region" role="alert" aria-live="assertive" aria-atomic="true"></div>
      </div>
    );
  }
}
