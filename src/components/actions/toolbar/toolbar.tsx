// A bar of controls that is one stop of the Tab key. It measures its controls, and moves the buttons that have no room into a menu.
import { Component, Element, Listen, Prop, State, Watch, h } from '@stencil/core';
import type { DropdownMenuItem, MenuChoice } from '../../../shared/dropdown-menu/dropdown-menu.types';
import { whenDrawn } from '../../../shared/drawn';
import { focusable, isEnabled } from '../../../shared/focusable';
import { textOf } from '../../../shared/language/language';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';
import { controlsIn, kindOf, menuItemsOf, needsKey, unitsWithoutRoom, wayOf } from './toolbar.helpers';
import type { Way } from './toolbar.helpers';

// What a change of a control can do to its width, or to its item in the menu.
const WATCHED = ['disabled', 'hidden', 'value', 'pressed', 'aria-pressed', 'label', 'variant', 'icon-start'];

/**
 * A bar of controls for one thing, such as a text, a picture or a list: buttons, groups of buttons, and fields. Follows the Toolbar pattern of the WAI-ARIA
 * Authoring Practices: the bar is 1 Tab stop, and the arrow keys along the bar, Home and End move between its controls. The arrow keys across the bar belong to
 * the control, and so do the ones along it while there is text for the cursor to pass.
 *
 * Put `cf-button`, `cf-button-group`, `cf-select`, `cf-search-input` and native controls inside it, with an `<hr>` where a line parts two groups.
 *
 * Buttons that have no room move into a menu at the end, from the last one on, and come back when there is room. A group of buttons moves whole. To choose an
 * item of the menu is to click its button, so the page listens to the buttons alone. A field never moves: when the fields alone have no room, the bar takes a
 * second row.
 *
 * @slot - The controls, and an `<hr>` for each line between them.
 * @part bar - The element with the `toolbar` role that holds the controls.
 * @part more - The menu with the buttons that have no room.
 */
@Component({
  tag: 'cf-toolbar',
  styleUrls: ['../../../shared/shadow-base.css', 'toolbar.css', 'toolbar.host.css'],
  shadow: true,
})
export class CfToolbar {
  @Element() host!: HTMLElement;

