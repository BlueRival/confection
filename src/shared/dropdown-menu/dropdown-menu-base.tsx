// What the dropdown menu and the menu button share. It is in a file of its own because Stencil reads the settings of a
// base class only through an import. The two components extend it; the menu button changes only the trigger.
import { Event, Fragment, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { applyDefaults } from '../defaults';
import { Icon } from '../icon/icon';
import { TYPEAHEAD_MS, typeahead } from '../typeahead';
import type { DropdownMenuItem } from './dropdown-menu.types';
import { placementWatch } from '../placement-watch';
import { opensAbove } from '../popup';
import type { MenuAlign, MenuButtonVariant, Size } from '../setting-types';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as DropdownMenuItem[] };

type MoveTarget = 'first' | 'last' | 'next' | 'previous';

export abstract class BxDropdownMenuBase {
  abstract host: HTMLElement;

  /** The text of the button that opens the menu. */
  @Prop() label = 'Actions';
  /** The look of the button that opens the menu: primary, secondary, or tertiary. */
  @Prop({ reflect: true }) variant: MenuButtonVariant = 'secondary';
  /** The size of the button that opens the menu: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the trigger that the menu lines up with: start or end. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Shows an icon in place of the label. The label stays as the accessible name. */
  @Prop({ reflect: true }) iconOnly = false;
  /** Turns the menu off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: DropdownMenuItem[] = [];

  @State() _above = false;
  @State() _end = false;
  /** When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: false }) bxSelect!: EventEmitter<{ value: string }>;

  protected readonly uid = `bx-dropdown-menu-${++nextId}`;
  private typed = '';
  private typedTimer: number | undefined;
  private focusOnOpen: 'first' | 'last' | null = null;
  private seen: { open: boolean; align: string } | null = null;

  private readonly placement = placementWatch(() => this.place());

  private readonly outsidePointer = (event: PointerEvent): void => {
    if (this.open && !event.composedPath().includes(this.host)) this.open = false;
  };

  connectedCallback(): void {
    document.addEventListener('pointerdown', this.outsidePointer, true);
    this.watchPlacement();
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.outsidePointer, true);
    this.placement.stop();
  }

  componentWillRender(): void {
    applyDefaults<BxDropdownMenuBase>(this, DEFAULTS);
  }

  componentDidRender(): void {
    const before = this.seen;
    this.seen = { open: this.open, align: this.align };
    if (before && before.open === this.open && before.align === this.align) return;
    this.watchPlacement();
    if (!this.open) return;
    this.place();
    if (this.focusOnOpen === null) return;
    const items = this.menuItems();
    items[this.focusOnOpen === 'last' ? items.length - 1 : 0]?.focus();
    this.focusOnOpen = null;
  }

  private trigger(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.bx-button') ?? null;
  }

  private menuItems(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
  }

  // Runs when the menu opens or closes, and when an element with an open menu joins the page again.
  private watchPlacement(): void {
    const parts = [this.trigger(), this.host.shadowRoot?.querySelector('.bx-dropdown-menu__menu')];
    if (this.open) this.placement.start(parts.filter((part) => part instanceof Element));
    else this.placement.stop();
  }

  // Opens below and at the start edge. Flips above when there is no room below and more room above, for a trigger that is in the window. Aligns to the
  // end edge when the menu would run past the right side of the window.
  private place(): void {
    const menu = this.host.shadowRoot?.querySelector<HTMLElement>('.bx-dropdown-menu__menu');
    const parent = menu?.offsetParent;
    const trigger = this.trigger();
    // A menu that is not laid out, such as on a page that is still hidden, has no position to measure yet.
    if (!menu || !trigger || !(parent instanceof HTMLElement)) return;
    const box = trigger.getBoundingClientRect();
    const height = menu.offsetHeight;
    const width = menu.offsetWidth;
    // The gap between the trigger and the menu comes from the CSS, whichever side the menu is on now.
    const gap = this._above ? -(menu.offsetTop + height) : menu.offsetTop - parent.offsetHeight;
    this._above = opensAbove(box, height + gap);
    const overflowsEnd = box.left + width > window.innerWidth;
    const fitsEnd = box.right - width >= 0;
    this._end = this.align === 'end' ? fitsEnd : overflowsEnd && fitsEnd;
  }

  private show(focus: 'first' | 'last'): void {
    if (this.disabled) return;
    this.focusOnOpen = focus;
    this.open = true;
  }

  private close(restoreFocus = false): void {
    this.open = false;
    if (restoreFocus) this.trigger()?.focus();
  }

  protected readonly handleTriggerClick = (): void => {
    if (this.open) this.close();
    else this.show('first');
  };

  protected readonly handleTriggerKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.show('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.show('last');
    } else if (event.key === 'Escape' && this.open) {
      this.close();
    }
  };

  private activeIndex(items: HTMLElement[]): number {
    const active = this.host.shadowRoot?.activeElement;
    return active instanceof HTMLElement ? items.indexOf(active) : -1;
  }

  private move(target: MoveTarget): void {
    const items = this.menuItems();
    const current = this.activeIndex(items);
    const next = { first: 0, last: items.length - 1, next: (current + 1) % items.length, previous: (current - 1 + items.length) % items.length }[target];
    items[next]?.focus();
  }

  // Typing a letter moves to the next item whose label starts with the letters typed in the last half second.
  private typeahead(key: string): void {
    clearTimeout(this.typedTimer);
    const items = this.menuItems();
    const { typed, index } = typeahead({ labels: items.map((item) => item.textContent ?? ''), current: this.activeIndex(items), key, typed: this.typed });
    this.typed = typed;
    this.typedTimer = window.setTimeout(() => { this.typed = ''; }, TYPEAHEAD_MS);
    items[index]?.focus();
  }

  protected readonly handleMenuKeydown = (event: KeyboardEvent): void => {
    const { key } = event;
    if (key === 'ArrowDown') this.move('next');
    else if (key === 'ArrowUp') this.move('previous');
    else if (key === 'Home') this.move('first');
    else if (key === 'End') this.move('last');
    else if (key === 'Escape') this.close(true);
    else if (key === 'Tab') {
      // Tab closes the menu and lets focus move on.
      this.close();
      return;
    } else if (key === ' ' && event.target instanceof HTMLAnchorElement) event.target.click();
    else if (key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) this.typeahead(key);
    else return;
    event.preventDefault();
  };

  protected readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    const root = this.host.shadowRoot;
    if (this.open && next instanceof Node && root && !root.contains(next)) this.open = false;
  };

  private choose(event: Event, item: DropdownMenuItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.bxSelect.emit({ value: item.value ?? item.label });
    this.close(true);
  }

  protected renderItem(item: DropdownMenuItem) {
    const classes = { 'bx-dropdown-menu__item': true, 'bx-dropdown-menu__item--warning': Boolean(item.warning) };
    const content = <Fragment>{item.icon ? <Icon name={item.icon} class="bx-dropdown-menu__icon" /> : null}<span>{item.label}</span></Fragment>;
    const divider = item.divider ? <div part="divider" class="bx-dropdown-menu__divider" role="separator"></div> : null;
    const entry = item.href && !item.disabled
      ? <a part="item" role="menuitem" class={classes} href={item.href} tabindex="-1" onClick={(e: MouseEvent) => this.choose(e, item)}>{content}</a>
      : <button part="item" role="menuitem" type="button" class={classes} tabindex="-1" aria-disabled={item.disabled ? 'true' : undefined}
        onClick={(e: MouseEvent) => this.choose(e, item)}>{content}</button>;
    return <Fragment>{divider}{entry}</Fragment>;
  }

  // What the trigger button holds. The menu button replaces it.
  protected renderTriggerContent(): VNode | VNode[] {
    if (this.iconOnly) return <Icon name="more-horizontal" class="bx-button__icon bx-dropdown-menu__dots" />;
    return [<span>{this.label}</span>, <Icon name="chevron-down" class="bx-button__icon bx-dropdown-menu__chevron" />];
  }

  render() {
    const buttonClasses = {
      'bx-button': true,
      [`bx-button--${this.variant}`]: true,
      'bx-button--sm': this.size === 'sm',
      'bx-button--lg': this.size === 'lg',
      'bx-button--icon-only': this.iconOnly,
    };
    const wrapperClasses = {
      'bx-dropdown-menu': true,
      'bx-dropdown-menu--open': this.open,
      'bx-dropdown-menu--above': this._above,
      'bx-dropdown-menu--end': this._end,
    };
    return (
      <div class={wrapperClasses} onFocusout={this.handleFocusout}>
        <button part="trigger" id="trigger" type="button" class={buttonClasses} disabled={this.disabled}
          aria-haspopup="menu" aria-expanded={this.open ? 'true' : 'false'} aria-controls={`${this.uid}-menu`}
          aria-label={this.iconOnly ? this.label : undefined}
          onClick={this.handleTriggerClick} onKeyDown={this.handleTriggerKeydown}>
          {this.renderTriggerContent()}
        </button>
        <div part="menu" id={`${this.uid}-menu`} class="bx-dropdown-menu__menu" role="menu" aria-labelledby="trigger"
          onKeyDown={this.handleMenuKeydown}>
          {this.items.map((item) => this.renderItem(item))}
        </div>
      </div>
    );
  }
}
