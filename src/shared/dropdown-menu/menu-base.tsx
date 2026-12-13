// What every button that opens a menu shares: opening, closing, the keys, the focus, and the side the menu opens at. It is in a file of its own because
// Stencil reads the settings of a base class only through an import. The look of the button belongs to the component, or to dropdown-menu-base.tsx.
import { Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../defaults';
import type { DropdownMenuItem, MenuChoice } from './dropdown-menu.types';
import { choiceOf, itemsAfter } from './menu-choice';
import { MENU_ITEMS, isLink, itemClasses, itemContent, itemRole, menuItems } from './menu-item';
import { menuTyping, movedIndex, typesLetter } from './menu-keys';
import type { MoveTarget } from './menu-keys';
import { placementWatch } from '../placement-watch';
import { placeMenu } from '../popup';
import type { MenuAlign } from '../setting-types';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as DropdownMenuItem[] };

export abstract class BxMenuBase {
  abstract host: HTMLElement;

  /** The text of the button that opens the menu. */
  @Prop() label = 'Actions';
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: DropdownMenuItem[] = [];

  @State() _above = false;
  @State() _end = false;
  /** When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: false }) bxSelect!: EventEmitter<MenuChoice>;

  protected readonly uid = `bx-dropdown-menu-${++nextId}`;
  private readonly typing = menuTyping();
  private focusOnOpen: 'first' | 'last' | null = null;
  private seen: { open: boolean; align: string } | null = null;

  private readonly placement = placementWatch(() => { this.place(); });

  private readonly outsidePointer = (event: PointerEvent): void => {
    if (this.open && !event.composedPath().includes(this.host)) this.open = false;
  };

  /** The edge of the button that the menu lines up with. */
  protected edge(): MenuAlign {
    return 'start';
  }

  /** Whether the menu cannot open now. */
  protected blocked(): boolean {
    return false;
  }

  connectedCallback(): void {
    document.addEventListener('pointerdown', this.outsidePointer, true);
    this.watchPlacement();
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.outsidePointer, true);
    this.placement.stop();
  }

  componentWillRender(): void {
    applyDefaults<BxMenuBase>(this, DEFAULTS);
    // Until its place is measured, the menu is at the edge it asks for, so it does not jump there from the other one.
    if (this.seen === null) this._end = this.edge() === 'end';
  }

  componentDidRender(): void {
    const before = this.seen;
    this.seen = { open: this.open, align: this.edge() };
    const changed = !before || before.open !== this.open || before.align !== this.edge();
    if (changed) this.watchPlacement();
    // A menu that has to move takes the focus once it is drawn on its side: before that, the page would scroll to the place the menu leaves.
    if (this.open && !(changed && this.place())) this.moveFocusIn();
  }

  private moveFocusIn(): void {
    if (this.focusOnOpen === null) return;
    const items = this.menuItems();
    items[this.focusOnOpen === 'last' ? items.length - 1 : 0]?.focus();
    this.focusOnOpen = null;
  }

  private trigger(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.bx-button') ?? null;
  }

  private menuItems(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>(MENU_ITEMS) ?? [])];
  }

  // Runs when the menu opens or closes, and when an element with an open menu joins the page again.
  private watchPlacement(): void {
    const parts = [this.trigger(), this.host.shadowRoot?.querySelector('.bx-dropdown-menu__menu')];
    if (this.open) this.placement.start(parts.filter((part) => part instanceof Element));
    else this.placement.stop();
  }

  // Opens below and at the start edge. Flips above when there is no room below and more room above, for a trigger that is in the window. Aligns to the end
  // edge when the menu would run past the right side of the window. Says whether the menu has to move, which takes another render.
  private place(): boolean {
    const menu = this.host.shadowRoot?.querySelector<HTMLElement>('.bx-dropdown-menu__menu');
    const anchor = this.trigger();
    const placed = menu && anchor ? placeMenu(menu, anchor, this.edge()) : null;
    if (placed === null || (placed.above === this._above && placed.end === this._end)) return false;
    this._above = placed.above;
    this._end = placed.end;
    return true;
  }

  private show(focus: 'first' | 'last'): void {
    if (this.blocked()) return;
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
    items[movedIndex(target, this.activeIndex(items), items.length)]?.focus();
  }

  // Typing a letter moves to the next item whose label starts with the letters typed in the last half second.
  private typeahead(key: string): void {
    const items = this.menuItems();
    this.typing(items, this.activeIndex(items), key)?.focus();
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
    else if (typesLetter(event)) this.typeahead(key);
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
    this.items = itemsAfter(this.items, item);
    this.bxSelect.emit(choiceOf(item));
    // A person may check several items, so a checkbox leaves the menu open.
    if (item.type !== 'checkbox') this.close(true);
  }

  private renderItem(item: DropdownMenuItem) {
    const common = { part: 'item', ...itemRole(item), class: itemClasses(item), tabindex: '-1', onClick: (event: MouseEvent) => this.choose(event, item) };
    return isLink(item) ? <a {...common} href={item.href}>{itemContent(item)}</a> : <button {...common} type="button">{itemContent(item)}</button>;
  }

  protected renderItems() {
    return menuItems(this.items, (item) => this.renderItem(item));
  }

  protected wrapperClasses(): Record<string, boolean> {
    return {
      'bx-dropdown-menu': true,
      'bx-dropdown-menu--open': this.open,
      'bx-dropdown-menu--above': this._above,
      'bx-dropdown-menu--end': this._end,
    };
  }

  /** The list of items. The button that opens it has the id `trigger`, and names it. */
  protected renderMenu() {
    return (
      <div part="menu" id={`${this.uid}-menu`} class="bx-dropdown-menu__menu" role="menu" aria-labelledby="trigger"
        onKeyDown={this.handleMenuKeydown}>
        {this.renderItems()}
      </div>
    );
  }
}
