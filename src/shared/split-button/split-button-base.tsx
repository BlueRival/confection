// The menu behavior of a button with a menu, shared by the split button and the export button. It is in a file of its own
// because Stencil reads the settings of a base class only through an import. A subclass renders the trigger.
import { Fragment, Prop, State, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../defaults';
import { Icon } from '../icon/icon';
import { TYPEAHEAD_MS, typeahead } from '../typeahead';
import type { MenuItem } from './split-button.types';
import { placementWatch } from '../placement-watch';
import { placeMenu } from '../popup';
import type { MenuAlign, MenuButtonVariant, Size } from '../setting-types';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as MenuItem[] };

// The menu pattern of dropdown-menu (Menu Button, WAI-ARIA Authoring Practices), copied here so that dropdown-menu stays
// unchanged. Subclasses render the trigger.
export abstract class CfMenuButtonBase {
  abstract host: HTMLElement;

  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: MenuButtonVariant = 'primary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The edge of the trigger that the menu lines up with. */
  @Prop({ reflect: true }) align: MenuAlign = 'start';
  /** Blocks the button and the menu. */
  @Prop({ reflect: true }) disabled = false;
  /** Shows a spinner and blocks the button while an action runs. */
  @Prop({ reflect: true }) loading = false;
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The entries to show, as a list. */
  @Prop() items: MenuItem[] = [];