  /** The accessible name of the bar: what its controls work on. */
  @Prop() label = '';
  /** The direction of the bar: horizontal or vertical. A vertical bar shows all its controls, and has no menu. */
  @Prop({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';

  @State() private items: DropdownMenuItem[] = [];

  private moved: HTMLElement[][] = [];
  private active: HTMLElement | null = null;
  private lostFocus = false;
  private readonly resize = resizeObserver(() => this.fit());
  private readonly mutations = mutationObserver(() => void this.sync());

  connectedCallback(): void {
    this.mutations.observe(this.host, { attributes: true, attributeFilter: WATCHED, childList: true, characterData: true, subtree: true });
    if (this.host.shadowRoot?.querySelector('slot')) {
      void this.sync();
    }
  }

  disconnectedCallback(): void {
    this.resize.disconnect();
    this.mutations.disconnect();
  }

  componentDidLoad(): void {
    void this.sync();
  }

  componentDidRender(): void {
    this.rove();
    if (this.lostFocus && this.active) {
      this.lostFocus = false;
      focusable(this.active).focus();
    }
  }

  @Watch('orientation')
  async sync(): Promise<void> {
    const units = this.units();
    const more = this.more();
    await Promise.all([...units, ...units.flatMap(controlsIn), ...(more ? [more] : [])].map(whenDrawn));
    this.resize.disconnect();
    for (const unit of [this.host, ...units]) {
      this.resize.observe(unit);
    }
    for (const unit of units) {
      if (unit.localName === 'cf-button-group') {
        Reflect.set(unit, 'held', true);
      } else if (unit.localName === 'hr') {
        unit.setAttribute('aria-orientation', this.isVertical ? 'horizontal' : 'vertical');
      }
    }
    this.fit();
  }

  private get isVertical(): boolean {
    return this.orientation === 'vertical';
  }

  private more(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-toolbar__more') ?? null;
  }

  // What stands in the bar, without what the page hides.
  private units(): HTMLElement[] {
    const assigned = this.host.shadowRoot?.querySelector('slot')?.assignedElements({ flatten: true }) ?? [];
    return assigned.filter((one): one is HTMLElement => one instanceof HTMLElement && !one.hidden);
  }

  // Shows everything, measures it, and hides what has no room, before the browser draws.
  private fit(): void {
    const bar = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-toolbar');
    if (!bar) {
      return;
    }
    const hadFocus = this.host.matches(':focus-within');
    const units = this.units();
    for (const unit of units) {
      unit.removeAttribute('data-no-room');
    }
    const hidden = this.isVertical ? new Set<number>() : this.withoutRoom(bar, units);
    for (const index of hidden) {
      units[index]?.setAttribute('data-no-room', '');
    }
    this.moved = [...hidden]
      .toSorted((one, other) => one - other)
      .map((index) => controlsIn(units[index] ?? bar).filter((control) => !control.hidden))
      .filter((controls) => controls.length > 0);
    this.items = menuItemsOf(this.moved);
    const isGone = this.active !== null && !this.stops().includes(this.active);
    this.lostFocus = hadFocus && isGone;
    if (isGone) {
      this.active = this.stops().at(-1) ?? null;
    }
    this.rove();
  }

  private withoutRoom(bar: HTMLElement, units: readonly HTMLElement[]): ReadonlySet<number> {
    const measured = units.map((unit) => ({ width: unit.getBoundingClientRect().width, kind: kindOf(unit) }));
    const gap = Number.parseFloat(getComputedStyle(bar).columnGap) || 0;
    return unitsWithoutRoom(measured, { width: bar.clientWidth, gap, more: this.more()?.offsetWidth ?? 0 });
  }

  // The controls that the arrow keys go to, in their order.
  private stops(): HTMLElement[] {
    const shown = this.units().filter((unit) => !unit.hasAttribute('data-no-room'));
    const more = this.items.length > 0 ? this.more() : null;
    return [...shown.flatMap(controlsIn).filter(isEnabled), ...(more ? [more] : [])];
  }

  // The active control has tabindex 0 and the others -1, so the bar is 1 Tab stop.
  private rove(): void {
    const stops = this.stops();
    if (this.active === null || !stops.includes(this.active)) {
      this.active = stops[0] ?? null;
    }
    for (const control of [...this.units().flatMap(controlsIn), ...stops]) {
      focusable(control).setAttribute('tabindex', control === this.active ? '0' : '-1');
    }
  }

  // The state of a button can change without a trace on the page, so the items are made again when the user comes to the menu.
  private readonly renewItems = (): void => {
    this.items = menuItemsOf(this.moved);
  };

  @Listen('focusin')
  handleFocusin(event: FocusEvent): void {
    const path = event.composedPath();
    const control = this.stops().find((stop) => path.includes(stop));
    if (control && control !== this.active) {
      this.active = control;
      this.rove();
    }
  }

  private target(way: Way, from: number): HTMLElement | undefined {
    const stops = this.stops();
    const places: Record<Way, number> = { next: (from + 1) % stops.length, before: from - 1, first: 0, last: -1 };
    return stops.at(places[way]);
  }

  @Listen('keydown')
  handleKeydown(event: KeyboardEvent): void {
    const way = wayOf(event.key, this.isVertical, getComputedStyle(this.host).direction === 'rtl');
    const isTaken = event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey;
    const path = event.composedPath();
    const [origin] = path;
    if (way === null || isTaken || !(origin instanceof HTMLElement) || needsKey(origin, way, this.isVertical)) {
      return;
    }
    const from = this.stops().findIndex((stop) => path.includes(stop));
    const to = from === -1 ? undefined : this.target(way, from);
    if (to) {
      event.preventDefault();
      this.active = to;
      this.rove();
      focusable(to).focus();
    }
  }

  // The page hears the click of the button, and nothing of the menu.
  private readonly handleSelect = (event: CustomEvent<MenuChoice>): void => {
    event.stopPropagation();
    const button = this.moved.flat()[Number(event.detail.value)];
    if (button) {
      focusable(button).click();
      this.renewItems();
    }
  };

  private readonly handleSlotChange = (): void => {
    void this.sync();
  };

  render() {
    const size: Size | undefined = Reflect.get(this.units().find((unit) => unit.localName === 'cf-button') ?? {}, 'size');
    return (
      <div
        part="bar"
        class={{ 'cf-toolbar': true, 'cf-toolbar--vertical': this.isVertical }}
        role="toolbar"
        aria-label={this.label || undefined}
        aria-orientation={this.orientation}
      >
        <slot onSlotchange={this.handleSlotChange}></slot>
        <cf-dropdown-menu
          part="more"
          class={{ 'cf-toolbar__more': true, 'cf-toolbar__more--off': this.items.length === 0 }}
          label={textOf(this.host, 'moreActions')}
          show="icon"
          variant="tertiary"
          align="end"
          size={size ?? 'md'}
          items={this.items}
          onPointerDown={this.renewItems}
          onFocusin={this.renewItems}
          onCf-select={this.handleSelect}
        ></cf-dropdown-menu>
      </div>
    );
  }
}
