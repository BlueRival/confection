// The list of items of a menu that opens on its own, from a button or at the pointer: its keys, its focus, its submenus, and what a choice does. The menu
// bar has keys of its own, because there Left and Right also move along the bar.
import { h } from '@stencil/core';
import type { DropdownMenuEntry, DropdownMenuItem, MenuChoice } from './dropdown-menu.types';
import { choiceOf, itemsAfter } from './menu-choice';
import { MENU_ITEMS, isLink, itemClasses, itemContent, itemRole, menuItems } from './menu-item';
import { menuTyping, movedIndex, typesLetter } from './menu-keys';
import type { MoveTarget } from './menu-keys';
import { REST_MS, opensSubmenu, placeSubmenu, submenuItem } from './submenu';
import type { SubmenuPlace } from './submenu';

const LIST = '[role="menu"]';
const CLOSED = -1;

/** The item whose submenu is open, or -1 for none, and where the submenu is. */
export interface OpenSubmenu extends SubmenuPlace {
  readonly index: number;
}
export const NO_SUBMENU: OpenSubmenu = { index: CLOSED, side: 'after', up: false };

/** The element that shows the list. It draws the list again when one of these settings changes. */
export interface MenuOwner {
  readonly host: HTMLElement;
  items: DropdownMenuItem[];
  _submenu: OpenSubmenu;
}

export interface MenuActions {
  readonly close: (restoreFocus: boolean) => void;
  readonly chosen: (choice: MenuChoice) => void;
}

/** The item that has the focus, and the items of the same list. `index` is -1 when no item has the focus. */
interface Focused {
  readonly items: readonly HTMLElement[];
  readonly index: number;
  readonly inSubmenu: boolean;
}

export class MenuList {
  private readonly typing = menuTyping();
  private focusNext: string | null = null;
  private placed = CLOSED;
  private resting: number | undefined;

  constructor(
    private readonly owner: MenuOwner,
    private readonly actions: MenuActions,
  ) {}

  /** Puts the focus on the first or the last item of the menu. */
  focus(end: 'first' | 'last'): void {
    this.itemsOf(this.byRole(LIST))
      .at(end === 'first' ? 0 : -1)
      ?.focus();
  }

  /** After each render of the element: places a submenu that has just opened, and gives it the focus. */
  afterRender(open: boolean): void {
    const { index } = this.owner._submenu;
    if (!open && index !== CLOSED) {
      this.showSubmenu(CLOSED);
    }
    if (index !== this.placed) {
      this.place();
    }
    this.placed = index;
    if (this.focusNext !== null) {
      this.byRole(`#${this.focusNext}`)?.focus();
    }
    this.focusNext = null;
  }

  /** Puts the open submenu at the side that has room. */
  place(): void {
    const { index, side, up } = this.owner._submenu;
    const [item, submenu] = [this.byRole(`#item-${index}`), this.byRole(`#submenu-${index}`)];
    // A submenu inside its menu takes the width of the menu, so its size no longer says whether it fits at the side. It stays inside until it closes.
    if (!item || !submenu || side === 'inside') {
      return;
    }
    const place = placeSubmenu(item.getBoundingClientRect(), submenu);
    if (place.side !== side || place.up !== up) {
      this.owner._submenu = { index, ...place };
    }
  }

  readonly handleKeydown = (event: KeyboardEvent): void => {
    // Tab closes the menu and lets the focus move on.
    if (event.key === 'Tab') {
      this.actions.close(false);
    }
    const action = this.actionOf(event);
    if (!action) {
      return;
    }
    event.preventDefault();
    action();
  };

  render() {
    return menuItems(this.owner.items, (item, index) => {
      const enter = (event: PointerEvent): void => this.enterItem(event, index);
      if (!opensSubmenu(item)) {
        return this.renderEntry(item, `item-${index}`, enter);
      }
      const { _submenu: submenu } = this.owner;
      return submenuItem({
        item,
        id: String(index),
        place: submenu.index === index ? submenu : null,
        open: () => this.openSubmenu(index),
        enterItem: enter,
        enterSubmenu: () => clearTimeout(this.resting),
        renderEntry: (entry, id) => this.renderEntry(entry, id),
      });
    });
  }

