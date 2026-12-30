// What every button that opens a menu shares: opening, closing, the keys, the focus, and the side the menu opens at. It is in a file of its own because
// Stencil reads the settings of a base class only through an import. The look of the button belongs to the component.
import { Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../defaults';
import type { DropdownMenuItem, MenuChoice } from './dropdown-menu.types';
import { MenuList, NO_SUBMENU } from './menu-list';
import type { OpenSubmenu } from './menu-list';
import { placementWatch } from '../placement-watch';
import { pageRoomOf, putBeside, showOnPage } from '../page-popup';
import { placePopup } from '../popup';
import type { MenuAlign } from '../setting-types';
import { watchPresses } from '../outside-press';
import type { PressPath } from '../outside-press';
import { CfInteractive } from '../interactive';

let nextId = 0;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as DropdownMenuItem[] };

export abstract class CfMenuBase extends CfInteractive {
  /** The text of the button that opens the menu. Without it, the text `actions` of the language of the page: "Actions" in English. */
  @Prop() label?: string;
  /** Whether the menu is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: DropdownMenuItem[] = [];

  @State() _above = false;
  @State() _end = false;
  @State() _submenu: OpenSubmenu = NO_SUBMENU;
  /** When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<MenuChoice>;

  protected readonly uid = `cf-dropdown-menu-${++nextId}`;
  protected readonly list = new MenuList(this, { close: (restoreFocus) => this.close(restoreFocus), chosen: (choice) => this.cfSelect.emit(choice) });
  private focusOnOpen: 'first' | 'last' | null = null;
  private seen: { open: boolean; align: string } | null = null;

  private readonly placement = placementWatch(() => {
    this.place();
    this.list.place();
  });

  private stopPresses?: () => void;
  private hideMenu?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.open = false;
    }
  };

  /** The edge of the button that the menu lines up with. */
  protected abstract edge(): MenuAlign;

  /** Whether the menu cannot open now. */
  protected abstract blocked(): boolean;

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.outsidePointer);
    this.watchPlacement();
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.placement.stop();
    this.hideMenu?.();
  }

  componentWillRender(): void {
    applyDefaults<CfMenuBase>(this, DEFAULTS);
    // Until its place is measured, the menu is at the edge it asks for, so it does not jump there from the other one.
    if (this.seen === null) {
      this._end = this.edge() === 'end';
    }
  }

  componentDidRender(): void {
    const before = this.seen;
    this.seen = { open: this.open, align: this.edge() };
    const changed = !before || before.open !== this.open || before.align !== this.edge();
    const moves = changed && this.watchPlacement();
    // A menu that has to move takes the focus once it is drawn on its side: before that, the page would scroll to the place the menu leaves.
    if (this.open && !moves) {
      this.moveFocusIn();
    }
    this.list.afterRender(this.open);
  }

  private moveFocusIn(): void {
    if (this.focusOnOpen === null) {
      return;
    }
    this.list.focus(this.focusOnOpen);
    this.focusOnOpen = null;
  }

  /** The button that opens the menu, which takes the focus back. */
  protected trigger(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-button') ?? null;
  }

  /** What the menu opens beside. */
  protected anchor(): HTMLElement | null {
    return this.trigger();
  }

  // Runs when the menu opens or closes, and when an element with an open menu joins the page again. Says whether the menu has to move to its side.
  private watchPlacement(): boolean {
    const [anchor, menu] = [this.anchor(), this.host.shadowRoot?.querySelector<HTMLElement>('.cf-dropdown-menu__menu')];
    let moves = false;
    this.hideMenu?.();
    this.hideMenu = undefined;
    if (this.open) {
      this.placement.start([anchor, menu].filter((part) => part instanceof Element));
      // The menu is a popover: the browser draws it in the top layer, where no dialog and no part that scrolls cuts it off.
      this.hideMenu = menu && anchor ? showOnPage(menu, anchor, () => (moves = this.place() || moves)) : undefined;
    } else {
      this.placement.stop();
    }
    return moves;
  }

  // Opens below and at the start edge. Flips above when there is no room below and more room above, for a trigger that is in the window. Aligns to the end
  // edge when the menu would run past the right side of the window. Says whether the menu has to move, which takes another render.
  private place(): boolean {
    const menu = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-dropdown-menu__menu');
    const anchor = this.anchor();
    if (!menu || !anchor) {
      return false;
    }
    const room = pageRoomOf(menu);
    const placed = placePopup(menu, anchor, this.edge(), room.gap);
    putBeside(menu, anchor, { ...placed, ...room });
    if (placed.above === this._above && placed.end === this._end) {
      return false;
    }
    this._above = placed.above;
    this._end = placed.end;
    return true;
  }

  private openAt(focus: 'first' | 'last'): void {
    if (this.blocked()) {
      return;
    }
    this.focusOnOpen = focus;
    // A menu that is open already is not drawn again, so it takes the focus here.
    if (this.open) {
      this.moveFocusIn();
    }
    this.open = true;
  }

  private close(restoreFocus = false): void {
    this.open = false;
    if (restoreFocus) {
      this.trigger()?.focus();
    }
  }

  protected readonly handleTriggerClick = (): void => {
    if (this.open) {
      this.close();
    } else {
      this.openAt('first');
    }
  };

  protected readonly handleTriggerKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.openAt('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.openAt('last');
    } else if (event.key === 'Escape' && this.open) {
      this.close();
    }
  };

  protected readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    const root = this.host.shadowRoot;
    if (this.open && next instanceof Node && root && !root.contains(next)) {
      this.open = false;
    }
  };

  protected wrapperClasses(): Record<string, boolean> {
    return {
      'cf-dropdown-menu': true,
      'cf-dropdown-menu--open': this.open,
      'cf-dropdown-menu--above': this._above,
      'cf-dropdown-menu--end': this._end,
    };
  }

  /** The list of items. The button that opens it has the id `trigger`, and names it. `onClick` hears each click in it. */
  protected renderMenu(onClick?: (event: Event) => void) {
    return (
      <div
        part="menu"
        id={`${this.uid}-menu`}
        class="cf-dropdown-menu__menu"
        popover="manual"
        role="menu"
        aria-labelledby="trigger"
        onClick={onClick}
        onKeyDown={this.list.handleKeydown}
      >
        {this.list.render()}
      </div>
    );
  }
}
