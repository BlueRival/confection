// Implements components/primary-navigation/spec.md, spec version 0.1.0. Renders the css-elements primary navigation
// inside its shadow root.
import { Build, Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { placementWatch } from '../../../shared/placement-watch';
import { followAnchor, pageRoomOf, putBeside } from '../../../shared/page-popup';
import { placePopup } from '../../../shared/popup';
import { entriesThatFit, holdsCurrent, isGroup } from './primary-navigation.helpers';
import { choiceOf } from '../../../shared/dropdown-menu/menu-choice';
import { entryControl } from '../../../shared/entry-control';
import type { Entry, EntryChoice } from '../../../shared/entry.types';
import { textOf } from '../../../shared/language/language';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';
import { CfInteractive } from '../../../shared/interactive';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as Entry[] };

// In the row the panel floats over the page. In the vertical list it is part of the list. The CSS decides which.
const floats = (panel: HTMLElement): boolean => getComputedStyle(panel).position === 'absolute';

// A panel that floats is a popover: the browser draws it in the top layer, where no bar and no part that scrolls cuts it off. A panel in the list is not one.
function layPanel(panel: HTMLElement, button: HTMLElement): void {
  if (!floats(panel)) {
    panel.removeAttribute('popover');
    return;
  }
  if (!panel.hasAttribute('popover')) {
    panel.setAttribute('popover', 'manual');
    panel.showPopover?.();
  }
  const room = pageRoomOf(panel);
  putBeside(panel, button, { above: false, end: placePopup(panel, button, 'start', room.gap).end, ...room });
}

