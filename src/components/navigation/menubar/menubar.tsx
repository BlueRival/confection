// The menu bar of an application: a row of words, each with a menu. The menus use the classes of the dropdown menu for their items.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import type { DropdownMenuItem, MenuChoice } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { choiceOf, itemsAfter } from '../../../shared/dropdown-menu/menu-choice';
import { MENU_ITEMS, isLink, itemClasses, itemContent, itemRole, menuItems } from '../../../shared/dropdown-menu/menu-item';
import { menuTyping, movedIndex, typesLetter } from '../../../shared/dropdown-menu/menu-keys';
import type { MoveTarget } from '../../../shared/dropdown-menu/menu-keys';
import { Icon } from '../../../shared/icon/icon';
import { placementWatch } from '../../../shared/placement-watch';
import { placePopup } from '../../../shared/popup';
import { menusAfter, opensSubmenu, placeSubmenu } from './menubar.helpers';
import type { SubmenuPlace } from './menubar.helpers';
import type { MenubarItem, MenubarMenu } from './menubar.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { menus: [] as MenubarMenu[] };
const CLOSED = -1;
// How long the pointer rests on an entry before its submenu opens, so that a pointer on its way to an open submenu can cross other entries.
const REST_MS = 200;
const LISTS = '[role="menubar"], [role="menu"]';

/** The entry that has the focus, the entries of the same list, and which list that is. */
interface Focused {
  readonly level: 'bar' | 'menu' | 'submenu';
  readonly items: readonly HTMLElement[];
  readonly index: number;
}

