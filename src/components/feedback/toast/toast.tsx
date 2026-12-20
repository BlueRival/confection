import { textOf } from '../../../shared/language/language';
// Implements components/toast/spec.md, spec version 0.1.0. Renders the css-elements toast inside its shadow root.
import { Component, Element, Method, Prop, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { ToastVariant } from '../../../shared/setting-types';

const ICONS: Readonly<Record<string, IconName>> = { info: 'info', success: 'success', warning: 'warning', error: 'error' };
const LABELS: Readonly<Record<string, string>> = { info: 'information', success: 'success', warning: 'warning', error: 'error' };
const DEFAULT_DURATION = 6000;

/**
 * A short message about an action that just happened. Create one with the `showToast` function of `toast.helpers`, or
 * place `cf-toast` in a `cf-toast-region`.
 *
 * @slot - The message text.
 * @fires cf-action - When the user presses the action button.
 * @fires cf-close - When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`.
 * @part container - The toast surface.
 * @part icon - The variant icon.
 * @part message - The message text.
 * @part action - The action button.
 * @part close - The close button.
 */
@Component({
  tag: 'cf-toast',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'toast.css', 'toast.host.css'],
  shadow: true,
})
export class CfToast {
  @Element() host!: HTMLElement;

  /** The kind of message: info, success, warning, or error. An error toast never closes by itself. */
  @Prop({ reflect: true }) variant: ToastVariant = 'info';
  /** The text of the action button. Without it there is no action button. */
  @Prop() actionLabel = '';
  /** How long the toast stays, in milliseconds. 0 keeps it until the user closes it. */
  @Prop() duration = DEFAULT_DURATION;
  /** Marks the toast as leaving, which starts its exit. */
  @Prop({ reflect: true, mutable: true }) leaving = false;
  /** When the user presses the action button. */
  @Event({ eventName: 'cf-action', bubbles: true, composed: true, cancelable: false }) cfAction!: EventEmitter<void>;
  /** When the toast starts to leave. `detail.reason` is `timeout`, `close-button`, `action`, `limit`, or `method`. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ reason: string }>;

  private remaining = 0;
  private timer = 0;
  private startedAt = 0;
  private hovered = false;
  private focused = false;
  // Set while a dismiss waits for the render that draws the leaving state.
  private leavingDrawn: (() => void) | null = null;

  private get autoDismiss(): boolean {
    return this.variant !== 'error' && this.duration > 0;
  }

  connectedCallback(): void {
    this.applyRole();
    this.remaining = this.duration;
    this.host.addEventListener('mouseenter', this.handleEnter);
    this.host.addEventListener('mouseleave', this.handleLeave);
    this.host.addEventListener('focusin', this.handleFocusIn);
    this.host.addEventListener('focusout', this.handleFocusOut);
    this.arm();
  }

  disconnectedCallback(): void {
    clearTimeout(this.timer);
    this.host.removeEventListener('mouseenter', this.handleEnter);
    this.host.removeEventListener('mouseleave', this.handleLeave);
    this.host.removeEventListener('focusin', this.handleFocusIn);
    this.host.removeEventListener('focusout', this.handleFocusOut);
  }

  @Watch('variant')
  onVariantChange(): void {
    this.applyRole();
    this.arm();
  }

  // A duration that arrives once the toast is on the page starts the time again, from that duration.
  @Watch('duration')
  onDurationChange(): void {
    this.remaining = this.duration;
    this.arm();
  }

  // The first render has the properties that a page set in the turn in which the toast joined it. No watcher runs for those.
  componentDidLoad(): void {
    this.onDurationChange();
  }

  componentDidRender(): void {
    if (!this.leaving || !this.leavingDrawn) {
      return;
    }
    const done = this.leavingDrawn;
    this.leavingDrawn = null;
    done();
  }

  // The toast is its own live region: polite status, or an assertive alert for error.
  private applyRole(): void {
    if (this.variant === 'error') {
      this.host.setAttribute('role', 'alert');
      this.host.removeAttribute('aria-live');
    } else {
      this.host.setAttribute('role', 'status');
      this.host.setAttribute('aria-live', 'polite');
    }
    this.host.setAttribute('aria-atomic', 'true');
  }

  private arm(): void {
    clearTimeout(this.timer);
    if (!this.autoDismiss || this.hovered || this.focused || this.leaving) {
      return;
    }
    this.startedAt = Date.now();
    this.timer = window.setTimeout(() => {
      void this.leave('timeout');
    }, this.remaining);
  }

  private pause(): void {
    if (!this.timer) {
      return;
    }
    clearTimeout(this.timer);
    this.timer = 0;
    this.remaining = Math.max(0, this.remaining - (Date.now() - this.startedAt));
  }

  private readonly handleEnter = (): void => {
    this.hovered = true;
    this.pause();
  };
  private readonly handleLeave = (): void => {
    this.hovered = false;
    this.arm();
  };
  private readonly handleFocusIn = (): void => {
    this.focused = true;
    this.pause();
  };
  private readonly handleFocusOut = (): void => {
    // The focused element has not changed yet when focusout fires, so check on the next turn.
    setTimeout(() => {
      this.focused = this.host.matches(':focus-within');
      if (!this.focused) {
        this.arm();
      }
    });
  };

  /** Plays the exit motion, then removes the toast. `reason` is reported in `cf-close`. */
  @Method()
  async dismiss(reason = 'method'): Promise<void> {
    await this.leave(reason);
  }

  private async leave(reason: string): Promise<void> {
    if (this.leaving) {
      return;
    }
    const drawn = new Promise<void>((resolve) => {
      this.leavingDrawn = resolve;
    });
    this.leaving = true;
    clearTimeout(this.timer);
    this.cfClose.emit({ reason });
    await drawn;
    await Promise.allSettled(
      (this.host.shadowRoot?.querySelector('[part="container"]')?.getAnimations({ subtree: true }) ?? []).map((a) => a.finished),
    );
    this.host.remove();
  }

  private readonly handleAction = (): void => {
    this.cfAction.emit();
    void this.leave('action');
  };

  private readonly handleClose = (): void => {
    void this.leave('close-button');
  };

  render() {
    const variant = ICONS[this.variant] ? this.variant : 'info';
    return (
      <div part="container" class={{ 'cf-toast': true, [`cf-toast--${variant}`]: variant !== 'info', 'cf-toast--leaving': this.leaving }}>
        <Icon name={ICONS[variant] ?? 'info'} class="cf-toast__icon" />
        <div class="cf-toast__body">
          <p part="message" class="cf-toast__message">
            <span class="cf-visually-hidden-text">{`${textOf(this.host, LABELS[variant] ?? 'information')}: `}</span>
            <slot></slot>
          </p>
          {this.actionLabel ? (
            <button part="action" class="cf-toast__action" type="button" onClick={this.handleAction}>
              {this.actionLabel}
            </button>
          ) : null}
        </div>
        <button part="close" class="cf-toast__close" type="button" aria-label={textOf(this.host, 'close')} onClick={this.handleClose}>
          <Icon name="close" class="cf-toast__close-icon" />
        </button>
      </div>
    );
  }
}
