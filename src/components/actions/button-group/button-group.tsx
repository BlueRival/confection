// A set of related buttons shown as one unit. Renders the button group inside its shadow root and slots the buttons.
import { Component, Element, Prop, State, h } from '@stencil/core';
import { focusable, isEnabled, whenReady } from './button-group.helpers';
import { mutationObserver, resizeObserver } from '../../../shared/observers';

/**
 * A set of related buttons shown as one unit. Put `cf-button`, `cf-icon-button`, or native buttons inside it. With
 * `toolbar` the group is a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons.
 * Follows the Toolbar pattern of the WAI-ARIA Authoring Practices. Without `toolbar` it is a labeled group and every
 * button is a Tab stop.
 *
 * @slot - The buttons.
 * @part group - The element with the `group` or `toolbar` role that holds the buttons.
 */
@Component({
  tag: 'cf-button-group',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'button-group.css', 'button-group.host.css'],
  shadow: true,
})
export class CfButtonGroup {
  @Element() host!: HTMLElement;

  /** The accessible name of the group. */
  @Prop() label = '';
  /** Makes the group a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons. */
  @Prop({ reflect: true }) toolbar = false;
  /** The direction of the buttons: horizontal or vertical. */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** How the buttons sit: attached or spaced. */
  @Prop({ reflect: true }) variant: 'attached' | 'spaced' = 'attached';

  @State() private stacked = false;

  private naturalWidth = 0;
  private active: HTMLElement | null = null;
  private seen = '';
  private readonly rovingSet = new WeakSet<Element>();
  private readonly resize = resizeObserver(() => this.fit());
  private readonly mutations = mutationObserver(() => {
    void this.syncRoving();
  });

  connectedCallback(): void {
    this.resize.observe(this.host);
    this.mutations.observe(this.host, { attributes: true, attributeFilter: ['disabled', 'hidden'], subtree: true });
    if (this.host.parentElement) {
      this.resize.observe(this.host.parentElement);
    }
  }

  disconnectedCallback(): void {
    this.resize.disconnect();
    this.mutations.disconnect();
  }

  componentDidRender(): void {
    const now = `${this.toolbar}|${this.orientation}|${this.variant}`;
    if (now === this.seen) {
      return;
    }
    this.seen = now;
    void this.syncRoving();
    this.fit();
  }

  private items(): HTMLElement[] {
    const assigned = this.host.shadowRoot?.querySelector('slot')?.assignedElements({ flatten: true }) ?? [];
    return assigned.filter((el): el is HTMLElement => el instanceof HTMLElement);
  }

  // A disabled button is skipped by the arrow keys. A button that only has aria-disabled stays in the order.
  private enabledItems(): HTMLElement[] {
    return this.items().filter(isEnabled);
  }

  // An attached row with no room for its buttons stacks them. The width it needed is kept so the row returns when the
  // parent is wide enough again.
  private fit(): void {
    if (this.variant !== 'attached' || this.orientation === 'vertical') {
      this.stacked = false;
      return;
    }
    const group = this.host.shadowRoot?.querySelector('.cf-button-group');
    if (!group) {
      return;
    }
    if (!this.stacked) {
      if (group.scrollWidth > group.clientWidth + 1) {
        this.naturalWidth = group.scrollWidth;
        this.stacked = true;
      }
      return;
    }
    const parent = this.host.parentElement;
    const style = parent && getComputedStyle(parent);
    const available = parent && style ? parent.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight) : 0;
    if (available >= this.naturalWidth) {
      this.stacked = false;
    }
  }

  // Roving focus: the active button has tabindex 0 and the others -1, so the toolbar is 1 Tab stop.
  private async syncRoving(): Promise<void> {
    const items = this.items();
    await Promise.all(items.map(whenReady));
    if (!this.toolbar) {
      for (const el of items) {
        if (this.rovingSet.has(el)) {
          focusable(el).removeAttribute('tabindex');
          this.rovingSet.delete(el);
        }
      }
      return;
    }
    const enabled = this.enabledItems();
    if (!this.active || !enabled.includes(this.active)) {
      this.active = enabled[0] ?? null;
    }
    for (const el of items) {
      focusable(el).setAttribute('tabindex', el === this.active ? '0' : '-1');
      this.rovingSet.add(el);
    }
  }

  private itemFor(event: Event): HTMLElement | undefined {
    const path = event.composedPath();
    return this.items().find((item) => path.includes(item));
  }

  private readonly handleFocusin = (event: FocusEvent): void => {
    if (!this.toolbar) {
      return;
    }
    const item = this.itemFor(event);
    if (item && item !== this.active) {
      this.active = item;
      void this.syncRoving();
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!this.toolbar) {
      return;
    }
    const vertical = this.orientation === 'vertical' || this.stacked;
    const rtl = getComputedStyle(this.host).direction === 'rtl';
    const forward = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
    const enabled = this.enabledItems();
    const item = this.itemFor(event);
    const current = item ? enabled.indexOf(item) : -1;
    let next: HTMLElement | undefined;
    if (event.key === forward) {
      next = enabled[(current + 1) % enabled.length];
    } else if (event.key === back) {
      next = enabled[(current - 1 + enabled.length) % enabled.length];
    } else if (event.key === 'Home') {
      next = enabled[0];
    } else if (event.key === 'End') {
      next = enabled[enabled.length - 1];
    } else {
      return;
    }
    event.preventDefault();
    if (!next) {
      return;
    }
    this.active = next;
    void this.syncRoving();
    next.focus();
  };

  private readonly handleSlotChange = (): void => {
    void this.syncRoving();
    this.fit();
  };

  render() {
    const vertical = this.orientation === 'vertical';
    const classes = {
      'cf-button-group': true,
      'cf-button-group--attached': this.variant !== 'spaced',
      'cf-button-group--vertical': vertical,
      'cf-button-group--stacked': this.stacked && !vertical,
    };
    return (
      <div
        part="group"
        class={classes}
        role={this.toolbar ? 'toolbar' : 'group'}
        aria-label={this.label || undefined}
        aria-orientation={this.toolbar ? (vertical || this.stacked ? 'vertical' : 'horizontal') : undefined}
        onFocusin={this.handleFocusin}
        onKeyDown={this.handleKeydown}
      >
        <slot onSlotchange={this.handleSlotChange}></slot>
      </div>
    );
  }
}
