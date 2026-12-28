// A set of related buttons shown as one unit. Renders the button group inside its shadow root and slots the buttons.
import { AttachInternals, Component, Element, Prop, State, Watch, h } from '@stencil/core';
import { flipped, focusable, formValueOf, isEnabled, keysOf, tellChoice, valueOf } from './button-group.helpers';
import { whenDrawn } from '../../../shared/drawn';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';

/**
 * A set of related buttons shown as one unit. Put `cf-button` or native buttons inside it. With
 * `toolbar` the group is a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons.
 * Follows the Toolbar pattern of the WAI-ARIA Authoring Practices. Without `toolbar` it is a labeled group and every
 * button is a Tab stop.
 *
 * With `selection="single"` the group keeps one button chosen, such as List, Board or Calendar for a view. The choice is in `value`. It
 * follows the Radio Group pattern: the arrow keys move the focus and choose. With `selection="multiple"` the user turns any number of
 * buttons on and off, and the choice is in `values`. Put `cf-button` elements inside it, each with a `value`. Without one, the label is
 * the value.
 *
 * @slot - The buttons.
 * @fires change - With `selection`, when the user changes the choice. `detail.value` is the value of the button, and with several choices
 *   `detail.values` holds all chosen values. The `value` or `values` property already holds them.
 * @fires input - With `selection`, when the user changes the choice, before `change`. `detail` is the same.
 * @part group - The element with the `group`, `toolbar` or `radiogroup` role that holds the buttons.
 */
@Component({
  tag: 'cf-button-group',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'button-group.css', 'button-group.host.css'],
  shadow: true,
  formAssociated: true,
})
export class CfButtonGroup {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The accessible name of the group. */
  @Prop() label = '';
  /** Makes the group a toolbar: 1 Tab stop for the whole group, and the arrow keys move between the buttons. */
  @Prop({ reflect: true }) toolbar = false;
  /** The direction of the buttons: horizontal or vertical. */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  /** How the buttons sit: attached or spaced. A group with a `selection` has a look of its own. */
  @Prop({ reflect: true }) variant: 'attached' | 'spaced' = 'attached';

  /** Keeps a choice: single for one chosen button, multiple for any number of them. */
  @Prop({ reflect: true }) selection?: 'single' | 'multiple';
  /** The value of the chosen button, with `selection="single"`. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** The values of the chosen buttons, with `selection="multiple"`. */
  @Prop({ mutable: true }) values: string[] = [];
  /** The name the choice is sent under with a form. */
  @Prop() name?: string;
  /** Blocks the whole choice. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Fills the width of its container. The buttons share it. */
  @Prop({ reflect: true }) fullWidth = false;

  @State() private stacked = false;

  private initialValue = '';
  private initialValues: string[] = [];

  private naturalWidth = 0;
  private active: HTMLElement | null = null;
  private seen = '';
  private readonly rovingSet = new WeakSet<Element>();
  private readonly resize = resizeObserver(() => this.fit());
  private readonly mutations = mutationObserver(() => this.syncButtons());

  connectedCallback(): void {
    this.resize.observe(this.host);
    this.mutations.observe(this.host, { attributes: true, attributeFilter: ['disabled', 'hidden', 'value'], subtree: true });
    if (this.host.parentElement) {
      this.resize.observe(this.host.parentElement);
    }
  }

