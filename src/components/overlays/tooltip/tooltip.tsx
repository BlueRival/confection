// Implements components/tooltip/spec.md, spec version 0.1.0. Renders the css-elements tooltip inside its shadow root.
import { Component, Element, Method, Prop, State, h } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { resolveTarget } from './tooltip.helpers';
import { placementWatch } from '../../../shared/placement-watch';
import { inWindow, leftInWindow, opensAbove } from '../../../shared/popup';

/**
 * A short text that appears when a trigger is hovered or focused. Put the trigger in the default slot. The text is
 * plain text and never holds a link or a button. Follows the Tooltip pattern of the WAI-ARIA Authoring Practices.
 *
 * The text is added to the trigger as `aria-description`, so a screen reader announces it after the trigger's name.
 * Set `decorative` when the text repeats the trigger's accessible name.
 *
 * @slot - The trigger: a button, a link, or any focusable element.
 * @part container - The wrapper around the trigger. The bubble is positioned against it.
 * @part bubble - The bubble with the text.
 */
@Component({
  tag: 'cf-tooltip',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'tooltip.css', 'tooltip.host.css'],
  shadow: true,
})
export class CfTooltip {
  @Element() host!: HTMLElement;

  /** The text in the bubble. */
  @Prop() text = '';
  /** Where the bubble opens: bottom, or top. The bubble flips when there is no room. */
  @Prop({ reflect: true }) placement: 'top' | 'bottom' = 'bottom';
  /** How long the pointer or focus must stay, in milliseconds, before the bubble opens. */
  @Prop() delay = 500;
  /** Stops the bubble from opening. */
  @Prop({ reflect: true }) disabled = false;
  /** Leaves out the description link, for a trigger that has its own name. */
  @Prop({ reflect: true }) decorative = false;
  /** Whether the bubble is shown. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _above = false;
  @State() _align = 'center';
  @State() _shift = 0;

  private timer: number | undefined;
  private described: Element | null = null;
  private describedText = '';
  private readonly watch = placementWatch(() => this.place());
  private seen: { open: boolean; text: string; decorative: boolean } | null = null;

  private readonly onDocumentKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      this.hideNow();
    }
  };

  // A press anywhere closes the bubble. A touch screen has no pointer that leaves the trigger, so without this the bubble stays over the page.
  private readonly onDocumentPointerDown = (): void => {
    if (this.open) {
      this.hideNow();
    }
  };

  connectedCallback(): void {
    document.addEventListener('keydown', this.onDocumentKeydown, true);
    document.addEventListener('pointerdown', this.onDocumentPointerDown, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.onDocumentKeydown, true);
    document.removeEventListener('pointerdown', this.onDocumentPointerDown, true);
    clearTimeout(this.timer);
    this.watch.stop();
    this.clearDescription();
  }

  componentDidRender(): void {
    const before = this.seen;
    this.seen = { open: this.open, text: this.text, decorative: this.decorative };
    if (!before || before.text !== this.text || before.decorative !== this.decorative) {
      void this.syncDescription();
    }
    if (this.open !== (before?.open ?? false)) {
      this.followPlace();
    }
  }

  // Places the bubble when it opens, and again each time the trigger, the bubble or the window changes size while it is open.
  private followPlace(): void {
    const bubble = this.bubble();
    if (!this.open || !bubble) {
      this.watch.stop();
      return;
    }
    this.place();
    this.watch.start([this.host, bubble]);
  }

  private bubble(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-tooltip__bubble') ?? null;
  }

  // The first element in the slot is the trigger.
  private trigger(): Element | null {
    return this.host.shadowRoot?.querySelector('slot')?.assignedElements({ flatten: true })[0] ?? null;
  }

  private clearDescription(): void {
    const el = this.described;
    this.described = null;
    if (el && this.describedText && el.getAttribute('aria-description') === this.describedText) {
      el.removeAttribute('aria-description');
    }
  }

  // Chrome does not allow aria-describedby to point from a slotted element into this shadow root, so the text goes on
  // the trigger as aria-description.
  private async syncDescription(): Promise<void> {
    const trigger = this.trigger();
    if (trigger) {
      await whenDrawn(trigger);
    }
    const target = resolveTarget(trigger);
    if (this.described && this.described !== target) {
      this.clearDescription();
    }
    if (!target || this.decorative || !this.text) {
      this.clearDescription();
      return;
    }
    const existing = target.getAttribute('aria-description');
    if (existing && existing !== this.describedText) {
      return;
    }
    target.setAttribute('aria-description', this.text);
    this.described = target;
    this.describedText = this.text;
  }

  // Opens below the trigger. Flips above when there is no room below and more room above, or when `placement` is top and
  // there is room above. Centers on the trigger and aligns to the start or end edge when the bubble would run past a
  // window edge. A bubble with no room on any of these is moved by what it lacks, so it stays in the window.
  private place(): void {
    const bubble = this.bubble();
    const container = this.host.shadowRoot?.querySelector('.cf-tooltip');
    if (bubble && container) {
      const box = container.getBoundingClientRect();
      const height = bubble.offsetHeight;
      const width = bubble.offsetWidth;
      const room = { below: window.innerHeight - box.bottom, above: box.top };
      // A tooltip whose trigger is outside the window keeps the side that `placement` names.
      this._above = this.placement === 'top' ? !inWindow(box) || room.above >= height || room.above > room.below : opensAbove(box, height);
      const viewport = document.documentElement.clientWidth;
      const centered = box.left + box.width / 2 - width / 2;
      let align: string;
      if (centered >= 0 && centered + width <= viewport) {
        align = 'center';
      } else if (box.left + width <= viewport) {
        align = 'start';
      } else if (box.right - width >= 0) {
        align = 'end';
      } else {
        align = centered < 0 ? 'start' : 'end';
      }
      const left = { center: centered, start: box.left, end: box.right - width }[align] ?? centered;
      this._shift = leftInWindow(left, width, 0) - left;
      // Physical left and right differ from start and end in a right-to-left page.
      if (getComputedStyle(this.host).direction === 'rtl' && align !== 'center') {
        align = align === 'start' ? 'end' : 'start';
      }
      this._align = align;
    }
  }

  private schedule(): void {
    clearTimeout(this.timer);
    if (this.disabled || this.open || !this.text) {
      return;
    }
    this.timer = window.setTimeout(() => this.showNow(), this.delay);
  }

  private showNow(): void {
    if (this.disabled || !this.text) {
      return;
    }
    clearTimeout(this.timer);
    void this.syncDescription();
    this.open = true;
  }

  private hideNow(): void {
    clearTimeout(this.timer);
    this.open = false;
  }

  /** Opens the bubble now, without the delay. */
  @Method()
  async show(): Promise<void> {
    this.showNow();
  }

