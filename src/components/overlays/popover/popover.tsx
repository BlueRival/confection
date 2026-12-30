// Implements components/popover/spec.md, spec version 0.1.0. Renders the css-elements popover inside its shadow root.
import { Component, Element, Event, Listen, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { whenDrawn } from '../../../shared/drawn';
import { canFocus, hasBox } from '../../../shared/focus';
import { toPixels } from './popover.helpers';
import { resizeObserver } from '../../../shared/observers';
import { leftInWindow, opensAbove } from '../../../shared/popup';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';
import { CfInteractive } from '../../../shared/interactive';

const MIN_BLOCK = 120;

let nextId = 0;

/**
 * A floating panel anchored to a trigger. It holds interactive content, does not trap focus, and closes on Escape, on
 * a click outside, and when focus leaves. Follows the Dialog (Non-Modal) pattern of the WAI-ARIA Authoring Practices.
 *
 * @slot trigger - The button that opens the popover. When empty, a secondary button labelled `trigger-label` is used.
 * @slot - The popover content.
 * @slot footer - Actions aligned to the inline end.
 * @part trigger - The default trigger button.
 * @part panel - The floating surface.
 * @part header - The header with the heading and the close button.
 * @part heading - The heading.
 * @part close-button - The close icon button.
 * @part body - The content area.
 * @part footer - The footer with the actions.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-popover',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'popover.css',
    'popover.host.css',
  ],
  shadow: true,
})
export class CfPopover extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Whether the popover is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The heading of the panel. */
  @Prop() heading = '';
  /** The accessible name of the panel when it has no heading. */
  @Prop() label = '';
  /** Where the panel lines up with the trigger: start, center, or end. */
  @Prop({ reflect: true }) placement: 'start' | 'center' | 'end' = 'start';
  /** Shows a close button in the header. */
  @Prop({ reflect: true }) closable = false;
  /** The text of the default trigger button. Without it, the text `open` of the language of the page: "Open" in English. */
  @Prop() triggerLabel?: string;

  @State() _above = false;
  @State() _hasFooter = false;
  /** When the popover has opened and focus has moved inside. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask. */
  @Event({ eventName: 'cf-before-close', bubbles: true, composed: true, cancelable: true }) cfBeforeClose!: EventEmitter<{ reason: string }>;
  /** When the popover has closed. `detail.reason` is `escape`, `close-button`, `outside`, `focus-out`, `trigger`, or `method`. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ reason: string }>;

  private readonly uid = `cf-popover-${++nextId}`;
  private reason = '';
  private wasOpen = false;
  private restoreFocus = false;
  private focusWaits = false;
  private lastSize = '';
  private resizeObserver: ResizeObserver | undefined;
  private seen: { open: boolean; placement: string } | null = null;

  private stopPresses?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.closeFor('outside');
    }
  };

  private readonly reposition = (): void => {
    if (this.open) {
      this.place();
    }
  };

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.outsidePointer);
    window.addEventListener('resize', this.reposition);
    window.addEventListener('scroll', this.reposition, true);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    window.removeEventListener('resize', this.reposition);
    window.removeEventListener('scroll', this.reposition, true);
    this.resizeObserver?.disconnect();
  }

  // The slotted trigger, or the default button.
  private trigger(): Element | null {
    const slot = this.host.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="trigger"]');
    return slot?.assignedElements({ flatten: true })[0] ?? this.host.shadowRoot?.querySelector('.cf-popover__default-trigger') ?? null;
  }

  private panel(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-popover__panel') ?? null;
  }

  /** Opens the popover. */
  @Method()
  async show(): Promise<void> {
    this.open = true;
  }

  /** Closes the popover. `reason` is sent with `cf-close`. */
  @Method()
  async close(reason = 'method'): Promise<void> {
    this.closeFor(reason);
  }

  private closeFor(reason: string): void {
    if (!this.open || (reason !== 'method' && this.cfBeforeClose.emit({ reason }).defaultPrevented)) {
      return;
    }
    this.reason = reason;
    this.open = false;
  }

  componentDidRender(): void {
    this.observePanel();
    this.syncTrigger();
    const before = this.seen;
    this.seen = { open: this.open, placement: this.placement };
    if (before && before.open === this.open && before.placement === this.placement) {
      return;
    }
    if (this.open && !this.wasOpen) {
      this.wasOpen = true;
      this.place();
      void this.moveFocusIn();
    } else if (!this.open && this.wasOpen) {
      this.finishClose();
    } else if (this.open) {
      this.place();
    }
  }

  // The panel changes size when its slotted content or footer renders, so it is placed again then. A panel that was not drawn when it opened takes
  // focus when it is.
  private observePanel(): void {
    const panel = this.panel();
    if (this.resizeObserver || !panel) {
      return;
    }
    this.resizeObserver = resizeObserver(() => {
      const size = `${panel.offsetWidth}x${panel.offsetHeight}`;
      if (this.open && size !== this.lastSize) {
        this.place();
      }
      if (this.open && this.focusWaits && hasBox(panel)) {
        void this.moveFocusIn();
      }
    });
    this.resizeObserver.observe(panel);
  }

  private syncTrigger(): void {
    const trigger = this.trigger();
    if (trigger) {
      trigger.setAttribute('aria-expanded', this.open ? 'true' : 'false');
      trigger.setAttribute('aria-controls', `${this.uid}-panel`);
      trigger.setAttribute('aria-haspopup', 'dialog');
    }
  }

  private finishClose(): void {
    this.wasOpen = false;
    this.focusWaits = false;
    const reason = this.reason || 'method';
    this.reason = '';
    const trigger = this.trigger();
    if (this.restoreFocus && trigger instanceof HTMLElement) {
      trigger.focus();
    }
    this.restoreFocus = false;
    this.cfClose.emit({ reason });
  }

  // Chooses above or below (below for a trigger that is outside the window), caps the panel to the room available, and shifts it sideways until it fits the window.
  private place(): void {
    const panel = this.panel();
    const wrapper = this.host.shadowRoot?.querySelector('.cf-popover');
    if (panel && wrapper) {
      const style = getComputedStyle(wrapper);
      const edge = toPixels(style.getPropertyValue('--_edge'));
      const gap = toPixels(style.getPropertyValue('--_gap'));
      panel.style.setProperty('--_max-inline', `${window.innerWidth - 2 * edge}px`);
      panel.style.removeProperty('--_shift');
      panel.style.removeProperty('--_max-block');
      const box = wrapper.getBoundingClientRect();
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      this.lastSize = `${width}x${height}`;
      const rtl = style.direction === 'rtl';
      const alignLeft = (this.placement === 'start') !== rtl;
      const ideal = this.placement === 'center' ? box.left + (box.width - width) / 2 : alignLeft ? box.left : box.right - width;
      panel.style.setProperty('--_shift', `${Math.round(leftInWindow(ideal, width, edge) - ideal)}px`);
      const below = window.innerHeight - box.bottom - gap - edge;
      const above = box.top - gap - edge;
      this._above = opensAbove(box, height + gap + edge);
      panel.style.setProperty('--_max-block', `${Math.max(MIN_BLOCK, this._above ? above : below)}px`);
    }
  }

  // Focus moves in when the panel is drawn. A panel that is opened again in the frame in which its close transition ended is drawn one frame later,
  // and until then nothing in it takes focus. The observer reports the panel when it is drawn: observing it anew makes that report certain, whatever
  // size was reported last.
  private async moveFocusIn(): Promise<void> {
    const panel = this.panel();
    if (panel) {
      this.focusWaits = !hasBox(panel);
      if (!this.focusWaits) {
        await this.focusFirst(panel);
        return;
      }
      this.resizeObserver?.unobserve(panel);
      this.resizeObserver?.observe(panel);
    }
  }

  // Focus goes to the first focusable control in the content or footer, or to the panel itself.
  private async focusFirst(panel: HTMLElement): Promise<void> {
    const candidates = ['slot:not([name])', 'slot[name="footer"]'].flatMap((selector) => {
      const slot = this.host.shadowRoot?.querySelector<HTMLSlotElement>(selector);
      return (slot?.assignedElements({ flatten: true }) ?? []).flatMap((node) => [node, ...node.querySelectorAll('*')]);
    });
    const target = candidates.find(canFocus);
    if (target) {
      await whenDrawn(target);
    }
    (target ?? panel).focus();
    this.cfOpen.emit();
  }

  @Listen('keydown')
  handleKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !this.open || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.restoreFocus = true;
    this.closeFor('escape');
  }

  private readonly handleTriggerClick = (): void => {
    const trigger = this.trigger();
    if (trigger instanceof HTMLElement) {
      // Safari does not focus a button that is clicked, and the key Escape would not come here.
      trigger.focus({ preventScroll: true });
    }
    if (this.open) {
      this.restoreFocus = false;
      this.closeFor('trigger');
    } else {
      this.open = true;
    }
  };

  private readonly handleCloseClick = (): void => {
    this.restoreFocus = true;
    this.closeFor('close-button');
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!this.open || !(next instanceof Node)) {
      return;
    }
    if (!this.host.shadowRoot?.contains(next) && !this.host.contains(next)) {
      this.closeFor('focus-out');
    }
  };

  private readonly handleFooterSlot = (event: Event): void => {
    const slot = targetOf(event, HTMLSlotElement);
    this._hasFooter = slot.assignedNodes({ flatten: true }).length > 0;
  };

  private renderHeader() {
    return (
      <div part="header" class="cf-popover__header">
        <h2 part="heading" class="cf-popover__heading" id={`${this.uid}-heading`}>
          {this.heading}
        </h2>
        {this.closable ? (
          <button part="close-button" class="cf-popover__close" type="button" aria-label={textOf(this.host, 'close')} onClick={this.handleCloseClick}>
            <Icon name="close" class="cf-popover__close-icon" />
          </button>
        ) : null}
      </div>
    );
  }

  render() {
    const hasHeader = Boolean(this.heading) || this.closable;
    const classes = {
      'cf-popover': true,
      'cf-popover--open': this.open,
      'cf-popover--above': this._above,
      'cf-popover--center': this.placement === 'center',
      'cf-popover--end': this.placement === 'end',
    };
    return (
      <div class={classes} onFocusout={this.handleFocusout}>
        <div class="cf-popover__trigger" onClick={this.handleTriggerClick}>
          <slot name="trigger">
            <button part="trigger" type="button" class="cf-button cf-button--secondary cf-popover__default-trigger">
              {this.triggerLabel ?? textOf(this.host, 'open')}
            </button>
          </slot>
        </div>
        <div
          part="panel"
          id={`${this.uid}-panel`}
          class="cf-popover__panel"
          role="dialog"
          tabindex="-1"
          aria-labelledby={this.heading ? `${this.uid}-heading` : undefined}
          aria-label={!this.heading && this.label ? this.label : undefined}
        >
          {hasHeader ? this.renderHeader() : null}
          <div part="body" class="cf-popover__body">
            <slot></slot>
          </div>
          <div part="footer" class="cf-popover__footer" hidden={!this._hasFooter}>
            <slot name="footer" onSlotchange={this.handleFooterSlot}></slot>
          </div>
        </div>
      </div>
    );
  }
}