/**
 * A row of menus that stays on the screen and holds the commands of an application, such as File, Edit and View. Follows the Menubar pattern of the WAI-ARIA
 * Authoring Practices.
 *
 * Each entry of `menus` is `{ label, items }`. Each of its items is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens
 * a submenu. `divider: true` draws a line above the item.
 *
 * `heading` shows a heading above the
 * item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them.
 * `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.
 *
 * @fires bx-select - When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.
 * @part bar - The row of menu names.
 * @part name - One menu name in the bar.
 * @part menu - The raised list of items, of a menu or of a submenu.
 * @part item - One menu item.
 * @part divider - A line between groups of items.
 * @part heading - The words above a group of items.
 * @part shortcut - The keys at the end of an item.
 * @part mark - The place of the check or the dot of an item that a person checks.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-menubar',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../dropdown-menu/dropdown-menu.css', 'menubar.css', 'menubar.host.css'],
  shadow: true,
})
export class BxMenubar {
  @Element() host!: HTMLElement;

  /** The accessible name of the bar. */
  @Prop() label = 'Commands';
  /** The menus to show, as a list. */
  @Prop({ mutable: true }) menus: MenubarMenu[] = [];
  /** The open menu and the item of it whose submenu is open, or -1 for none. */
  @State() _menu = CLOSED;
  @State() _item = CLOSED;
  /** The menu name that Tab leads to. */
  @State() _tab = 0;
  @State() _above = false;
  @State() _end = false;
  @State() _side: SubmenuPlace['side'] = 'after';
  @State() _up = false;
  /** When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. */
  @Event({ eventName: 'bx-select', bubbles: true, composed: true, cancelable: false }) bxSelect!: EventEmitter<MenuChoice>;

  private readonly typing = menuTyping();
  private readonly placement = placementWatch(() => this.place());
  private focusNext: string | null = null;
  private placed = '';
  private resting: number | undefined;

  private readonly outsidePointer = (event: PointerEvent): void => {
    if (!event.composedPath().includes(this.host)) this.show(CLOSED);
  };

  connectedCallback(): void {
    document.addEventListener('pointerdown', this.outsidePointer, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.outsidePointer, true);
    this.show(CLOSED);
    this.placement.stop();
  }

  componentWillRender(): void {
    applyDefaults<BxMenubar>(this, DEFAULTS);
  }

  componentDidRender(): void {
    const now = `${this._menu}-${this._item}`;
    if (now !== this.placed) {
      this.placed = now;
      const parts = [`name-${this._menu}`, `menu-${this._menu}`, `submenu-${now}`].map((id) => this.byId(id));
      if (this._menu === CLOSED) this.placement.stop();
      else this.placement.start(parts.filter((part) => part !== null));
      this.place();
    }
    this.giveFocus();
  }

  private byId(id: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`#${id}`) ?? null;
  }

  // Opens a menu, and a submenu in it, and closes every other one. `focus` is the id of the entry that takes the focus once it can be seen.
  private show(menu: number, item = CLOSED, focus: string | null = null): void {
    clearTimeout(this.resting);
    const same = menu === this._menu && item === this._item;
    if (!same) this._side = 'after';
    this._menu = menu;
    this._item = item;
    if (menu !== CLOSED) this._tab = menu;
    this.focusNext = focus;
    if (same) this.giveFocus();
  }

  private giveFocus(): void {
    if (this.focusNext !== null) this.byId(this.focusNext)?.focus();
    this.focusNext = null;
  }

  private place(): void {
    const [name, menu] = [this.byId(`name-${this._menu}`), this.byId(`menu-${this._menu}`)];
    if (!name || !menu) return;
    const { above, end } = placePopup(menu, name);
    this._above = above;
    this._end = end;
    const [entry, submenu] = [this.byId(`item-${this._menu}-${this._item}`), this.byId(`submenu-${this._menu}-${this._item}`)];
    // A submenu inside its menu takes the width of the menu, so its size no longer says whether it fits at the side. It stays inside until it closes.
    if (!entry || !submenu || this._side === 'inside') return;
    const { side, up } = placeSubmenu(entry.getBoundingClientRect(), submenu.offsetWidth, submenu.offsetHeight);
    this._side = side;
    this._up = up;
  }

  private focused(): Focused | null {
    const active = this.host.shadowRoot?.activeElement;
    const list = active?.closest(LISTS);
    if (!(active instanceof HTMLElement) || !list) return null;
    const items = [...list.querySelectorAll<HTMLElement>(MENU_ITEMS)].filter((item) => item.closest(LISTS) === list);
    const inside = list.id.startsWith('submenu') ? 'submenu' : 'menu';
    return { level: list.id === 'bar' ? 'bar' : inside, items, index: items.indexOf(active) };
  }

  // Moves along the bar. An open menu closes, and the menu of the next name opens without taking the focus.
  private moveInBar(target: MoveTarget): void {
    const next = movedIndex(target, this._tab, this.menus.length);
    this._tab = next;
    this.show(this._menu === CLOSED ? CLOSED : next, CLOSED, `name-${next}`);
  }

  private move(at: Focused, target: MoveTarget): void {
    if (at.level === 'bar') this.moveInBar(target);
    else at.items[movedIndex(target, at.index, at.items.length)]?.focus();
  }

  private openFromBar(end: 'first' | 'last'): void {
    const count = this.menus[this._tab]?.items.length ?? 0;
    this.show(this._tab, CLOSED, `item-${this._tab}-${end === 'first' ? 0 : count - 1}`);
  }

  private goForward(at: Focused): void {
    if (at.level === 'menu' && opensSubmenu(this.menus[this._menu]?.items[at.index])) this.show(this._menu, at.index, `item-${this._menu}-${at.index}-0`);
    else this.moveInBar('next');
  }

  private closeSubmenu(): void {
    this.show(this._menu, CLOSED, `item-${this._menu}-${this._item}`);
  }

  private goBack(at: Focused): void {
    if (at.level === 'submenu') this.closeSubmenu();
    else this.moveInBar('previous');
  }

  private escape(at: Focused): void {
    if (at.level === 'submenu') this.closeSubmenu();
    else this.show(CLOSED, CLOSED, `name-${this._tab}`);
  }

  private actionOf(event: KeyboardEvent, at: Focused): (() => void) | undefined {
    const item = at.items[at.index];
    const inBar = at.level === 'bar';
    const actions: Partial<Record<string, () => void>> = {
      ArrowRight: () => this.goForward(at),
      ArrowLeft: () => this.goBack(at),
      ArrowDown: () => (inBar ? this.openFromBar('first') : this.move(at, 'next')),
      ArrowUp: () => (inBar ? this.openFromBar('last') : this.move(at, 'previous')),
      Home: () => this.move(at, 'first'),
      End: () => this.move(at, 'last'),
      Escape: () => this.escape(at),
    };
    // A link does not follow Space on its own. A button does.
    if (event.key === ' ' && item instanceof HTMLAnchorElement) return () => item.click();
    if (typesLetter(event)) return () => this.type(at, event.key);
    return actions[event.key];
  }

  private type(at: Focused, key: string): void {
    const found = this.typing(at.items, at.index, key);
    if (!found) return;
    if (at.level === 'bar') this._tab = at.items.indexOf(found);
    if (at.level === 'bar' && this._menu !== CLOSED) this.show(this._tab);
    found.focus();
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    // Tab closes the menus and lets the focus move on.
    if (event.key === 'Tab') this.show(CLOSED);
    const at = this.focused();
    const action = at ? this.actionOf(event, at) : undefined;
    if (!action) return;
    event.preventDefault();
    action();
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (next instanceof Node && !this.host.shadowRoot?.contains(next)) this.show(CLOSED);
  };

  private clickName(index: number): void {
    if (this._menu === index) this.show(CLOSED, CLOSED, `name-${index}`);
    else this.show(index, CLOSED, `item-${index}-0`);
  }

  // While one menu is open, the pointer opens the others by moving along the bar.
  private enterName(event: PointerEvent, index: number): void {
    if (event.pointerType === 'mouse' && this._menu !== CLOSED && this._menu !== index) this.show(index, CLOSED, `name-${index}`);
  }

  private enterItem(event: PointerEvent, index: number): void {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(this.resting);
    this.resting = window.setTimeout(() => this.rest(index), REST_MS);
  }

  // The pointer rests on an item: its submenu opens, and the submenu of another item closes. The focus leaves a submenu that closes.
  private rest(index: number): void {
    const item = opensSubmenu(this.menus[this._menu]?.items[index]) ? index : CLOSED;
    if (this._menu === CLOSED || item === this._item) return;
    this.show(this._menu, item, this.focused()?.level === 'submenu' ? `item-${this._menu}-${this._item}` : null);
  }

  private choose(event: Event, item: DropdownMenuItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    if (item.type) this.menus = menusAfter(this.menus, item);
    this.bxSelect.emit(choiceOf(item));
    // A person may check several items, so a checkbox leaves the menu open.
    if (item.type !== 'checkbox') this.show(CLOSED, CLOSED, `name-${this._tab}`);
  }

  private renderChoice(item: DropdownMenuItem, id: string) {
    const common = { id, part: 'item', ...itemRole(item), class: itemClasses(item), tabindex: '-1', onClick: (event: MouseEvent) => this.choose(event, item) };
    return isLink(item) ? <a {...common} href={item.href}>{itemContent(item)}</a> : <button {...common} type="button">{itemContent(item)}</button>;
  }

  private renderSubmenu(items: readonly DropdownMenuItem[], id: string) {
    const open = id === `${this._menu}-${this._item}`;
    const classes = {
      'bx-menubar__menu': true,
      'bx-menubar__submenu': true,
      'bx-menubar__menu--open': open,
      'bx-menubar__submenu--before': open && this._side === 'before',
      'bx-menubar__submenu--inside': open && this._side === 'inside',
      'bx-menubar__submenu--up': open && this._up,
    };
    return (
      <div part="menu" id={`submenu-${id}`} class={classes} role="menu" aria-labelledby={`item-${id}`} onPointerEnter={() => clearTimeout(this.resting)}>
        {menuItems(items, (item, index) => this.renderChoice(item, `item-${id}-${index}`))}
      </div>
    );
  }

  private renderItem(item: MenubarItem, menu: number, index: number) {
    const id = `${menu}-${index}`;
    if (!opensSubmenu(item)) return <div role="none" onPointerEnter={(event) => this.enterItem(event, index)}>{this.renderChoice(item, `item-${id}`)}</div>;
    return (
      <div role="none" class="bx-menubar__entry">
        <button part="item" id={`item-${id}`} type="button" role="menuitem" class={itemClasses(item)} tabindex="-1" aria-haspopup="menu"
          aria-expanded={menu === this._menu && index === this._item ? 'true' : 'false'}
          onClick={() => this.show(menu, index, `item-${id}-0`)} onPointerEnter={(event) => this.enterItem(event, index)}>
          {itemContent(item)}
          <Icon name="chevron-right" class="bx-menubar__more" />
        </button>
        {this.renderSubmenu(item.items ?? [], id)}
      </div>
    );
  }

  private renderMenu({ label, items }: MenubarMenu, index: number) {
    const open = index === this._menu;
    const classes = {
      'bx-menubar__menu': true,
      'bx-menubar__menu--open': open,
      'bx-menubar__menu--above': open && this._above,
      'bx-menubar__menu--end': open && this._end,
    };
    return (
      <div role="none" class="bx-menubar__entry">
        <button part="name" id={`name-${index}`} type="button" role="menuitem" class="bx-menubar__name"
          tabindex={index === Math.min(this._tab, this.menus.length - 1) ? '0' : '-1'} aria-haspopup="menu" aria-expanded={open ? 'true' : 'false'}
          onClick={() => this.clickName(index)} onPointerEnter={(event) => this.enterName(event, index)}>
          {label}
        </button>
        <div part="menu" id={`menu-${index}`} class={classes} role="menu" aria-labelledby={`name-${index}`}>
          {menuItems(items, (item, place) => this.renderItem(item, index, place))}
        </div>
      </div>
    );
  }

  render() {
    return (
      <div part="bar" id="bar" class="bx-menubar" role="menubar" aria-label={this.label} onKeyDown={this.handleKeydown} onFocusout={this.handleFocusout}>
        {this.menus.map((menu, index) => this.renderMenu(menu, index))}
      </div>
    );
  }
}