  /** Closes the bubble. */
  @Method()
  async hide(): Promise<void> {
    this.hideNow();
  }

  private readonly handleEnter = (): void => this.schedule();
  private readonly handleLeave = (): void => this.hideNow();
  private readonly handleSlotChange = (): void => {
    void this.syncDescription();
  };

  // Keyboard focus shows the tooltip. Focus from a mouse click does not.
  private readonly handleFocusin = (event: FocusEvent): void => {
    const origin = event.composedPath()[0];
    if (origin instanceof globalThis.Element && origin.matches(':focus-visible')) {
      this.schedule();
    }
  };

  render() {
    const classes = {
      'cf-tooltip': true,
      'cf-tooltip--open': this.open,
      'cf-tooltip--above': this._above,
      'cf-tooltip--align-start': this._align === 'start',
      'cf-tooltip--align-end': this._align === 'end',
    };
    return (
      <div
        part="container"
        class={classes}
        onMouseEnter={this.handleEnter}
        onMouseLeave={this.handleLeave}
        onFocusin={this.handleFocusin}
        onFocusout={this.handleLeave}
        onPointerDown={this.handleLeave}
      >
        <slot onSlotchange={this.handleSlotChange}></slot>
        <div part="bubble" class="cf-tooltip__bubble" role="tooltip" aria-hidden="true" style={{ '--_tooltip-shift': `${this._shift}px` }}>
          {this.text}
        </div>
      </div>
    );
  }
}
