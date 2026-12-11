// Implements components/context-menu/spec.md, spec version 0.1.0. Renders the css-elements dropdown menu classes
// inside its shadow root and opens the menu at the pointer or the focused item.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { TYPEAHEAD_MS, typeahead } from '../../../shared/typeahead';
import type { DropdownMenuItem } from '../../../shared/dropdown-menu/dropdown-menu.types';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as DropdownMenuItem[] };

// The DOM Element type, because the name Element is the Stencil decorator in this file.
type DomElement = NonNullable<ReturnType<Document['elementFromPoint']>>;
type MoveTarget = 'first' | 'last' | 'next' | 'previous';

/**
 * A menu of actions that opens on a row or item by right click, Shift+F10, or the Menu key. It is a shortcut: every
 * action must also be available from a visible control.
 *
 * Each entry of `items` is `{ label, value, icon, warning, disabled, divider }`. Mark the rows or items that open the
 * menu with a `data-context` attribute: its value comes back in `detail.context`.
 *
 * @slot - The content whose rows or items open the menu.
 * @fires bx-context-open - Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target.
 * @fires bx-select - The user chose an item. `detail.value` is the item's value and `detail.context` is the context.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-context-menu',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../dropdown-menu/dropdown-menu.css', 'context-menu.css', 'context-menu.host.css'],
  shadow: true,
})
export class BxContextMenu {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: DropdownMenuItem[] = [];
  /** The accessible name of the menu. */
  @Prop() label = 'Actions';
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target. */
  @Event({ eventName: 'bx-context-open', bubbles: true, composed: true, cancelable: true }) bxContextOpen!: EventEmitter<{ context: string }>;
  /** The user chose an item. `detail.value` is the item's value and `detail.context` is the context. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: false }) bxSelect!: EventEmitter<{ value: string; context: string }>;

  private readonly uid = `bx-context-menu-${++nextId}`;
  private origin: DomElement | null = null;
  private context = '';
  private typed = '';
  private typedTimer: number | undefined;
  private pending: { clientX: number; clientY: number } | null = null;

  private readonly outside = (event: Event): void => {
    const menu = this.menuElement();
    if (this.open && !(menu && event.composedPath().includes(menu))) this.close();
  };

  private readonly dismiss = (): void => {
    if (this.open) this.close();
  };

  connectedCallback(): void {
    document.addEventListener('pointerdown', this.outside, true);
    window.addEventListener('resize', this.dismiss);
    window.addEventListener('scroll', this.dismiss, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.outside, true);
    window.removeEventListener('resize', this.dismiss);
    window.removeEventListener('scroll', this.dismiss, true);
  }

  componentWillRender(): void {
    applyDefaults<BxContextMenu>(this, DEFAULTS);
  }

  // The menu is placed after the render that opened it.
  componentDidRender(): void {
    if (!this.open || !this.pending) return;
    const { clientX, clientY } = this.pending;
    this.pending = null;
    const menu = this.menuElement();
    if (!menu) return;
    const host = this.host.getBoundingClientRect();
    // The menu is positioned against the host. It moves left or up when it would run past the window.
    let x = clientX - host.left;
    let y = clientY - host.top;
    if (clientX + menu.offsetWidth > window.innerWidth) x = Math.max(0, clientX - menu.offsetWidth - host.left);
    if (clientY + menu.offsetHeight > window.innerHeight) y = Math.max(0, clientY - menu.offsetHeight - host.top);
    menu.style.setProperty('--_x', `${x}px`);
    menu.style.setProperty('--_y', `${y}px`);
    this.menuItems()[0]?.focus();
  }

  private menuElement(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.bx-context-menu__menu') ?? null;
  }

  private menuItems(): HTMLElement[] {
    return [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
  }

  private contextOf(target: DomElement | null): string {
    return target?.closest<HTMLElement>('[data-context]')?.dataset['context'] ?? '';
  }

  private readonly handleContextMenu = (event: MouseEvent): void => {
    const target = event.target as DomElement;
    const selection = window.getSelection?.()?.toString();
    if (selection || target.closest?.('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    this.show(target, event.clientX, event.clientY);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!(event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey))) return;
    const target = event.composedPath()[0];
    if (!(target instanceof globalThis.Element)) return;
    event.preventDefault();
    const box = target.getBoundingClientRect();
    this.show(target, box.left + Math.min(box.width / 4, 48), box.bottom);
  };

  private show(target: DomElement, clientX: number, clientY: number): void {
    this.origin = target;
    this.context = this.contextOf(target);
    if (this.bxContextOpen.emit({ context: this.context }).defaultPrevented) return;
    this.pending = { clientX, clientY };
    this.open = true;
  }

  private close(restoreFocus = false): void {
    this.open = false;
    if (restoreFocus && this.origin instanceof HTMLElement) this.origin.focus();
  }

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

  private typeahead(key: string): void {
    clearTimeout(this.typedTimer);
    const items = this.menuItems();
    const { typed, index } = typeahead({ labels: items.map((item) => item.textContent ?? ''), current: this.activeIndex(items), key, typed: this.typed });
    this.typed = typed;
    this.typedTimer = window.setTimeout(() => { this.typed = ''; }, TYPEAHEAD_MS);
    items[index]?.focus();
  }

  private readonly handleMenuKeydown = (event: KeyboardEvent): void => {
    const { key } = event;
    if (key === 'ArrowDown') this.move('next');
    else if (key === 'ArrowUp') this.move('previous');
    else if (key === 'Home') this.move('first');
    else if (key === 'End') this.move('last');
    else if (key === 'Escape') this.close(true);
    else if (key === 'Tab') {
      this.close();
      return;
    } else if (key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) this.typeahead(key);
    else return;
    event.preventDefault();
  };

  private choose(item: DropdownMenuItem): void {
    if (item.disabled) return;
    this.bxSelect.emit({ value: item.value ?? item.label, context: this.context });
    this.close(true);
  }

  private renderItem(item: DropdownMenuItem) {
    const classes = { 'bx-dropdown-menu__item': true, 'bx-dropdown-menu__item--warning': Boolean(item.warning) };
    return [
      item.divider ? <div part="divider" class="bx-dropdown-menu__divider" role="separator"></div> : null,
      <button part="item" role="menuitem" type="button" class={classes} tabindex="-1" aria-disabled={item.disabled ? 'true' : undefined}
        onClick={() => this.choose(item)}>
        {item.icon ? <Icon name={item.icon} class="bx-dropdown-menu__icon" /> : null}<span>{item.label}</span>
      </button>,
    ];
  }

  render() {
    return (
      <div class={{ 'bx-context-menu': true, 'bx-dropdown-menu--open': this.open }}
        onContextMenu={this.handleContextMenu} onKeyDown={this.handleKeydown}>
        <slot></slot>
        <div part="menu" id={`${this.uid}-menu`} class="bx-dropdown-menu__menu bx-context-menu__menu" role="menu"
          aria-label={this.label} onKeyDown={this.handleMenuKeydown}>
          {this.items.map((item) => this.renderItem(item))}
        </div>
      </div>
    );
  }
}