/**
 * The main sections of an application. It is a horizontal row at the wide range and a vertical list below it. It
 * responds to the width of the nearest container, so inside an app header it follows the header. An entry with
 * `children` is a group: a button that opens a panel of links, below the button in the row and in place in the list.
 * It follows the Disclosure Navigation pattern of the WAI-ARIA Authoring Practices. With `overflow="more"` the entries
 * that do not fit in the row move into a group of their own at its end. With `collapsible` the list below the wide range
 * waits behind a menu button: Escape, a press outside, focus that leaves, and a chosen link close it again.
 *
 * @part toggle - The menu button of a collapsible navigation.
 * @part navigation - The native nav element.
 * @part list - The list of links.
 * @part link - One link.
 * @part group - The button of a group.
 * @part panel - The list of links that a group opens.
 * @part heading - The name of a group in the panel of the entries that do not fit.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-primary-navigation',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'primary-navigation.css', 'primary-navigation.host.css'],
  shadow: true,
})
export class CfPrimaryNavigation extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. An entry with `children` is a group that opens a panel of links. */
  @Prop({ mutable: true }) items: Entry[] = [];
  /** The accessible name of the navigation. Without it, the text `primary` of the language of the page: "Primary" in English. */
  @Prop() label?: string;
  /** The look of the navigation: default or on-brand. */
  @Prop({ reflect: true }) variant: 'default' | 'on-brand' = 'default';
  /** What the row does with entries that do not fit: wrap puts them on a new line, more moves them into a group at the end of the row. */
  @Prop({ reflect: true }) overflow: 'wrap' | 'more' = 'wrap';
  /** The label of the group that holds the entries that do not fit. Without it, the text `more` of the language of the page: "More" in English. */
  @Prop() moreLabel?: string;

  /** Whether the list waits behind a menu button below the wide range. */
  @Prop({ reflect: true }) collapsible = false;
  /** Whether the list behind the menu button is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The text of the menu button. Without it, the text `menu` of the language of the page: "Menu" in English. */
  @Prop() toggleLabel?: string;
  /** When the list behind the menu button opens. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the list behind the menu button closes. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<void>;
  /** When the user chooses an entry. `detail.value` is its `value`, or its `label` when it has no value. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<EntryChoice>;
  /** The place of the open group in the list, or null. One group is open at a time. The group of the entries that do not fit comes after the last entry. */
  @State() openGroup: number | null = null;
  /** How many entries the row shows, or null before the first measure, when it shows all of them. */
  @State() _fitting: number | null = null;
  /** Whether the script of the page runs. A page that a server drew shows the whole list until it does, because its menu button would open nothing. */
  @State() _live = false;

  private placed: number | null = null;
  private stopPanel?: () => void;
  private focusMoved = false;
  private watched: readonly Entry[] | null = null;
  private readonly sizes = placementWatch(() => this.fit());

  connectedCallback(): void {
    this.stopPresses = watchPresses(this.handlePointer);
    this.watchRow();
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.sizes.stop();
    this.watched = null;
    this.stopPanel?.();
    this.stopPanel = undefined;
    this.placed = null;
  }

  componentDidLoad(): void {
    this._live = Build.isBrowser;
  }

  componentWillRender(): void {
    applyDefaults<CfPrimaryNavigation>(this, DEFAULTS);
  }

  componentDidRender(): void {
    this.watchRow();
    this.placePanel();
    if (this.focusMoved) {
      this.entries()
        .findLast((_, index) => this.inRow(index))
        ?.querySelector<HTMLElement>('.cf-primary-navigation__link')
        ?.focus();
    }
    this.focusMoved = false;
  }

  // The entries change size with the font and with their text, so each one is watched, and the list for the width of the row.
  private watchRow(): void {
    const items = this.overflow === 'more' ? this.items : null;
    const list = this.host.shadowRoot?.querySelector('.cf-primary-navigation__list');
    if (!list || items === this.watched) {
      return;
    }
    this.watched = items;
    if (items) {
      this.sizes.start([list, ...list.children]);
    } else {
      this.sizes.stop();
    }
    this.fit();
  }

  private entries(): Element[] {
    return [...(this.host.shadowRoot?.querySelectorAll('.cf-primary-navigation__entry') ?? [])];
  }

  // Whether the row shows an entry. The entry after the last one is the group of those that do not fit.
  private inRow(index: number, fitting = this._fitting): boolean {
    if (fitting === null) {
      return true;
    }
    return index === this.items.length ? fitting < this.items.length : index < fitting;
  }

  // An entry that left the row keeps its size out of sight, so every measure sees the same widths.
  private fit(): void {
    const list = this.host.shadowRoot?.querySelector('.cf-primary-navigation__list');
    if (list) {
      const widths = this.entries().map((entry) => entry.getBoundingClientRect().width);
      const count = this.items.length;
      const fitting = entriesThatFit(list.getBoundingClientRect().width, widths.slice(0, count), widths[count] ?? 0);
      if (fitting === this._fitting) {
        return;
      }
      // Focus must not stay on an entry that goes out of sight, and an open panel goes with its entry.
      const focused = this.entries().findIndex((entry) => entry.contains(this.host.shadowRoot?.activeElement ?? null));
      this.focusMoved = focused >= 0 && !this.inRow(focused, fitting);
      if (this.openGroup !== null && !this.inRow(this.openGroup, fitting)) {
        this.openGroup = null;
      }
      this._fitting = fitting;
    }
  }

  // The panel has a size only once it is open and drawn.
  private placePanel(): void {
    if (this.placed === this.openGroup) {
      return;
    }
    this.placed = this.openGroup;
    this.stopPanel?.();
    this.stopPanel = undefined;
    const panel = this.openPanel();
    const button = this.openButton();
    if (panel && button) {
      const place = (): void => layPanel(panel, button);
      const stop = followAnchor(button, place);
      this.stopPanel = () => {
        stop();
        panel.removeAttribute('popover');
      };
      place();
    }
  }

  private openButton(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-primary-navigation__group[aria-expanded="true"]') ?? null;
  }

  private openPanel(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-primary-navigation__panel--open') ?? null;
  }

  private stopPresses?: () => void;

  private readonly handlePointer = (path: PressPath): void => {
    const group = this.openPanel()?.parentElement;
    if (group && !path.includes(group)) {
      this.closeFloating();
    }
    if (this.open && !path.includes(this.host)) {
      this.setOpen(false);
    }
  };

  // Every caller asks for the state the list is not in.
  private setOpen(open: boolean): void {
    this.open = open;
    (open ? this.cfOpen : this.cfClose).emit();
  }

  // The focus that goes to another part of the page closes the list. With no next element the window lost the focus.
  private readonly handleLeave = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && next instanceof Node && !this.host.shadowRoot?.contains(next)) {
      this.setOpen(false);
    }
  };

  // Escape closes the list behind the menu button once no panel is open, and the focus goes to the button.
  private closeFromKey(event: KeyboardEvent): void {
    if (this.collapsible && this.open) {
      event.preventDefault();
      this.setOpen(false);
      this.host.shadowRoot?.querySelector<HTMLElement>('.cf-primary-navigation__toggle')?.focus();
    }
  }

  // A chosen link closes the panel it is in, and the list behind the menu button, for applications that do not reload.
  private readonly handleChosen = (): void => {
    this.closeFloating();
    if (this.open) {
      this.setOpen(false);
    }
  };

  private readonly handleFocusout = (event: FocusEvent): void => {
    const group = this.openPanel()?.parentElement;
    // With no next element the window lost the focus, or a pointer took it, which handlePointer handles.
    if (group && event.relatedTarget instanceof Node && !group.contains(event.relatedTarget)) {
      this.closeFloating();
    }
  };

  // Escape closes the panel and nothing around it, such as the menu of an app header.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape') {
      return;
    }
    if (this.openGroup === null) {
      this.closeFromKey(event);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.openButton()?.focus();
    this.openGroup = null;
  };

  // A panel in the list stays open when a person moves on: closing it would move everything below it.
  private closeFloating(): void {
    const panel = this.openPanel();
    if (panel && floats(panel)) {
      this.openGroup = null;
    }
  }

  private entryClass(index: number): Record<string, boolean> {
    return {
      'cf-primary-navigation__entry': true,
      'cf-primary-navigation__entry--more': index === this.items.length,
      'cf-primary-navigation__entry--out': !this.inRow(index),
    };
  }

  private readonly choose = (event: Event, item: Entry): void => {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.cfSelect.emit(choiceOf(item));
    this.handleChosen();
  };

  private renderLink(item: Entry, child = false) {
    const control = {
      part: 'link',
      class: { 'cf-primary-navigation__link': true, 'cf-primary-navigation__link--child': child },
      onClick: (event: MouseEvent) => this.choose(event, item),
    };
    return entryControl(item, control, [item.icon ? <Icon name={item.icon} class="cf-primary-navigation__icon" /> : null, <span>{item.label}</span>]);
  }

  private renderGroup(label: string, index: number, held: readonly Entry[]) {
    const open = this.openGroup === index;
    const button = {
      'cf-primary-navigation__link': true,
      'cf-primary-navigation__group': true,
      'cf-primary-navigation__group--has-current': held.some(holdsCurrent),
    };
    const panel = {
      'cf-primary-navigation__panel': true,
      'cf-primary-navigation__panel--open': open,
    };
    return (
      <li class={this.entryClass(index)} onFocusout={this.handleFocusout}>
        <button
          part="group"
          type="button"
          class={button}
          aria-expanded={open ? 'true' : 'false'}
          aria-controls={`panel-${index}`}
          onClick={() => {
            this.openGroup = open ? null : index;
          }}
        >
          {label}
          <Icon name="chevron-down" class="cf-primary-navigation__chevron" />
        </button>
        <ul part="panel" id={`panel-${index}`} class={panel}>
          {held.map((item, place) => this.renderHeld(item, place))}
        </ul>
      </li>
    );
  }

  // One entry of a panel. A group that left the row is its name with its links below it.
  private renderHeld(item: Entry, place: number) {
    if (!isGroup(item)) {
      return <li>{this.renderLink(item, true)}</li>;
    }
    return (
      <li>
        <span part="heading" class="cf-primary-navigation__heading" id={`heading-${place}`}>
          {item.label}
        </span>
        <ul class="cf-primary-navigation__links" aria-labelledby={`heading-${place}`}>
          {(item.children ?? []).map((child) => (
            <li>{this.renderLink(child, true)}</li>
          ))}
        </ul>
      </li>
    );
  }

  private folds(): boolean {
    return this.collapsible && this._live;
  }

  private renderToggle() {
    return (
      <button
        part="toggle"
        type="button"
        class="cf-primary-navigation__toggle"
        aria-expanded={this.open ? 'true' : 'false'}
        aria-controls="list"
        onClick={() => this.setOpen(!this.open)}
      >
        <Icon name={this.open ? 'close' : 'menu'} class="cf-primary-navigation__toggle-icon" />
        <span>{this.toggleLabel ?? textOf(this.host, 'menu')}</span>
      </button>
    );
  }

  render() {
    return (
      <nav
        part="navigation"
        class={{
          'cf-primary-navigation': true,
          'cf-primary-navigation--on-brand': this.variant === 'on-brand',
          'cf-primary-navigation--collapsible': this.folds(),
          'cf-primary-navigation--open': this.folds() && this.open,
        }}
        aria-label={this.label ?? textOf(this.host, 'primary')}
        onKeyDown={this.handleKeydown}
        onFocusout={this.handleLeave}
      >
        {this.folds() ? this.renderToggle() : null}
        <ul part="list" id="list" class="cf-primary-navigation__list">
          {this.items.map((item, index) =>
            isGroup(item) ? (
              this.renderGroup(item.label, index, item.children ?? [])
            ) : (
              <li class={this.entryClass(index)}>{this.renderLink(item)}</li>
            ),
          )}
          {this.overflow === 'more' &&
            this.renderGroup(this.moreLabel ?? textOf(this.host, 'more'), this.items.length, this.items.slice(this._fitting ?? this.items.length))}
        </ul>
      </nav>
    );
  }
}