  private renderEntry(item: DropdownMenuEntry, id: string, enter?: (event: PointerEvent) => void) {
    const common = {
      id,
      part: 'item',
      ...itemRole(item),
      class: itemClasses(item),
      tabindex: '-1',
      onPointerEnter: enter,
      onClick: (event: MouseEvent) => this.choose(event, item),
    };
    return isLink(item) ? (
      <a {...common} href={item.href}>
        {itemContent(item)}
      </a>
    ) : (
      <button {...common} type="button">
        {itemContent(item)}
      </button>
    );
  }

  private choose(event: Event, item: DropdownMenuEntry): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.owner.items = itemsAfter(this.owner.items, item);
    this.actions.chosen(choiceOf(item));
    // A person may check several items, so a checkbox leaves the menu open.
    if (item.type !== 'checkbox') {
      this.actions.close(true);
    }
  }

  private byRole(selector: string): HTMLElement | null {
    return this.owner.host.shadowRoot?.querySelector<HTMLElement>(selector) ?? null;
  }

  private itemsOf(list: Element | null): HTMLElement[] {
    return [...(list?.querySelectorAll<HTMLElement>(MENU_ITEMS) ?? [])].filter((item) => item.closest(LIST) === list);
  }

  private focused(): Focused {
    const active = this.owner.host.shadowRoot?.activeElement;
    const list = active?.closest(LIST) ?? this.byRole(LIST);
    const items = this.itemsOf(list);
    return { items, index: items.findIndex((item) => item === active), inSubmenu: Boolean(list?.id.startsWith('submenu')) };
  }

  private showSubmenu(index: number): void {
    clearTimeout(this.resting);
    if (index !== this.owner._submenu.index) {
      this.owner._submenu = { ...NO_SUBMENU, index };
    }
  }

  // The focus goes to the first item of the submenu. A submenu that the pointer has opened can be seen already, and any other after the next render.
  private openSubmenu(index: number): void {
    const first = `item-${index}-0`;
    if (index === this.owner._submenu.index) {
      this.byRole(`#${first}`)?.focus();
    } else {
      this.focusNext = first;
    }
    this.showSubmenu(index);
  }

  private closeSubmenu(): void {
    this.byRole(`#item-${this.owner._submenu.index}`)?.focus();
    this.showSubmenu(CLOSED);
  }

  private enterItem(event: PointerEvent, index: number): void {
    if (event.pointerType !== 'mouse') {
      return;
    }
    clearTimeout(this.resting);
    this.resting = window.setTimeout(() => this.rest(index), REST_MS);
  }

  // The pointer rests on an item: its submenu opens, and the submenu of another item closes. The focus leaves a submenu that closes.
  private rest(index: number): void {
    const next = opensSubmenu(this.owner.items[index]) ? index : CLOSED;
    if (next === this.owner._submenu.index) {
      return;
    }
    if (this.focused().inSubmenu) {
      this.closeSubmenu();
    }
    this.showSubmenu(next);
  }

  private actionOf(event: KeyboardEvent): (() => void) | undefined {
    const at = this.focused();
    const move = (target: MoveTarget) => (): void => at.items[movedIndex(target, at.index, at.items.length)]?.focus();
    const opens = !at.inSubmenu && opensSubmenu(this.owner.items[at.index]);
    const actions: Partial<Record<string, () => void>> = {
      ArrowDown: move('next'),
      ArrowUp: move('previous'),
      Home: move('first'),
      End: move('last'),
      ArrowRight: opens ? () => this.openSubmenu(at.index) : undefined,
      ArrowLeft: at.inSubmenu ? () => this.closeSubmenu() : undefined,
      Escape: () => (at.inSubmenu ? this.closeSubmenu() : this.actions.close(true)),
    };
    // A link does not follow Space on its own. A button does.
    const { target } = event;
    if (event.key === ' ' && target instanceof HTMLAnchorElement) {
      return () => target.click();
    }
    // Typing a letter moves to the next item whose label starts with the letters typed in the last half second.
    if (typesLetter(event)) {
      return () => this.typing(at.items, at.index, event.key)?.focus();
    }
    return actions[event.key];
  }
}