  disconnectedCallback(): void {
    this.resize.disconnect();
    this.mutations.disconnect();
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  formResetCallback(): void {
    this.value = this.initialValue;
    this.values = this.initialValues;
  }

  formStateRestoreCallback(state: FormValue): void {
    const values = savedEntries(state);
    if (values) {
      this.values = values;
    } else if (typeof state === 'string') {
      this.value = state;
    }
  }

  componentWillLoad(): void {
    this.initialValue = this.value;
    this.initialValues = this.values;
  }

  componentDidLoad(): void {
    this.syncFormValue();
  }

  @Watch('value')
  @Watch('values')
  @Watch('selection')
  syncFormValue(): void {
    const single = this.selection === 'single' ? this.value || null : null;
    this.internals.setFormValue(this.selection === 'multiple' ? formValueOf(this.name, this.values) : single);
  }

  componentDidRender(): void {
    const now = [this.toolbar, this.orientation, this.variant, this.selection, this.value, this.values, this.disabled].join('|');
    if (now === this.seen) {
      return;
    }
    this.seen = now;
    this.syncButtons();
    this.fit();
  }

  private syncButtons(): void {
    this.showChoice();
    void this.syncRoving();
  }

  private isChosen(button: HTMLElement): boolean {
    const value = valueOf(button);
    return this.selection === 'multiple' ? this.values.includes(value) : this.selection === 'single' && value === this.value;
  }

  // Tells each button whether it is chosen. A button outside a choice has no such state.
  private showChoice(): void {
    const { selection, disabled: blocked } = this;
    const items = this.items();
    for (const [index, button] of items.entries()) {
      const chosen = this.isChosen(button);
      tellChoice(button, selection && { selection, chosen, blocked, position: index + 1, count: items.length });
    }
  }

  // Chooses a button, or turns it on or off when several can be chosen. Choosing the chosen one again changes nothing.
  private choose(button: HTMLElement): void {
    if (this.disabled || !isEnabled(button)) {
      return;
    }
    const value = valueOf(button);
    if (this.selection === 'multiple') {
      this.values = flipped(this.values, value, this.items().map(valueOf));
      this.tell({ value, values: this.values });
    } else if (value !== this.value) {
      this.value = value;
      this.tell({ value });
    }
  }

  private tell(detail: { readonly value: string; readonly values?: readonly string[] }): void {
    this.host.dispatchEvent(new CustomEvent('input', { detail, bubbles: true, composed: true }));
    this.host.dispatchEvent(new CustomEvent('change', { detail, bubbles: true }));
  }

  // Whether the group is 1 Tab stop, with the arrow keys between its buttons.
  private get roving(): boolean {
    return this.selection ? this.selection === 'single' : this.toolbar;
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
    if ((this.variant !== 'attached' && !this.selection) || this.orientation === 'vertical') {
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

  // Roving focus: the active button has tabindex 0 and the others -1, so the group is 1 Tab stop. In a choice the chosen button is the active one.
  private async syncRoving(): Promise<void> {
    const items = this.items();
    await Promise.all(items.map(whenDrawn));
    if (!this.roving) {
      for (const el of items) {
        if (this.rovingSet.has(el)) {
          focusable(el).removeAttribute('tabindex');
          this.rovingSet.delete(el);
        }
      }
      return;
    }
    const enabled = this.enabledItems();
    const chosen = this.selection ? enabled.find((button) => this.isChosen(button)) : undefined;
    if (chosen) {
      this.active = chosen;
    } else if (!this.active || !enabled.includes(this.active)) {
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
    if (!this.roving) {
      return;
    }
    const item = this.itemFor(event);
    if (item && item !== this.active) {
      this.active = item;
      void this.syncRoving();
    }
  };

  // The button that a key goes to. Undefined for a key that does not move.
  private target(event: KeyboardEvent): { readonly button?: HTMLElement } | undefined {
    const vertical = this.orientation === 'vertical' || this.stacked;
    const { forward, back } = keysOf(vertical, getComputedStyle(this.host).direction === 'rtl', Boolean(this.selection));
    const enabled = this.enabledItems();
    const item = this.itemFor(event);
    const current = item ? enabled.indexOf(item) : -1;
    if (forward.includes(event.key)) {
      return { button: enabled[(current + 1) % enabled.length] };
    }
    if (back.includes(event.key)) {
      return { button: enabled.at((current - 1) % enabled.length) };
    }
    return event.key === 'Home' ? { button: enabled[0] } : event.key === 'End' ? { button: enabled.at(-1) } : undefined;
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const target = this.roving ? this.target(event) : undefined;
    if (!target) {
      return;
    }
    event.preventDefault();
    const { button } = target;
    if (!button || this.disabled) {
      return;
    }
    if (this.selection) {
      this.choose(button);
    }
    this.active = button;
    void this.syncRoving();
    button.focus();
  };

  private readonly handleClick = (event: MouseEvent): void => {
    const button = this.selection ? this.itemFor(event) : undefined;
    if (button) {
      this.choose(button);
    }
  };

  private readonly handleSlotChange = (): void => {
    this.syncButtons();
    this.fit();
  };

  private role(): string {
    if (this.selection === 'single') {
      return 'radiogroup';
    }
    return this.toolbar && !this.selection ? 'toolbar' : 'group';
  }

  private classes(vertical: boolean): Record<string, boolean> {
    return {
      'cf-button-group': true,
      'cf-button-group--choice': Boolean(this.selection),
      'cf-button-group--attached': this.variant !== 'spaced' && !this.selection,
      'cf-button-group--vertical': vertical,
      'cf-button-group--stacked': this.stacked && !vertical,
      'cf-button-group--full-width': this.fullWidth,
    };
  }

  render() {
    const vertical = this.orientation === 'vertical';
    const role = this.role();
    return (
      <div
        part="group"
        class={this.classes(vertical)}
        role={role}
        aria-label={this.label || undefined}
        aria-disabled={this.selection && this.disabled ? 'true' : undefined}
        aria-orientation={role === 'toolbar' ? (vertical || this.stacked ? 'vertical' : 'horizontal') : undefined}
        onFocusin={this.handleFocusin}
        onKeyDown={this.handleKeydown}
        onClick={this.handleClick}
      >
        <slot onSlotchange={this.handleSlotChange}></slot>
      </div>
    );
  }
}
