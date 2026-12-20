// Implements components/exit-this-page/spec.md, spec version 0.1.0. Renders the css-elements exit this page bar
// inside its shadow root.
import { Component, Element, Method, Prop, State, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { textOf } from '../../../shared/language/language';

const PRESSES = 3;
const WINDOW_MS = 1000;
const SAYS = ['', 'Shift', 'Shift, Shift'];

/**
 * A control fixed to the top of the viewport that leaves the site at once. A click, Enter, or 3 presses of Shift
 * within 1 second replace the page with the neutral site, so Back does not return to it. It does not clear the
 * browser history. See the spec for what else a service must do.
 *
 * @fires cf-exit - Before the page is replaced. Cancelable. `detail.reason` is `click`, `keyboard`, or `method`.
 *   Clear client storage here.
 * @part offset - The spacer in the page flow that keeps the page header clear of the bar.
 * @part container - The fixed strip.
 * @part bar - The area that takes pointer input.
 * @part link - The link that carries the label and hint.
 * @part label - The label text.
 * @part hint - The hint text, which also shows the Shift count.
 * @part status - The visually hidden live region.
 */
@Component({
  tag: 'cf-exit-this-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'exit-this-page.css', 'exit-this-page.host.css'],
  shadow: true,
})
export class CfExitThisPage {
  @Element() host!: HTMLElement;

  /** The address of the neutral site that replaces the page. */
  @Prop() href = 'https://www.google.com';
  /** The text of the control. Without it, the text `exitPage` of the language of the page: "Exit this page" in English. */
  @Prop() label?: string;
  /** The hint under the label. Without it, the text `exitPageHint` of the language of the page: "Press Shift 3 times" in English. */
  @Prop() hint?: string;

  /** Before the page is replaced. Cancelable. `detail.reason` is `click`, `keyboard`, or `method`. */
  @Event({ eventName: 'cf-exit', bubbles: true, composed: true, cancelable: true }) cfExit!: EventEmitter<{ reason: string }>;

  @State() shown = '';
  @State() announcement = '';

  private presses = 0;
  private timer: number | undefined;

  connectedCallback(): void {
    document.addEventListener('keydown', this.handleKey);
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.handleKey);
    clearTimeout(this.timer);
  }

  /** Fires the cancelable cf-exit event, then replaces the page. Returns false when a listener canceled the exit. */
  @Method()
  async exit(reason = 'method'): Promise<boolean> {
    return this.leave(reason);
  }

  // Replaces the current history entry.
  private navigate(url: string): void {
    window.location.replace(url);
  }

  private leave(reason: string): boolean {
    clearTimeout(this.timer);
    const proceed = !this.cfExit.emit({ reason }).defaultPrevented;
    if (!proceed) {
      this.resetCount();
      return false;
    }
    this.presses = 0;
    this.shown = '';
    this.announcement = textOf(this.host, 'exiting');
    this.navigate(this.href);
    return true;
  }

  private resetCount(): void {
    clearTimeout(this.timer);
    this.presses = 0;
    this.shown = '';
    this.announcement = '';
  }

  private readonly handleKey = (event: KeyboardEvent): void => {
    // Any other key resets the count, so typing capital letters does not exit.
    if (event.key !== 'Shift') {
      if (this.presses) {
        this.resetCount();
      }
      return;
    }
    if (event.repeat) {
      return;
    }
    this.presses += 1;
    if (this.presses === 1) {
      this.timer = window.setTimeout(() => this.resetCount(), WINDOW_MS);
    }
    if (this.presses >= PRESSES) {
      this.leave('keyboard');
      return;
    }
    this.shown = SAYS[this.presses] ?? '';
    this.announcement = SAYS[this.presses] ?? '';
  };

  private readonly handleClick = (event: MouseEvent): void => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    this.leave('click');
  };

  render() {
    return [
      <div part="offset" class="cf-exit-this-page__offset"></div>,
      <div part="container" class="cf-exit-this-page">
        <div part="bar" class="cf-exit-this-page__bar">
          <a part="link" class="cf-exit-this-page__link" href={this.href} onClick={this.handleClick}>
            <span part="label" class="cf-exit-this-page__label">
              {this.label ?? textOf(this.host, 'exitPage')}
            </span>
            <span part="hint" class="cf-exit-this-page__hint" aria-hidden="true">
              {this.shown || (this.hint ?? textOf(this.host, 'exitPageHint'))}
            </span>
          </a>
        </div>
        <p part="status" class="cf-exit-this-page__status" role="status">
          {this.announcement}
        </p>
      </div>,
    ];
  }
}