  /** When the user chooses a menu item. `detail.value` is the item's `value`, or its `label`. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<{ value: string }>;

  @State() _above = false;
  @State() _end = false;

  private readonly uid = `cf-menu-button-${++nextId}`;
  private typed = '';
  private typedTimer: number | undefined;
  private focusOnOpen: 'first' | 'last' | null = null;
  private seen: { loading: boolean; open: boolean; align: string } | null = null;

  private readonly placement = placementWatch(() => {
    this.place();
  });

  private readonly outsidePointer = (event: PointerEvent): void => {
    if (this.open && !event.composedPath().includes(this.host)) {
      this.open = false;
    }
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
    applyDefaults<CfMenuButtonBase>(this, DEFAULTS);
  }

  componentDidRender(): void {
    const before = this.seen;
    this.seen = { loading: this.loading, open: this.open, align: this.align };
    if (this.loading && (!before || !before.loading)) {
      this.open = false;
    }
    const changed = !before || before.open !== this.open || before.align !== this.align;
    if (changed) {
      this.watchPlacement();
    }
    // A menu that has to move takes the focus once it is drawn on its side: before that, the page would scroll to the place the menu leaves.
    if (this.open && !(changed && this.place())) {
      this.moveFocusIn();
    }
  }

  private moveFocusIn(): void {
    if (this.focusOnOpen === null) {
      return;
    }
    const items = this.menuItems();
    items[this.focusOnOpen === 'last' ? items.length - 1 : 0]?.focus();
    this.focusOnOpen = null;
  }

  protected trigger(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('[aria-haspopup="menu"]') ?? null;
  }

  private menuItems(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
  }

  protected entries(): MenuItem[] {
    return this.items;
  }

  protected menuId(): string {
    return `${this.uid}-menu`;
  }

  // Runs when the menu opens or closes, and when an element with an open menu joins the page again.
  private watchPlacement(): void {
    const parts = [this.host.shadowRoot?.querySelector('.cf-split-button'), this.host.shadowRoot?.querySelector('.cf-split-button__menu')];
    if (this.open) {
      this.placement.start(parts.filter((part) => part instanceof Element));
    } else {
      this.placement.stop();
    }
  }

  // Opens below and at the start edge. Flips above when there is no room below and more room above, for a trigger that is in the window. Aligns to the end
  // edge when the menu would run past the right side of the window. Says whether the menu has to move, which takes another render.
  private place(): boolean {
    const menu = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-split-button__menu');
    const anchor = this.host.shadowRoot?.querySelector('.cf-split-button');
    const placed = menu && anchor ? placeMenu(menu, anchor, this.align) : null;
    if (placed === null || (placed.above === this._above && placed.end === this._end)) {
      return false;
    }
    this._above = placed.above;
    this._end = placed.end;
    return true;
  }

  protected show(focus: 'first' | 'last'): void {
    if (this.disabled || this.loading) {
      return;
    }
    this.focusOnOpen = focus;
    this.open = true;
  }

  protected close(restoreFocus = false): void {
    this.open = false;
    if (restoreFocus) {
      this.trigger()?.focus();
    }
  }

  protected handleTriggerClick(event: Event): void {
    event.stopPropagation();
    if (this.open) {
      this.close();
    } else {
      this.show('first');
    }
  }

  protected handleTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.show('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.show('last');
    } else if (event.key === 'Escape' && this.open) {
      this.close();
    }
  }

  // The handlers the trigger uses. They call the methods above, which a subclass may override.
  protected readonly onTriggerClick = (event: MouseEvent): void => this.handleTriggerClick(event);
  protected readonly onTriggerKeydown = (event: KeyboardEvent): void => this.handleTriggerKeydown(event);

  private activeIndex(items: HTMLElement[]): number {
    const active = this.host.shadowRoot?.activeElement;
    return active instanceof HTMLElement ? items.indexOf(active) : -1;
  }

  private move(target: 'first' | 'last' | 'next' | 'previous'): void {
    const items = this.menuItems();
    const current = this.activeIndex(items);
    const next = { first: 0, last: items.length - 1, next: (current + 1) % items.length, previous: (current - 1 + items.length) % items.length }[
      target
    ];
    items[next]?.focus();
  }

  private typeahead(key: string): void {
    clearTimeout(this.typedTimer);
    const items = this.menuItems();
    const { typed, index } = typeahead({
      labels: items.map((item) => item.textContent ?? ''),
      current: this.activeIndex(items),
      key,
      typed: this.typed,
    });
    this.typed = typed;
    this.typedTimer = window.setTimeout(() => {
      this.typed = '';
    }, TYPEAHEAD_MS);
    items[index]?.focus();
  }

  private readonly handleMenuKeydown = (event: KeyboardEvent): void => {
    const { key } = event;
    if (key === 'ArrowDown') {
      this.move('next');
    } else if (key === 'ArrowUp') {
      this.move('previous');
    } else if (key === 'Home') {
      this.move('first');
    } else if (key === 'End') {
      this.move('last');
    } else if (key === 'Escape') {
      this.close(true);
    } else if (key === 'Tab') {
      this.close();
      return;
    } else if (key === ' ' && event.target instanceof HTMLAnchorElement) {
      event.target.click();
    } else if (key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      this.typeahead(key);
    } else {
      return;
    }
    event.preventDefault();
  };

  protected readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    const root = this.host.shadowRoot;
    if (this.open && next instanceof Node && root && !root.contains(next)) {
      this.open = false;
    }
  };

  // Subclasses fire their own event from here.
  protected select(item: MenuItem): void {
    this.cfSelect.emit({ value: item.value ?? item.label });
  }

  private choose(event: Event, item: MenuItem): void {
    // The host's own click event means the main action, so a menu click must not reach it.
    event.stopPropagation();
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.select(item);
    this.close(true);
  }

  private renderItem(item: MenuItem) {
    const classes = { 'cf-split-button__item': true, 'cf-split-button__item--warning': Boolean(item.warning) };
    const content = (
      <Fragment>
        {item.icon ? <Icon name={item.icon} class="cf-split-button__icon" /> : null}
        <span>{item.label}</span>
      </Fragment>
    );
    const divider = item.divider ? <div part="divider" class="cf-split-button__divider" role="separator"></div> : null;
    const entry =
      item.href && !item.disabled ? (
        <a part="item" role="menuitem" class={classes} href={item.href} tabindex="-1" onClick={(e: MouseEvent) => this.choose(e, item)}>
          {content}
        </a>
      ) : (
        <button
          part="item"
          role="menuitem"
          type="button"
          class={classes}
          tabindex="-1"
          aria-disabled={item.disabled ? 'true' : undefined}
          onClick={(e: MouseEvent) => this.choose(e, item)}
        >
          {content}
        </button>
      );
    return (
      <Fragment>
        {divider}
        {entry}
      </Fragment>
    );
  }

  protected renderMenu() {
    return (
      <div part="menu" id={this.menuId()} class="cf-split-button__menu" role="menu" aria-labelledby="toggle" onKeyDown={this.handleMenuKeydown}>
        {this.entries().map((item) => this.renderItem(item))}
      </div>
    );
  }
}
