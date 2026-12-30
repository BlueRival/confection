import { Component, Element, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { deepActiveElement } from '../../../shared/focus';
import { textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

const CLEAR_MS = 2000;

/**
 * A loading overlay lies over content that loads again or is being saved. The old content stays in sight behind a veil, and
 * nothing in it takes a click, a key or the focus until `loading` ends. Then the focus goes back to the control that had it.
 *
 * It blocks the content at once. The veil comes only after a moment, so a fast answer does not flicker.
 *
 * @slot - The content that the overlay lies over.
 * @part base - The region, which says that it is busy while it loads.
 * @part content - The content, which takes no click and no focus while it loads.
 * @part veil - The veil over the content.
 * @part message - The ring and the text on the veil.
 * @part status - The message for a screen reader.
 */
@Component({
  tag: 'cf-loading-overlay',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'loading-overlay.css', 'loading-overlay.host.css'],
  shadow: true,
})
export class CfLoadingOverlay extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Lays the overlay over the content. */
  @Prop({ reflect: true }) loading = false;
  /** What loads, such as "Loading the orders". Without it, the text `loading` of the language of the page: "Loading" in English. */
  @Prop() label?: string;
  /** The message for a screen reader at the end. Without it, the text `loaded` of the language of the page: "Loaded" in English. */
  @Prop() loadedLabel?: string;
  /** How long the overlay waits before it shows, in milliseconds. */
  @Prop() delay = 300;

  /** What it shows: nothing, the veil, or for two seconds the news that the content is there. */
  @State() _shows: 'nothing' | 'veil' | 'news' = 'nothing';

  private timer = 0;
  private hadFocus: Element | null = null;
  private base: HTMLElement | undefined;

  componentWillLoad(): void {
    this._shows = this.loading ? 'veil' : 'nothing';
  }

  disconnectedCallback(): void {
    clearTimeout(this.timer);
  }

  // Runs before the content is blocked, while the control still has the focus.
  @Watch('loading')
  onLoadingChange(): void {
    clearTimeout(this.timer);
    if (this.loading) {
      this.hadFocus = this.focusInside();
      this._shows = 'nothing';
      this.later(this.delay, 'veil');
    } else if (this._shows === 'veil') {
      this._shows = 'news';
      this.later(CLEAR_MS, 'nothing');
    }
  }

  componentDidRender(): void {
    if (!this.loading && this.hadFocus) {
      this.giveFocusBack(this.hadFocus);
      this.hadFocus = null;
    }
  }

  private later(ms: number, shows: 'nothing' | 'veil'): void {
    this.timer = window.setTimeout(() => {
      this._shows = shows;
    }, ms);
  }

  private focusInside(): Element | null {
    const root = this.host.getRootNode();
    const { activeElement } = root instanceof ShadowRoot ? root : document;
    return this.host.contains(activeElement) ? deepActiveElement() : null;
  }

  // A reader who went on to another control stays there.
  private giveFocusBack(control: Element): void {
    const active = deepActiveElement();
    if (active && active !== document.body && active !== control) {
      return;
    }
    const target = control.isConnected && control instanceof HTMLElement ? control : this.base;
    target?.focus();
  }

  private renderVeil(label: string): VNode {
    return (
      <div part="veil" class="cf-loading-overlay__veil" aria-hidden="true">
        <p part="message" class="cf-loading-overlay__message">
          <span class="cf-loading-overlay__ring"></span>
          {label}
        </p>
      </div>
    );
  }

  render(): VNode[] {
    const label = this.label ?? textOf(this.host, 'loading');
    const said = { nothing: '', veil: label, news: this.loadedLabel ?? textOf(this.host, 'loaded') }[this._shows];
    const isVeiled = this._shows === 'veil';
    // The message is outside of the busy region, because a screen reader can hold back what a busy region says.
    return [
      <div
        part="base"
        class={{ 'cf-loading-overlay': true, 'cf-loading-overlay--veiled': isVeiled }}
        aria-busy={String(this.loading)}
        tabindex={-1}
        ref={(base) => (this.base = base)}
      >
        <div part="content" inert={this.loading}>
          <slot></slot>
        </div>
        {isVeiled ? this.renderVeil(label) : null}
      </div>,
      <p part="status" class="cf-visually-hidden-text" role="status">
        {said}
      </p>,
    ];
  }
}
