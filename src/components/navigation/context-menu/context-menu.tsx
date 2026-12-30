// Implements components/context-menu/spec.md, spec version 0.1.0. Renders the css-elements dropdown menu classes
// inside its shadow root and opens the menu at the pointer or the focused item.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { MenuList, NO_SUBMENU } from '../../../shared/dropdown-menu/menu-list';
import type { OpenSubmenu } from '../../../shared/dropdown-menu/menu-list';
import type { DropdownMenuItem, MenuChoice } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';
import { pageRoomOf, showOnPage } from '../../../shared/page-popup';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as DropdownMenuItem[] };

// The DOM Element type, because the name Element is the Stencil decorator in this file.
type DomElement = NonNullable<ReturnType<Document['elementFromPoint']>>;

/**
 * A menu of actions that opens on a row or item by right click, Shift+F10, or the Menu key. It is a shortcut: every action must also be available from a
 * visible control.
 *
 * Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a
 * submenu. Mark the rows or items that open the menu with a `data-context` attribute: its value comes back in `detail.context`.
 *
 * `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end
 * of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.
 *
 * @slot - The content whose rows or items open the menu.
 * @fires cf-context-open - Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target.
 * @fires cf-select - The user chose an item. `detail.value` is the item's value and `detail.context` is the context.
 * @part menu - The raised list of items.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-context-menu',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../dropdown-menu/dropdown-menu.css',
    'context-menu.css',
    'context-menu.host.css',
  ],
  shadow: true,
})
export class CfContextMenu {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: DropdownMenuItem[] = [];
  /** The accessible name of the menu. Without it, the text `actions` of the language of the page: "Actions" in English. */
  @Prop() label?: string;
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  @State() _submenu: OpenSubmenu = NO_SUBMENU;
  /** Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target. */
  @Event({ eventName: 'cf-context-open', bubbles: true, composed: true, cancelable: true }) cfContextOpen!: EventEmitter<{ context: string }>;
  /** The user chose an item. `detail.value` is the item's value and `detail.context` is the context. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<MenuChoice & { context: string }>;

  private readonly uid = `cf-context-menu-${++nextId}`;
  private origin: DomElement | null = null;
  private context = '';
  private readonly list = new MenuList(this, {
    close: (restoreFocus) => this.close(restoreFocus),
    chosen: (choice) => this.cfSelect.emit({ ...choice, context: this.context }),
  });
  private pending: { clientX: number; clientY: number } | null = null;

  /** The point the menu opens at, from the corner of the element, or null when the page opened it. */
  private at: { x: number; y: number } | null = null;

  private stopPresses?: () => void;
  private hideMenu?: () => void;

  private readonly outside = (path: PressPath): void => {
    const menu = this.menuElement();
    if (this.open && !(menu && path.includes(menu))) {
      this.close();
    }
  };

  private readonly dismiss = (): void => {
    if (this.open) {
      this.close();
    }
  };

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.outside);
    window.addEventListener('resize', this.dismiss);
    window.addEventListener('scroll', this.dismiss, true);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.hideMenu?.();
    this.hideMenu = undefined;
    window.removeEventListener('resize', this.dismiss);
    window.removeEventListener('scroll', this.dismiss, true);
  }

  componentWillRender(): void {
    applyDefaults<CfContextMenu>(this, DEFAULTS);
  }

  componentDidRender(): void {
    this.showMenu();
    this.list.afterRender(this.open);
  }

  // The menu is a popover: the browser draws it in the top layer, where no dialog and no part that scrolls cuts it off.
  private showMenu(): void {
    const menu = this.menuElement();
    if (!this.open || !menu) {
      this.hideMenu?.();
      this.hideMenu = undefined;
      this.at = null;
      return;
    }
    const { pending } = this;
    this.pending = null;
    if (pending) {
      const host = this.host.getBoundingClientRect();
      this.at = { x: pending.clientX - host.left, y: pending.clientY - host.top };
    }
    if (!this.hideMenu) {
      this.hideMenu = showOnPage(menu, this.host, () => this.place(menu));
    } else if (pending) {
      this.place(menu);
    }
    if (pending) {
      this.list.focus('first');
    }
  }

  // The menu starts at the point that opened it, or a little inside the element when the page opened it. It moves left or up when it would run past the window.
  private place(menu: HTMLElement): void {
    const host = this.host.getBoundingClientRect();
    const { gap } = pageRoomOf(menu);
    const [x, y] = [host.left + (this.at?.x ?? gap), host.top + (this.at?.y ?? gap)];
    const left = x + menu.offsetWidth > window.innerWidth ? Math.max(0, x - menu.offsetWidth) : x;
    const top = y + menu.offsetHeight > window.innerHeight ? Math.max(0, y - menu.offsetHeight) : y;
    Object.assign(menu.style, { left: `${left + window.scrollX}px`, top: `${top + window.scrollY}px` });
  }

  private menuElement(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-context-menu__menu') ?? null;
  }

  private contextOf(target: DomElement | null): string {
    return target?.closest<HTMLElement>('[data-context]')?.dataset['context'] ?? '';
  }

  private readonly handleContextMenu = (event: MouseEvent): void => {
    const target = targetOf(event, globalThis.Element);
    const selection = window.getSelection?.()?.toString();
    if (selection || target.closest('input, textarea, select, [contenteditable]')) {
      return;
    }
    event.preventDefault();
    this.show(target, event.clientX, event.clientY);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!(event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey))) {
      return;
    }
    const target = event.composedPath()[0];
    if (target instanceof globalThis.Element) {
      event.preventDefault();
      const box = target.getBoundingClientRect();
      this.show(target, box.left + Math.min(box.width / 4, 48), box.bottom);
    }
  };

  private show(target: DomElement, clientX: number, clientY: number): void {
    this.origin = target;
    this.context = this.contextOf(target);
    if (this.cfContextOpen.emit({ context: this.context }).defaultPrevented) {
      return;
    }
    this.pending = { clientX, clientY };
    this.open = true;
  }

  private close(restoreFocus = false): void {
    this.open = false;
    if (restoreFocus && this.origin instanceof HTMLElement) {
      this.origin.focus();
    }
  }

  render() {
    return (
      <div
        class={{ 'cf-context-menu': true, 'cf-dropdown-menu--open': this.open }}
        onContextMenu={this.handleContextMenu}
        onKeyDown={this.handleKeydown}
      >
        <slot></slot>
        <div
          part="menu"
          id={`${this.uid}-menu`}
          class="cf-dropdown-menu__menu cf-context-menu__menu"
          popover="manual"
          role="menu"
          aria-label={this.label ?? textOf(this.host, 'actions')}
          onKeyDown={this.list.handleKeydown}
        >
          {this.list.render()}
        </div>
      </div>
    );
  }
}
